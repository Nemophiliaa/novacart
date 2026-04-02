import { useState, useEffect } from "react";
import { NavLink , Link } from "react-router-dom";
import clsx from "clsx";
import axios from "axios";
import Swal from "sweetalert2";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false); 
  const [user, setUser] = useState(null); 

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(`http://localhost/novacart/api/check-auth.php` , {withCredentials : true});         
        if(res.data.logged_in) {
          setUser(res.data.data) 
        } else {
          setUser(null); 
        };
         
      }catch(err) {
        console.error(`erorr : ${err}`)
      }
    }    

    checkAuth(); 
  },[]);
  
  const handleLogOut =  async () => {
    try {
      const res = await axios.get(`http://localhost/novacart/api/logout.php` , {withCredentials : true});
      Swal.fire({
        icon : 'success', 
        title : 'log out berhasil', 
        toast : true, 
        timer : 1500, 
        position : "bottom-right", 
        showConfirmButton : false
      });

      setUser(null);  
    }catch(err) {
      console.error(`erorr : ${err}`)
    }
  }

  return (
    <header className="bg-white font-primary backdrop-blur-sm py-5.5 px-1.5 sticky top-0 left-0 z-50 border-b border-slate-500/15">
        <nav className="w-[90%] mx-auto max-w-7xl flex items-center justify-between">
            {/* Brand */}
            <div>
              <Link to="/" className="font-semibold text-xl tracking-wide cursor-pointer">
                NOVACART
              </Link>
            </div>

            {/* Navigations */}
            <ul className={
              clsx("bg-white flex-col gap-5.5 px-3.5 py-10 absolute left-0 right-0 top-full border-y border-slate-500/15 duration-200 transition-all md:flex-row md:p-0 md:static md:border-none", 
              menuOpen ? "flex" : "hidden md:flex")}
            >
              <li>
                <NavLink 
                  to="/" 
                  onClick={() => setMenuOpen(false)} 
                  className={({isActive}) => clsx (
                     "relative font-medium flex items-center px-2.5 py-1.5 rounded-xl", 
                     isActive ? "after:content-[''] after:duration-200 after:transition-all after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary-hover" : "after:content-[''] after:duration-200 after:transition-all after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-primary-hover hover:after:w-full" 
                  )}
                >
                Home
                </NavLink>
                </li>
              <li>
                <NavLink 
                  to="/produk" 
                  onClick={() => setMenuOpen(false)} 
                  className={({isActive}) => clsx (
                     "relative font-medium flex items-center px-2.5 py-1.5 rounded-xl", 
                     isActive ? "after:content-[''] after:duration-200 after:transition-all after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary-hover" : "after:content-[''] after:duration-200 after:transition-all after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-primary-hover hover:after:w-full" 
                  )}
                >
                  Produk
                </NavLink>
                </li>
              <li>
                <NavLink 
                  to="/keranjang"
                  onClick={() => setMenuOpen(false)} 
                    className={({isActive}) => clsx (
                     "relative font-medium flex items-center px-2.5 py-1.5 rounded-xl", 
                     isActive ? "after:content-[''] after:duration-200 after:transition-all after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary-hover" : "after:content-[''] after:duration-200 after:transition-all after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-primary-hover hover:after:w-full" 
                  )}
                >
                    Keranjang
                  </NavLink>
              </li>
            </ul>

            {/* Buttons */}
            <div className="flex items-center gap-1.5">
              {/* Toggle Button (Mobile) */}
              <button onClick={() => setMenuOpen(!menuOpen)} className="text-lg w-11 h-11 flex items-center justify-center p-5 rounded-xl duration-200 transition-all hover:bg-primary-hover/15 md:hidden">
                <i className="bi bi-list"></i>
              </button>
              
              <Link to="/admin" className={clsx("text-lg w-10 h-10 items-center justify-center p-5 rounded-xl duration-200 transition-all cursor-pointer hover:bg-primary-hover/15",
                user?.role === 'admin' ? "flex" : "hidden"
                )}
              >
                <i className="bi bi-gear"></i>
              </Link>

              {user ? (
                // log Out button
                <button 
                  onClick={handleLogOut}
                  className="text-lg w-10 h-10 flex items-center justify-center p-5 rounded-xl duration-200 transition-all cursor-pointer hover:bg-primary-hover/15"
                >
                  <i className="bi bi-box-arrow-right"></i>
                </button>
              ) : (
                // Login Button
                <Link to='/login' className="text-lg w-10 h-10 flex items-center justify-center p-5 rounded-xl duration-200 transition-all hover:bg-primary-hover/15">
                  <i className="bi bi-person"></i>
                </Link>
              )}
            </div>
        </nav>
    </header>
  )
}

export default Navbar