const CartCard = ({image, name, stock, price, quantity, max, onDecrease, onIncrease, onDelete }) => {
    return (
    <div className="flex justify-between gap-3 py-5 border-b border-slate-500/15">
        {/* Image */}
        <div className="w-30 h-30 aspect-video rounded-2xl overflow-hidden">
            <img src={image} alt={name} className="w-full h-full object-center object-cover"/>
        </div>

        {/* Card Body */}
        <div className="flex-1 space-y-10">
            <header>
                <div className="flex items-center justify-between gap-1.5 mb-1">
                    <h1 className="text-sm font-semibold">{name}</h1>
                    <p className="text-xs text-slate-500">Stok : {stock}</p>
                </div>                  

                <p className="text-primary-hover font-semibold">{Number(price).toLocaleString('id-ID')}</p>
            </header>
            <div className='flex gap-5'>
                {/* Count */}
                <div className="flex items-center mb-6 border border-slate-200 rounded-full overflow-hidden">
                  <button
                    type="button"
                    onClick={onDecrease}
                    className="w-8 h-8 outline-none flex items-center justify-center text-slate-500 transition-colors duration-150 text-lg font-medium cursor-pointer hover:text-black"
                  >
                    <i className="bi bi-dash"></i>
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    min={1}
                    max={max}
                    readOnly
                    className="w-9 text-center text-sm font-semibold text-slate-700 bg-transparent outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={onIncrease}
                    className="w-8 h-8 outline-none flex items-center justify-center text-slate-500 transition-colors duration-150 text-lg font-medium cursor-pointer hover:text-black"
                  >
                    <i className="bi bi-plus"></i>
                  </button>
                </div>

                {/* Delete Button */}
                <button 
                    type='button'
                    onClick={onDelete}
                    className='w-8 h-8 flex items-center justify-center p-5 rounded-2xl cursor-pointer duration-200 transition-all hover:bg-primary-hover/15 hover:text-primary-hover'
                >
                    <i className='bi bi-trash'></i>
                </button>
            </div>
        </div>
    </div>
  )
}

export default CartCard