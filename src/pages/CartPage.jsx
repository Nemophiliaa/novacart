import CartCard from "../components/ui/CartCard"
import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import clsx from "clsx";
import Swal from "sweetalert2";

const CartPage = () => {
  const navigate = useNavigate(); 
  const [user, setUser] = useState(null); 
  const [carts, setCarts] = useState([]);
  const grandTotal = carts.reduce((acc, cart) => acc + (cart.price * cart.quantity),0);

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

    const getCart = async () => {
      try {
        const res = await axios.get(`http://localhost/novacart/api/cart.php` , {withCredentials : true}); 
        setCarts(res.data.data); 
      }catch(err) {
        console.error(`erorr : ${err}`)
      }
    }

    checkAuth();  
    getCart(); 
  },[])

  const handleDecrease = (id_cart) => {
    setCarts(prev => 
      prev.map(cart => 
        cart.id_cart === id_cart 
        ? {...cart, quantity : Math.max(1, cart.quantity - 1)} 
        : cart        
      )
    )
  } 

  const handleIncrease = (id_cart, max) => {
    setCarts(prev => 
      prev.map(cart => 
        cart.id_cart === id_cart 
        ? {...cart, quantity : Math.min(max, cart.quantity + 1)}
        : cart
      )
    )
  }

  const handleDelete = async (id_cart) => {
    try {
      const res = await axios.post(`http://localhost/novacart/api/delete-cart.php`, {id_cart}, {withCredentials : true}); 

      setCarts(prev => prev.filter(cart => cart.id_cart !== id_cart)); 

      Swal.fire({
        icon : 'info', 
        title : `Produk berhasil dihapus dari keranjang`,
        toast : true, 
        timer : 1500, 
        position : 'bottom-right', 
        showConfirmButton : false 
      })

    }catch(err) { 
      console.error(`erorr : ${err}`)
    }
  }

  return (
    <>
    <section>
      <div className="w-[90%] max-w-7xl mx-auto py-10 lg:py-20">
        {/* Header */}
          <header className="mb-7">
            <h1 className="font-semibold text-3xl mb-0.5">Keranjang Belanja</h1>
          </header>

          {/* Card Container */}
          <div 
            className={clsx(carts.length === 0 ? "h-auto" : "h-90 overflow-y-auto")}
          >
            {carts.length === 0 ? 
              (  
                <div className="text-center placeholder-sky-300">
                    <p className="text-slate-500 mb-5">Belum ada pesanan. Mulai Belanja untuk mengisi keranjang anda.</p>
                    <Link to='/produk' className="bg-primary-hover text-white px-5 py-2.5 text-sm w-fit mx-auto rounded-2xl transition-all duration-200 hover:bg-primary-hover/90">
                      Mulai Belanja
                    </Link>
                </div>
              ) 
              : (
                carts.map(cart => (
                  <CartCard  
                      key={cart.id_cart}
                      image={`/${cart.image}`}
                      name={cart.name}
                      stock={cart.stock} 
                      price={cart.price}
                      quantity={cart.quantity}
                      max={cart.stock}
                      onDecrease={() => handleDecrease(cart.id_cart)}
                      onIncrease={() => handleIncrease(cart.id_cart, cart.stock)} 
                      onDelete={() => handleDelete(cart.id_cart)}
                  />
                ))
              )
            } 
          </div> 
          
          <div
            className={clsx(carts.length === 0 ? "hidden" : "block")}
          >
            <div className="flex items-center justify-between mb-5">
              <p className="font-semibold">Total</p>
              <p className="font-semibold text-lg">{Number(grandTotal).toLocaleString('id-ID')}</p>
            </div>
            <Link to="/checkout" className="bg-primary-hover text-white text-sm w-full flex items-center justify-center px-5 py-3 rounded-2xl cursor-pointer duration-200 transition-all hover:bg-primary-hover/90">Lanjutkan pembayaran</Link>
          </div>
      </div>
    </section>
    </>
  )
}

export default CartPage