import { useState } from "react"
import { NavLink, Link} from "react-router-dom"
import clsx from "clsx"

const Sidebar = ({isOpen}) => { 
    const [sidebar, setSidebar] = useState(false); 

    return (
    <aside 
        className={clsx("animate__animated animate__fadeInLeft animate__faster bg-primary-dark font-primary h-screen fixed z-100 top-0 left-0 duration-200 transition-all md:flex md:flex-col md:sticky", 
            sidebar ? "w-20" : "w-72", isOpen ? "block" : "hidden"
        )}
    >
        {/* Sidebar Header */}
        <header className="flex items-center justify-between p-5 py-3 mb-5.5 border-b border-slate-500/15">
            <h1 className={clsx("text-white font-semibold tracking-wide", sidebar ? "hidden" : "block")}>NOVACART</h1>
            <button
                onClick={() => setSidebar(!sidebar)} 
                className="text-slate-500 h-11 w-11 flex items-center justify-center outline-none cursor-pointer rounded-2xl duration-200 transition-all hover:bg-white/15 hover:text-white"
            >
                <i className="bi bi-chevron-left"></i>
            </button>
        </header> 

        {/* Sidebar Body */}
        <div className="h-full flex flex-col justify-between">
            {/* Navigations */}
            <div className="space-y-3.5 p-5">
                <NavLink
                    to="/admin"
                    end
                    className={({isActive}) => clsx("flex items-center px-5 py-2.5 gap-3 rounded-2xl duration-200 transition-all",
                        isActive ? "bg-primary-hover text-white" : "text-slate-500 hover:bg-white/15 hover:text-white", 
                        sidebar ? "justify-center w-10 h-10" : "justify-start w-full h-auto" 
                    )}
                >
                    <i className="bi bi-columns-gap"></i>
                    <span className={clsx(sidebar ? "hidden" : "inline")}>Dashboard</span>
                </NavLink> 

                <NavLink
                    to="/admin/product"
                    className={({isActive}) => clsx("flex items-center px-5 py-2.5 gap-3 rounded-2xl duration-200 transition-all",
                        isActive ? "bg-primary-hover text-white" : "text-slate-500 hover:bg-white/15 hover:text-white", 
                        sidebar ? "justify-center w-10 h-10" : "justify-start w-full h-auto" 
                    )}
                >
                    <i className="bi bi-box-seam"></i>
                    <span className={clsx(sidebar ? "hidden" : "inline")}>Produk</span>
                </NavLink>

                <NavLink
                    to="/admin/order"
                    className={({isActive}) => clsx("flex items-center px-5 py-2.5 gap-3 rounded-2xl duration-200 transition-all",
                        isActive ? "bg-primary-hover text-white" : "text-slate-500 hover:bg-white/15 hover:text-white", 
                        sidebar ? "justify-center w-10 h-10" : "justify-start w-full h-auto" 
                    )}
                >
                    <i className="bi bi-cart"></i>
                   <span className={clsx(sidebar ? "hidden" : "inline")}>Pesanan</span>
                </NavLink>

                <NavLink
                   to="/admin/customer"
                   className={({isActive}) => clsx("flex items-center px-5 py-2.5 gap-3 rounded-2xl duration-200 transition-all",
                        isActive ? "bg-primary-hover text-white" : "text-slate-500 hover:bg-white/15 hover:text-white", 
                        sidebar ? "justify-center w-10 h-10" : "justify-start w-full h-auto" 
                    )}
                >
                    <i className="bi bi-people"></i>
                    <span className={clsx(sidebar ? "hidden" : "inline")}>Pelanggan</span>
                </NavLink> 

                <NavLink
                      to="/admin/category"
                    className={({isActive}) => clsx("flex items-center px-5 py-2.5 gap-3 rounded-2xl duration-200 transition-all",
                        isActive ? "bg-primary-hover text-white" : "text-slate-500 hover:bg-white/15 hover:text-white", 
                        sidebar ? "justify-center w-10 h-10" : "justify-start w-full h-auto" 
                    )}
                >
                    <i className="bi bi-tags"></i>
                    <span className={clsx(sidebar ? "hidden" : "inline")}>Kategori</span>
                </NavLink> 
            </div>

            <div className="p-5 border-t border-slate-500/15">
                <Link
                    to="/" 
                    className={clsx("text-slate-500 flex items-center gap-3 rounded-2xl duration-200 transition-all hover:text-white",
                    sidebar ? "justify-center w-10 h-10" : "justify-start w-full h-auto"
                )}>
                    <i className="bi bi-arrow-left"></i>
                    <span className={clsx(sidebar ? "hidden" : "inline")}>Kembali ke toko</span>
                </Link>
            </div>
        </div>
    </aside>
  )
}

export default Sidebar