import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Footer from "../components/Footer";
import axios from "axios";
import Swal from "sweetalert2";

const CheckoutPage = () => {
    const navigate = useNavigate(); 
    const [user, setUser] = useState(null) 
    const [cash, setCash] = useState("bank"); 
    const [form, setForm] = useState({
        fullname : "", 
        phone : "", 
        address : "", 
        city : "", 
        postal : "", 
    });

    useEffect(() => {
      const checkAuth = async () => {
        try {
            const res = await axios.get(`http://localhost/novacart/api/check-auth.php` , {withCredentials : true}); 
            if(res.data.logged_in) {
                setUser(res.data.data); 
            }else {
                navigate('/login'); 
            }
        }catch(err) {
            console.error(`erorr : ${err}`)
            }
        }

        checkAuth(); 
    },[])

    const handleChange = (e) => {
        setForm({
            ...form, 
            [e.target.id] : e.target.value
        })
    }

    const handleCheckout = async () => {
        try {
            const res = await axios.post(`http://localhost/novacart/api/checkout.php`, {
                fullname : form.fullname.trim(), 
                phone : form.phone.trim(),
                address : form.address.trim(), 
                city : form.city.trim(), 
                postal : form.postal.trim()
            },{withCredentials : true});  

            Swal.fire({
                icon : "success", 
                title : `Pembayaran berhasil!`,
                showConfirmButton : true
            }).then(result => {
            if(result.isConfirmed) {
                    navigate(`/success/${res.data.id_order}`); 
                }
            });
        }catch(err) {
            console.error(err)
        }
    }

    return (
    <>
    <div className='font-primary w-[90%] max-w-xl mx-auto py-10 lg:py-20'> 
        <header className='mb-10'>
            <h1 className='font-semibold text-2xl'>Checkout</h1>
        </header>

        <main>
            <section>
                <div className='bg-white p-5 shadow-sm border border-slate-500/15 rounded-2xl mb-5'>
                    <header>
                        <h1 className='font-semibold text-2xl mb-5'>Data pengiriman</h1>
                    </header> 

                    <div className="space-y-3.5">
                        {/* Fullname */} 
                        <div>
                            <label htmlFor="fullname" className='block mb-1.5'>Nama lengkap</label>
                            <input 
                                id="fullname" 
                                type="text" 
                                placeholder='masukan nama lengkap'
                                value={form.fullname} 
                                onChange={handleChange}
                                className='w-full px-5 py-2.5 rounded-2xl border border-slate-500/15 duration-200 transition-all outline-transparent placeholder:text-slate-500/50 focus:outline-primary-hover'
                            />
                        </div>

                        {/* phone */}
                        <div>
                            <label htmlFor="phone" className='block mb-1.5'>Nomor Telepon</label>
                            <input 
                                id="phone"
                                type="tel" 
                                placeholder='08xXXXXXXX'
                                value={form.phone}
                                onChange={handleChange} 
                                className='w-full px-5 py-2.5 rounded-2xl border border-slate-500/15 duration-200 transition-all outline-transparent placeholder:text-slate-500/50 focus:outline-primary-hover'
                            />
                        </div>

                        {/* Alamat */}
                        <div>
                            <label htmlFor="address" className='block mb-1.5'>Alamat</label>
                            <input 
                                id="address"
                                type="text" 
                                placeholder='JL. Contoh No.123' 
                                value={form.address}
                                onChange={handleChange}
                                className='w-full px-5 py-2.5 rounded-2xl border border-slate-500/15 duration-200 transition-all outline-transparent placeholder:text-slate-500/50 focus:outline-primary-hover'
                            />
                        </div>

                        <div className="grid gap-3.5 lg:grid-cols-2">
                            <div>
                                <label htmlFor="city" className='block mb-1.5'>Kota</label>
                                <input 
                                    id="city"
                                    type="text" 
                                    placeholder='Jakarta' 
                                    value={form.city}
                                    onChange={handleChange}
                                    className='w-full px-5 py-2.5 rounded-2xl border border-slate-500/15 duration-200 transition-all outline-transparent placeholder:text-slate-500/50 focus:outline-primary-hover'
                                />
                            </div>

                            <div>
                                <label htmlFor="postal" className='block mb-1.5'>Kode Pos</label>
                                <input 
                                    id="postal"
                                    type="text" 
                                    placeholder='12345' 
                                    value={form.postal}
                                    onChange={handleChange}
                                    className='w-full px-5 py-2.5 rounded-2xl border border-slate-500/15 duration-200 transition-all outline-transparent placeholder:text-slate-500/50 focus:outline-primary-hover'
                                />
                            </div>
                        </div>
                    </div>
                </div>
 
                <div className='bg-white p-5 shadow-sm border border-slate-500/15 rounded-2xl mb-5'>
                    <header>
                        <h1 className='font-semibold text-2xl mb-5'>Data pengiriman</h1>
                    </header> 

                    <div className="space-y-3">
                        <div className="bg-white flex items-center gap-3.5 p-3 border border-slate-500/15 rounded-2xl">
                            <input 
                                type="radio" 
                                id="bank"
                                value="bank" 
                                checked={cash === "bank"}
                                onChange={(e) => setCash(e.target.value)} 
                                className="cursor-pointer accent-primary-hover"
                            />

                            <label htmlFor="bank" className="font-medium">Transfer Bank</label>
                        </div>  

                        <div className="bg-white flex items-center gap-3.5 p-3 border border-slate-500/15 rounded-2xl">
                            <input 
                                type="radio" 
                                id="ewallet"
                                value="ewallet" 
                                checked={cash === "ewallet"}
                                onChange={(e) => setCash(e.target.value)} 
                                className="cursor-pointer accent-primary-hover"
                            />

                            <label htmlFor="ewallet" className="font-medium">E-Wallet</label>
                        </div>  
                        
                        <div className="bg-white flex items-center gap-3.5 p-3 border border-slate-500/15 rounded-2xl">
                            <input 
                                type="radio" 
                                id="cod"
                                value="cod" 
                                checked={cash === "cod"}
                                onChange={(e) => setCash(e.target.value)} 
                                className="cursor-pointer accent-primary-hover"
                            />

                            <label htmlFor="cod" className="font-medium">COD (Bayar di tempat)</label>
                        </div>  
                    </div> 
                </div>

                <div>
                    <button 
                        type="button" 
                        onClick={handleCheckout}
                        className="bg-primary-hover text-white w-full px-5 py-2.5 rounded-2xl outline-none duration-200 transition-all cursor-pointer hover:bg-primary-hover/90"
                    >
                        Bayar Sekarang
                    </button>
                </div>
            </section>
        </main>
    </div>

    <Footer /> 
    </> 
  )
}

export default CheckoutPage