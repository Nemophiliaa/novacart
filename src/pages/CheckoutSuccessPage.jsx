import { useState, useEffect } from "react" 
import { Link } from "react-router-dom"
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import CheckoutSuccessSkeleton from "../components/ui/CheckoutSuccessSkeleton";


const CheckoutSuccessPage = () => {
    const navigate = useNavigate(); 
    const {id} = useParams(); 
    const [user, setUser] = useState(null); 
    const [order, setOrder] = useState(null); 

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
        const getOrder = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/success-order.php?id=${id}` , {withCredentials : true})
                setOrder(res.data.data.order); 
            }catch(err) {
                console.error(`erorr : ${err}`)
            }
        } 

        getOrder();
    },[id])

    if(!order) return <CheckoutSuccessSkeleton /> 

    return (
    <>
        <main className="h-screen flex flex-col items-center justify-center">
            <section>
                <div className="font-primary w-[90%] max-w-xl mx-auto py-10 lg:py-20">
                    <header>
                        <div className="text-green-500 text-6xl flex items-center justify-center mb-5">
                            <i className="bi bi-check-circle"></i>
                        </div>
                    </header>

                    <div className="text-center mb-5">
                        <h1 className="font-semibold text-2xl mb-1.5">Pesanan Berhasil!</h1>
                        <p className="text-slate-500 mb-5">Pesanan Anda sedang kami siapkan. Anda akan menerima notifikasi ketika pesanan sudah dikirim.</p>
                        <p className="font-semibold text-sm">Nomor pesanan : {order.payment_code}</p>
                    </div>

                    <Link 
                        to="/produk" 
                        className="bg-white text-primary-hover w-fit mx-auto text-sm flex justify-center items-center text-center gap-3.5 px-5 py-2.5 cursor-pointer border border-slate-500/15 rounded-2xl duration-200 transition-all hover:bg-primary-hover/15 hover:text-primary-hover"
                    >
                        <i className="bi bi-bag"></i>
                        Lanjut Belanja
                    </Link>
                </div>
            </section>
        </main>
    </>
  )
}

export default CheckoutSuccessPage