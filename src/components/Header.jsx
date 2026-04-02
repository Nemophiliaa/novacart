const Header = ({onClick}) => {
  return (
    <header className="bg-white py-5.5 border-b border-slate-500/15">
        <nav className="w-[90%] flex items-center gap-5 gap- mx-auto">
            {/* Mobile Toggle */}
            <button 
                onClick={onClick}
                className="h-10 w-10 flex items-center justify-center p-5 outline-none md:hidden hover:bg-primary-hover/15 rounded-2xl"
            >
            <i className="bi bi-list-nested"></i>
            </button>
            <p className="text-slate-500">Admin panel</p>
        </nav>
    </header> 
  )
}

export default Header