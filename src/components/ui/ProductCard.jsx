import { Link } from "react-router-dom"

const ProductCard = ({id, name, image, price, rating, category}) => {
  return (
    <> 
    {/* Card */}
    <Link to={`/produk/${id}`} className="relative group">
      {/* Card Header */}
      <header className="mb-5 overflow-hidden rounded-2xl">
        <img src={image} alt="" className="object-cover object-center duration-200 transition-all group-hover:scale-105 group-hover:rotate-2"/> 
      </header>

      {/* Card Body */}
      <div className="mb-5">
        <p className="text-slate-500 text-sm mb-1">{category}</p>
        <h1 className="font-semibold mb-2">{name}</h1>

        <div className="flex items-center gap-5">
          <p className="text-primary-hover font-semibold transition-all duration-200">Rp. {Number(price).toLocaleString('id-ID')}</p>
          <div className="text-xs flex items-center gap-0.5">
            <i className="bi bi-star-fill text-yellow-500"></i>
            <p className="text-slate-500">{rating}</p>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <footer className="absolute opacity-0 left-0 right-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <button type="button" className="bg-black text-white w-full font-medium flex items-center justify-center text-center px-5 py-2.5 outline-none rounded-2xl cursor-pointer">Tambah Keranjang</button>
      </footer>
    </Link>
    </>
  )
}

export default ProductCard