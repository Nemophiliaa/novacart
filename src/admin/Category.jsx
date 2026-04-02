
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios"

const Category = () => {
    const navigate = useNavigate(); 
    const [user, setUser] = useState(null)
    const [categories, setCategories] = useState([]); 

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/check-auth.php` , {withCredentials : true});
                if(res.data.logged_in) {
                setUser(res.data.data)  

                if(res.data.data.role !== 'admin') {
                    navigate("/")
                }

                }else {
                navigate('/login')
                }
                
            }catch(err) {
                console.error(`erorr : ${err}`);
            }
        }

           const getCategory = async () => {
                try {
                    const res = await axios.get(`http://localhost/novacart/api/categories.php`); 
                    setCategories(res.data); 
                }catch(err) {
                    console.error(`erorr ${err}`)
                }
            }

        checkAuth();
        getCategory();   
    },[])

    return (
    <>
    <header className="mb-5 flex items-center justify-between">
        <div>
            <h1 className="font-semibold text-xl">Manajemen Pelanggan</h1>
            <p className="text-slate-500">{categories.length} pelanggan terdaftar</p>
        </div>
                
        <button 
            type="button" 
            className="bg-primary-hover text-white text-sm flex items-center justify-center gap-3.5 px-5 py-2.5 rounded-2xl outline-none duration-200 transition-all cursor-pointer hover:bg-primary-hover/90"
        >
            <i className="bi bi-plus"></i>
            Tambah Produk
        </button> 
    </header> 

    {/* Card Container */}
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map(category => (
            <div 
                key={category.id_category}
                className="bg-white p-5 border-2 border-slate-500/15 shadow-sm rounded-2xl flex justify-between"
            >
            
                <div>
                    <h1 className="font-semibold text-sm mb-1">{category.name}</h1>
                    <p className="text-xs text-slate-500">{category.total_product} Produk / {category.name}</p>
                </div>

                <div className="flex items-center gap-3.5">
                    <button 
                        type="button"
                        className="h-10 w-10 flex items-center justify-center cursor-pointer rounded-2xl duration-200 transition-all hover:bg-primary-hover/15"
                    >
                        <i className="bi bi-pencil"></i>
                    </button>

                    <button
                        type="button" 
                        className="h-10 w-10 flex items-center justify-center cursor-pointer rounded-2xl duration-200 transition-all hover:bg-primary-hover/15"
                    >
                        <i className="bi bi-trash"></i>
                    </button>
                </div>
            
            </div>
        ))}
    </div>
    </>
  )
}

export default Category