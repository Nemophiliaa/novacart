import Footer from "../components/Footer"
import ProdukDetailSkeleton from "../components/ui/ProdukDetailSkeleton"
import { useEffect, useState } from "react"
import { useNavigate ,useParams} from "react-router-dom"
import axios from "axios"
import clsx from "clsx"
import Swal from "sweetalert2"

const ProdukDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState(null);
  const [count, setCount] = useState(1);
  const [user, setUser] = useState(null); 

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(`http://localhost/novacart/api/check-auth.php` , {withCredentials : true});
        if(res.data.logged_in) {
          setUser(res.data.data) 
        }else {
          navigate('/login')
        }
        
      }catch(err) {
        console.error(`erorr : ${err}`);
      }
    }

    checkAuth();
  },[])

  useEffect(() => {
    const getDetail = async () => {
      try {
        const res = await axios.get(`http://localhost/novacart/api/product-detail.php?id_product=${id}`);
        setProducts(res.data.data);
      } catch (err) {
        console.error(`error : ${err}`)
      }
    }

    getDetail();
  }, [id])

  const handleAddToCart = async () => {
    try {
      const res = await axios.post(`http://localhost/novacart/api/add-cart.php` , {
        id_user : user.id_user, 
        id_product : products.id_product, 
        quantity : count
      }); 

      Swal.fire({
        icon : "info", 
        title : `${products.name} ditambahkan ke keranjang`,   
        toast : true,
        timer : 1500, 
        position : "bottom-right", 
        showConfirmButton : false
      });

      return;
    }catch(err) {
      console.error(`erorr : ${err}`); 
    }
  }

  if (!products) return <ProdukDetailSkeleton />

  return (
    <>
      <main>
        <section>
          <div className="w-[90%] max-w-7xl mx-auto py-10 lg:py-20">

            {/* Back Button */}
            <header className="mb-8">
              <button
                onClick={() => navigate(-1)}
                className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors duration-200 group"
              >
                <span className="group-hover:-translate-x-1 transition-transform duration-200">
                  <i className="bi bi-arrow-left"></i>
                </span>
                Kembali
              </button>
            </header>

            {/* Card - overflow-hidden dihapus agar sticky bisa bekerja */}
            <div>
              <div className="flex flex-col lg:flex-row lg:items-start">
                {/* Image */}
                <div className="lg:w-[45%] shrink-0">
                  <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-100">
                    <img
                      src={`/${products.image}`}
                      alt={products.name}
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Detail - sticky aktif karena parent tidak overflow-hidden */}
                <div className="flex flex-col justify-between p-6 md:p-8 lg:p-10 lg:w-[55%] lg:sticky lg:top-5">
                  <div>
                    {/* Category Badge */}
                    <span className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-4">
                      {products.category_name}
                    </span>

                    {/* Name */}
                    <h1 className="font-bold text-2xl md:text-3xl text-slate-800 leading-snug mb-4">
                      {products.name}
                    </h1>

                    {/* Rating & Stock */}
                    <div className="flex items-center gap-4 mb-5">
                      <div className="flex items-center gap-1.5 text-sm text-slate-600">
                        <i className="bi bi-star-fill text-yellow-400"></i>
                        <span className="font-medium">{products.rating}</span>
                      </div>
                      <span className="w-px h-4 bg-slate-200"></span>
                      <p className="text-sm text-slate-400">Stok: <span className="text-slate-600 font-medium">{products.stock}</span></p>
                    </div>

                    {/* Price */}
                    <p className="text-primary-hover font-bold text-3xl mb-6">
                      Rp {Number(products.price).toLocaleString('id-ID')}
                    </p>

                    {/* Divider */}
                    <div className="border-t border-slate-100 mb-5"></div>

                    {/* Description */}
                    <p className="text-slate-500 text-sm leading-relaxed mb-8">
                      {products.description}
                    </p>
                  </div>

                  <div>
                    {/* Count */}
                    <div className="flex items-center gap-4 mb-6">
                      <p className="text-sm font-medium text-slate-600">Jumlah</p>
                      <div className="flex items-center border border-slate-200 rounded-full overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setCount(prev => Math.max(1, prev - 1))}
                          className="w-9 h-9 outline-none flex items-center justify-center text-slate-500 transition-colors duration-150 text-lg font-medium cursor-pointer hover:text-black"
                        >
                          <i className="bi bi-dash"></i>
                        </button>

                        <input
                          type="number"
                          value={count}
                          min={1}
                          max={products.stock}
                          readOnly
                          className="w-10 text-center text-sm font-semibold text-slate-700 bg-transparent outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />

                        <button
                          type="button"
                          onClick={() => setCount(prev => Math.min(products.stock, prev + 1))}
                          className="w-9 h-9 outline-none flex items-center justify-center text-slate-500 transition-colors duration-150 text-lg font-medium cursor-pointer hover:text-black"
                        >
                          <i className="bi bi-plus"></i>
                        </button>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col gap-3.5 lg:flex-row">
                      <button
                        type="button"
                        disabled={products.stock === 0}
                        onClick={handleAddToCart}
                        className={clsx("w-full outline-none sm:w-auto flex items-center justify-center text-center gap-5 px-8 py-3 text-white text-sm font-semibold rounded-2xl transition-all duration-200",
                          products.stock === 0 ? "bg-primary-hover/70 cursor-not-allowed" : "bg-primary-hover cursor-pointer hover:bg-primary-hover/90" 
                        )}
                      >
                        <i className={clsx("bi", products.stock === 0 ? "bi-ban" : "bi-bag")}></i>
                        {products.stock === 0 ? "Stok Habis" : "Tambah ke keranjang"}
                      </button>
                      <button 
                        disabled={products.stock === 0}
                        className={clsx("w-full text-sm outline-none sm:w-auto flex items-center justify-center text-center px-8 py-3 bg-white border border-slate-500/15 rounded-2xl duration-200 transition-all hover:bg-primary-hover/15 hover:text-primary-hover",
                          products.stock === 0 ? "cursor-not-allowed" : "cursor-pointer"
                        )}
                      >
                        Beli Sekarang
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default ProdukDetailPage