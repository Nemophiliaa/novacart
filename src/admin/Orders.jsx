import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios"

const Orders = () => {
    const navigate = useNavigate(); 
    const [user, setUser] = useState(null)
    const [orders, setOrders] = useState([]); 

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/check-auth.php` , {withCredentials : true});
                if(res.data.logged_in) {
                setUser(res.data.data)  

                if(res.data.data.role !== 'admin') {
                    navigate("/")
                }

                }else {
                navigate('/login')
                }
                
            }catch(err) {
                console.error(`erorr : ${err}`);
            }
        }

        const getOrders = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/orders.php`, {withCredentials : true}); 
                setOrders(res.data.data); 
            }catch(err) {
                console.error(`erorr : ${err}`);
            }
        }

        checkAuth();
        getOrders();   
    },[])

    return (
    <>
    <header className="mb-5">
      <h1 className="font-semibold text-xl">Manajemen Pesanan</h1>
      <p className="text-slate-500">{orders.length} pesanan</p>
    </header> 

    <div>
        {/* Table */}
        <div className="overflow-hidden border border-slate-500/15 rounded-2xl">
          <table className="w-full bg-white overflow-x-auto">
            <thead className="border-b border-slate-500/15">
              <tr>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">ID PESANAN</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">PELANGGAN</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">TANGGAL</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">STATUS</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">TOTAL</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">AKSI</td>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr
                  key={order.id_order}
                  className="duration-200 transition-all hover:bg-slate-100"
                >
                  <td className="font-semibold text-sm px-5 py-2 border-b border-slate-500/15">{order.payment_code}</td>
                  <td className="text-slate-500 text-sm px-5 py-3 border-b border-slate-500/15">{order.username}</td>
                  <td className="text-slate-500 text-sm px-5 py-3 border-b border-slate-500/15">
                    {new Date(order.created_at).toISOString().split("T")[0]}
                  </td>
                  <td className="px-5 py-3 border-b border-slate-500/15">
                    <span className={
                      order.status === "processing"
                        ? "px-3 py-1.5 text-xs rounded-2xl bg-amber-200/25 text-yellow-500"
                        : order.status === "sent"
                        ? "px-3 py-1.5 text-xs rounded-2xl bg-blue-200/25 text-blue-500"
                        : "px-3 py-1.5 text-xs rounded-2xl bg-green-200/25 text-green-500"
                    }>
                      {order.status === "processing" ? "Diproses" : 
                        order.status === "sent" ? "Dikirim" : "Selesai"
                      }
                    </span>
                  </td>
                  <td className="text-sm font-semibold px-5 py-2 border-b border-slate-500/15">Rp. {Number(order.grand_price).toLocaleString('id-ID')}</td>
                  <td className="text-sm font-semibold px-5 py-2 border-b border-slate-500/15">
                    <button className="outline-none w-10 h-10 flex items-center justify-center rounded-2xl transition-all duration-200 cursor-pointer  hover:bg-primary-hover/15">
                      <i className="bi bi-eye"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div> 
    </>
  )
}

export default Orders