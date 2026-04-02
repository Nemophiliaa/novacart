import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios";
import Swal from "sweetalert2";

const LoginPage = () => {
    const navigate = useNavigate(); 

    const [form, setForm] = useState({
        email : "", 
        password : ""
    })

    const handleChange = (e) => {
        setForm({
            ...form, 
            [e.target.id] : e.target.value
        })        
    }

    const handleLogin = async () => {
        if(!form.email || !form.password) {
             Swal.fire({
                icon : 'info',
                title : 'Harap isi semua field', 
                toast : true, 
                timer : 1500, 
                position : 'bottom-right',
                showConfirmButton : false
            });
            
            return; 
        }

        try {
            const res = await axios.post(`http://localhost/novacart/api/login.php`, {
                email : form.email.trim(),
                password : form.password.trim()
            } , {withCredentials : true}); 


            navigate('/');
        }catch (err) {
            if (err.response) {
                const status = err.response.status;
                const message = err.response.data.message;

                if (status === 404) {
                    Swal.fire({ icon: 'info', title: message, toast : true, timer : 1500, position : 'bottom-right' , showConfirmButton : false });
                } else if (status === 401) {
                    Swal.fire({ icon: 'info', title: message, toast : true, timer : 1500, position : 'bottom-right' , showConfirmButton : false });
                } else {
                    Swal.fire({ icon: 'error', title: 'Terjadi kesalahan', toast : true, timer : 1500, position : 'bottom-right' , showConfirmButton : false });
                }
                } else {
                // network error
                Swal.fire({
                    icon: 'error',
                    title: 'Server tidak merespon', 
                    toast : true,
                    timer : 1500,   
                    position : 'bottom-right', 
                    showConfirmButton : false       
                });
            }
        }
    }


    return (
        <>
        <div className='bg-white py-10 px-7 border border-slate-500/15 shadow-sm rounded-2xl'>
            <header className='text-center mb-7'>
                <h1 className='font-semibold text-xl'>Masuk ke NovaCart</h1>
                <p className='text-slate-500 text-sm'>Masuk untuk melanjutkan belanja</p>
            </header>

            <div>
                {/* Email */}
                <div className='mb-3'>
                    <label htmlFor="email" className='text-sm mb-1 block'>Email</label>
                    <div className='relative'>
                        <i className='bi bi-envelope absolute top-1/2 -translate-y-1/2 left-5.5'></i>
                        <input 
                            id='email' 
                            type="email" 
                            placeholder='email@gmail.com' 
                            value={form.email} 
                            onChange={handleChange}
                            className='w-full px-15 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover'
                        />
                    </div>
                </div>

                {/* Password */}
                <div className='mb-7'>
                    <label htmlFor="password" className='text-sm mb-1 block'>Password</label>
                    <div className='relative'>
                        <i className='bi bi-lock absolute top-1/2 -translate-y-1/2 left-5.5'></i>
                        <input 
                            id='password' 
                            type="password" 
                            placeholder='••••••' 
                            value={form.password}
                            onChange={handleChange}
                            className='w-full px-15 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover'    
                        />
                    </div>
                </div>
                
                {/* Button */}
                <div>
                    <button
                        onClick={handleLogin} 
                        className='bg-primary-hover text-white w-full font-semibold text-sm outline-none px-5 py-3 mb-3 rounded-2xl cursor-pointer duration-200 transition-all hover:bg-primary-hover/90'
                    >
                        Masuk
                    </button>
                    <div className='text-slate-500 text-sm text-center'>
                        <span>Belum punya akun?</span> 
                        <Link to='/register' className="text-primary-hover hover:underline"> Daftar Sekarang</Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default LoginPage