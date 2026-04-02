import { Link , useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"
import Swal from "sweetalert2"

const RegisterPage = () => {
    const navigate = useNavigate(); 

    const [form, setForm] = useState({
        username : "", 
        email : "", 
        password : "" , 
        confirmPassword : ""
    })

    const handleChange = (e) => {
        setForm({
            ...form, 
            [e.target.id] : e.target.value
        })
    }

    const handleRegister = async () => {
        try {
            if(!form.username || !form.email || !form.password || !form.confirmPassword ) {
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

            if(form.password !== form.confirmPassword) {
                Swal.fire({
                    icon : 'info',
                    title : 'Password berbeda', 
                    toast : true, 
                    timer : 1500, 
                    position : 'bottom-right',
                    showConfirmButton : false
                });

                return; 
            }

            const res = await axios.post(`http://localhost/novacart/api/register.php`, {
                    username : form.username.trim(), 
                    email : form.email.trim(), 
                    password : form.password.trim()
                },
            )

            if(!res.data.success) {
                Swal.fire({
                    icon : 'error',
                    title : res.data.message || 'Registrasi gagal', 
                    toast : true, 
                    timer : 2000, 
                    position : 'bottom-right',
                    showConfirmButton : false
                });

                return; 
            }

            navigate('/login');
        }catch (err) {
            console.error(`erorr : ${err}`); 
            Swal.fire({
                icon : 'error',
                title : 'Terjadi kesalahan, coba lagi', 
                toast : true, 
                timer : 2000, 
                position : 'bottom-right',
                showConfirmButton : false
            });
        }
    }

    return (
        <>
        <div className='bg-white py-10 px-7 border border-slate-500/15 shadow-sm rounded-2xl'>
            <header className='text-center mb-7'>
                <h1 className='font-semibold text-xl'>Buat Akun Baru</h1>
                <p className='text-slate-500 text-sm'>Daftar untuk mulai berbelanja</p>
            </header>

            <div>
                {/* Email */}
                <div className='mb-3'>
                    <label htmlFor="username" className='text-sm mb-1 block'>Username</label>
                    <div className='relative'>
                        <i className='bi bi-person absolute top-1/2 -translate-y-1/2 left-5.5'></i>
                        <input 
                            id='username' 
                            type="text" 
                            placeholder='Username' 
                            value={form.username}
                            onChange={handleChange}
                            className='w-full px-15 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover'
                        />
                    </div>
                </div>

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

                <div className="grid gap-5 mb-7 lg:grid-cols-2">
                    {/* Password */}
                    <div>
                        <label htmlFor="password" className='text-sm mb-1 block'>Password</label>
                        <div className='relative'>
                            <i className='bi bi-unlock absolute top-1/2 -translate-y-1/2 left-5.5'></i>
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

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="confirmPassword" className='text-sm mb-1 block'>Konfirmasi Password</label>
                        <div className='relative'>
                            <i className='bi bi-lock absolute top-1/2 -translate-y-1/2 left-5.5'></i>
                            <input 
                                id='confirmPassword' 
                                type="password" 
                                placeholder='••••••' 
                                value={form.confirmPassword}
                                onChange={handleChange}
                                className='w-full px-15 py-2.5 outline-transparent border border-slate-500/15 rounded-2xl transition-all duration-200 placeholder:text-slate-500/50 focus:outline-primary-hover'
                            />
                        </div>
                    </div>
                </div>
                
                {/* Button */}
                <div>
                    <button 
                        type="button" 
                        onClick={handleRegister}
                        className='bg-primary-hover text-white w-full font-semibold text-sm outline-none px-5 py-3 mb-3 rounded-2xl cursor-pointer duration-200 transition-all hover:bg-primary-hover/90'                        
                    >
                        Daftar
                    </button>
                    <div className='text-slate-500 text-sm text-center'>
                        <span>Sudah punya akun?</span> 
                        <Link to='/login' className="text-primary-hover hover:underline"> Masuk</Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default RegisterPage