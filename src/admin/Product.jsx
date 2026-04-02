import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import clsx from "clsx"
import Swal from "sweetalert2"

const Product = () => {
    const navigate = useNavigate(); 
    const [user, setUser] = useState(null); 
    const [categories, setCategories] = useState([]); 
    const [products, setProducts] = useState([]); 
    const [overlay, setOverlay] = useState(false); 
    const [editOverlay, setEditOverlay] = useState(false);
    const [form, setForm] = useState({
        name: "", 
        price: "", 
        stock: "",
        category: "", 
        description: "", 
        image: null
    }); 
    const [editForm, setEditForm] = useState({
        id_product: "",
        name: "", 
        price: "", 
        stock: "",
        category: "", 
        description: "", 
        image: null
    });

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/check-auth.php`, {withCredentials: true});
                if (res.data.logged_in) {
                    setUser(res.data.data)  
                    if (res.data.data.role !== 'admin') {
                        navigate("/")
                    }
                } else {
                    navigate('/login')
                }
            } catch(err) {
                console.error(`erorr : ${err}`);
            }
        }

        const getCategory = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/categories.php`); 
                setCategories(res.data); 
            } catch(err) {
                console.error(`erorr ${err}`)
            }
        }

        const getProducts = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/products.php`); 
                setProducts(res.data)
            } catch(err) {
                console.error(`erorr : ${err}`)
            }
        }

        checkAuth();
        getCategory(); 
        getProducts();  
    }, []);

    const refreshProducts = async () => {
        const updated = await axios.get("http://localhost/novacart/api/products.php");
        setProducts(updated.data);
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.id]: e.target.value })
    }

    const handleFileChange = (e) => {
        setForm({ ...form, image: e.target.files[0] })
    }

    const handleEditChange = (e) => {
        setEditForm({ ...editForm, [e.target.id]: e.target.value })
    }

    const handleEditFileChange = (e) => {
        setEditForm({ ...editForm, image: e.target.files[0] })
    }

    const handleOpenEdit = (product) => {
        setEditForm({
            id_product: product.id_product,
            name: product.name,
            price: product.price,
            stock: product.stock,
            category: product.id_category,
            description: product.description,
            image: null
        });
        setEditOverlay(true);
    };

    const handleAddProduct = async () => {
        try {
            if (!form.name || !form.price || !form.stock || !form.category || !form.description || !form.image) {
                Swal.fire({
                    icon: 'info',
                    title: 'Harap isi semua field', 
                    toast: true, 
                    timer: 1500, 
                    position: 'bottom-right',
                    showConfirmButton: false
                });
                return;
            }

            const formData = new FormData();
            formData.append("name", form.name.trim());
            formData.append("price", parseFloat(form.price));
            formData.append("stock", parseInt(form.stock));
            formData.append("id_category", form.category);
            formData.append("description", form.description);
            formData.append("image", form.image);

            const res = await axios.post(
                "http://localhost/novacart/api/add-product.php",
                formData,
                { withCredentials: true }
            );  

            if (res.data.success) {
                Swal.fire({
                    icon: "success",
                    title: "Produk berhasil ditambahkan",
                    toast: true,
                    timer: 1500,
                    position: "bottom-right",
                    showConfirmButton: false
                });

                await refreshProducts();

                setForm({ name: "", price: "", stock: "", category: "", description: "", image: null });
                setOverlay(false); 
            } else {
                Swal.fire({
                    icon: "error",
                    title: res.data.message || "Gagal tambah produk",
                    toast: true,
                    timer: 2000,
                    position: "bottom-right",
                    showConfirmButton: false
                });
            }
        } catch (err) {
            console.error(`error : ${err}`);
            Swal.fire({
                icon: "error",
                title: "Terjadi error",
                text: err.response?.data?.message || "Server error"
            });
        }
    };

    const handleEditProduct = async () => {
        try {
            if (!editForm.name || !editForm.price || !editForm.stock || !editForm.category || !editForm.description) {
                Swal.fire({
                    icon: 'info',
                    title: 'Harap isi semua field', 
                    toast: true, 
                    timer: 1500, 
                    position: 'bottom-right',
                    showConfirmButton: false
                });
                return;
            }

            const formData = new FormData();
            formData.append("id_product", editForm.id_product);
            formData.append("name", editForm.name.trim());
            formData.append("price", parseFloat(editForm.price));
            formData.append("stock", parseInt(editForm.stock));
            formData.append("id_category", editForm.category);
            formData.append("description", editForm.description);
            if (editForm.image) {
                formData.append("image", editForm.image);
            }

            const res = await axios.post(
                "http://localhost/novacart/api/edit-product.php",
                formData,
                { withCredentials: true }
            );

            if (res.data.success) {
                Swal.fire({
                    icon: "success",
                    title: "Produk berhasil diupdate",
                    toast: true,
                    timer: 1500,
                    position: "bottom-right",
                    showConfirmButton: false
                });

                await refreshProducts();
                setEditOverlay(false);
            } else {
                Swal.fire({
                    icon: "error",
                    title: res.data.message || "Gagal update produk",
                    toast: true,
                    timer: 2000,
                    position: "bottom-right",
                    showConfirmButton: false
                });
            }
        } catch (err) {
            console.error(`error : ${err}`);
            Swal.fire({
                icon: "error",
                title: "Terjadi error",
                text: err.response?.data?.message || "Server error"
            });
        }
    };

    const handleDelete = async (id) => {
        try {
            const formData = new FormData();
            formData.append("id_product", id);

            const res = await axios.post(
                "http://localhost/novacart/api/delete-product.php",
                formData,
                { withCredentials: true }
            );

            if (res.data.success) {
                alert("Produk berhasil dihapus");
                await refreshProducts();
            }
        } catch (err) {
            console.error(err.response?.data || err);
        }
    };

    return (
    <>
    <header className="flex items-center justify-between mb-5">

        {/* Overlay Tambah */}
        <div className={clsx("bg-black/15 backdrop-blur-sm fixed z-150 items-center inset-0",
            overlay ? "flex" : "hidden"
        )}>
            <div className="animate__animated animate__fadeInUp animate__faster bg-white w-[90%] mx-auto max-w-md p-5 rounded-2xl">
                <header className="flex items-center justify-between mb-5">
                    <h1 className="font-semibold text-xl">Tambah produk baru</h1>
                    <button
                        onClick={() => setOverlay(false)}
                        type="button" 
                        className="text-xl outline-none text-slate-500 duration-200 transition-all cursor-pointer hover:text-black"
                    >
                        <i className="bi bi-x"></i>
                    </button>
                </header>

                <div>
                    <div className="mb-3.5">
                        <label htmlFor="name" className="block mb-1 text-sm">Nama Produk</label>
                        <input 
                            type="text" 
                            id="name"
                            placeholder="Nama produk"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover"
                        />
                    </div>

                    <div className="grid gap-3.5 mb-3.5 md:grid-cols-2">
                        <div>
                            <label htmlFor="price" className="block mb-1 text-sm">Harga</label>
                            <input 
                                type="number" 
                                id="price"
                                placeholder="0"
                                value={form.price} 
                                onChange={handleChange}
                                className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover"
                            />
                        </div>
                        <div>
                            <label htmlFor="stock" className="block mb-1 text-sm">Stok</label>
                            <input 
                                type="number" 
                                id="stock"
                                placeholder="0"
                                value={form.stock}
                                onChange={handleChange}
                                className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover"
                            />                            
                        </div>
                    </div> 

                    <div className="mb-3.5">
                        <label htmlFor="category" className="block mb-1">Kategori</label>
                        <select 
                            id="category" 
                            value={form.category}
                            onChange={handleChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 focus:outline-primary-hover"
                        >
                            {categories.map(category => (
                                <option key={category.id_category} value={category.id_category}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-3.5">
                        <label htmlFor="description" className="block mb-1 text-sm">Deskripsi</label>
                        <textarea
                            id="description"
                            placeholder="Deskripsi produk"
                            rows={3}
                            value={form.description} 
                            onChange={handleChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover resize-none"
                        />
                    </div>

                    <div className="mb-5">
                        <label htmlFor="image" className="block mb-1 text-sm">Gambar Produk</label>
                        <input
                            type="file"
                            id="image"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 focus:outline-primary-hover file:mr-3 file:border-0 file:bg-transparent file:text-sm file:cursor-pointer"
                        />
                    </div>

                    <div>
                        <button 
                            type="button"
                            onClick={handleAddProduct}
                            className="bg-primary-hover text-white w-full text-sm flex items-center justify-center px-5 py-2.5 rounded-2xl cursor-pointer transition-all duration-200 hover:bg-primary-hover/90"
                        >
                            Tambah Produk
                        </button>   
                    </div>
                </div> 
            </div> 
        </div>

        {/* Overlay Edit */}
        <div className={clsx("bg-black/15 backdrop-blur-sm fixed z-150 items-center inset-0",
            editOverlay ? "flex" : "hidden"
        )}>
            <div className="animate__animated animate__fadeInUp animate__faster bg-white w-[90%] mx-auto max-w-md p-5 rounded-2xl">
                <header className="flex items-center justify-between mb-5">
                    <h1 className="font-semibold text-xl">Edit produk</h1>
                    <button
                        onClick={() => setEditOverlay(false)}
                        type="button" 
                        className="text-xl outline-none text-slate-500 duration-200 transition-all cursor-pointer hover:text-black"
                    >
                        <i className="bi bi-x"></i>
                    </button>
                </header>

                <div>
                    <div className="mb-3.5">
                        <label htmlFor="name" className="block mb-1 text-sm">Nama Produk</label>
                        <input 
                            type="text" 
                            id="name"
                            placeholder="Nama produk"
                            value={editForm.name}
                            onChange={handleEditChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover"
                        />
                    </div>

                    <div className="grid gap-3.5 mb-3.5 md:grid-cols-2">
                        <div>
                            <label htmlFor="price" className="block mb-1 text-sm">Harga</label>
                            <input 
                                type="number" 
                                id="price"
                                placeholder="0"
                                value={editForm.price} 
                                onChange={handleEditChange}
                                className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover"
                            />
                        </div>
                        <div>
                            <label htmlFor="stock" className="block mb-1 text-sm">Stok</label>
                            <input 
                                type="number" 
                                id="stock"
                                placeholder="0"
                                value={editForm.stock}
                                onChange={handleEditChange}
                                className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover"
                            />                            
                        </div>
                    </div> 

                    <div className="mb-3.5">
                        <label htmlFor="category" className="block mb-1">Kategori</label>
                        <select 
                            id="category" 
                            value={editForm.category}
                            onChange={handleEditChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 focus:outline-primary-hover"
                        >
                            {categories.map(category => (
                                <option key={category.id_category} value={category.id_category}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-3.5">
                        <label htmlFor="description" className="block mb-1 text-sm">Deskripsi</label>
                        <textarea
                            id="description"
                            placeholder="Deskripsi produk"
                            rows={3}
                            value={editForm.description} 
                            onChange={handleEditChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover resize-none"
                        />
                    </div>

                    <div className="mb-5">
                        <label htmlFor="image" className="block mb-1 text-sm">Ganti Gambar <span className="text-slate-400">(opsional)</span></label>
                        <input
                            type="file"
                            id="image"
                            accept="image/*"
                            onChange={handleEditFileChange}
                            className="w-full px-5 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 focus:outline-primary-hover file:mr-3 file:border-0 file:bg-transparent file:text-sm file:cursor-pointer"
                        />
                    </div>

                    <div>
                        <button 
                            type="button"
                            onClick={handleEditProduct}
                            className="bg-primary-hover text-white w-full text-sm flex items-center justify-center px-5 py-2.5 rounded-2xl cursor-pointer transition-all duration-200 hover:bg-primary-hover/90"
                        >
                            Simpan Perubahan
                        </button>   
                    </div>
                </div> 
            </div> 
        </div>

        <div>
            <h1 className="font-semibold text-xl">Manajemen Produk</h1>
            <p className="text-slate-500 text-sm">{products.length} Produk aktif</p>
        </div>
        
        <button 
            onClick={() => setOverlay(!overlay)}
            type="button" 
            className="bg-primary-hover text-white text-sm flex items-center justify-center gap-3.5 px-5 py-2.5 rounded-2xl outline-none duration-200 transition-all cursor-pointer hover:bg-primary-hover/90"
        >
            <i className="bi bi-plus"></i>
            Tambah Produk
        </button> 
    </header> 

    {/* Container */}
    <div className="border border-slate-500/15 rounded-2xl overflow-hidden">
        <table className="w-full bg-white overflow-x-auto">
            <thead className="border-b border-slate-500/15">
              <tr>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">PRODUK</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">KATEGORI</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">HARGA</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">STOK</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">AKSI</td>
              </tr>
            </thead>
            <tbody>
                {products.map(product => (
                    <tr 
                        key={product.id_product}
                        className="duration-200 transition-all hover:bg-slate-100"
                    >
                        <td className="px-5 py-3 flex items-center gap-3.5">
                            <img src={`/${product.image}`} alt={product.name} className="w-10 h-10 rounded-2xl"/>
                            <span className="text-sm">{product.name}</span>
                        </td> 
                        <td className="px-5 py-3 text-sm text-slate-500">{product.category_name}</td>
                        <td className="px-5 py-3 font-semibold">Rp. {Number(product.price).toLocaleString('id-ID')}</td>
                        <td className="px-5 py-3 text-sm text-slate-500">{product.stock}</td>
                        <td className="px-5 py-3 flex items-center justify-center gap-3.5">
                            <button 
                                type="button"
                                onClick={() => handleOpenEdit(product)}
                                className="h-10 w-10 flex items-center justify-center cursor-pointer rounded-2xl duration-200 transition-all hover:bg-primary-hover/15"
                            >
                                <i className="bi bi-pencil"></i>
                            </button>
                            <button
                                type="button" 
                                onClick={() => handleDelete(product.id_product)}
                                className="h-10 w-10 flex items-center justify-center cursor-pointer rounded-2xl duration-200 transition-all hover:bg-primary-hover/15"
                            >
                                <i className="bi bi-trash"></i>
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>        
    </div>
    </>
  )
}

export default Product