import { Link } from "react-router-dom"

const CategoryCard = ({name, total}) => {
  return (
    <Link to="/produk" className="bg-white flex flex-col items-center justify-center text-center gap-3.5 px-6 py-5 rounded-2xl border shadow-sm border-slate-500/15 duration-200 transition-all hover:bg-primary-hover/15 hover:border-primary-hover hover:shadow-none">
        <h1 className="font-semibold text-sm">{name}</h1>
        <p className="text-slate-500 text-xs">{total ? `${total} Produk` : '0 Produk'}</p>
    </Link>
  )
}

export default CategoryCard