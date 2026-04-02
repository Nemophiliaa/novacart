import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom";
import axios from "axios"

const Customer = () => {
    const navigate = useNavigate(); 
    const [user, setUser] = useState(null)
    const [customers, setCustomers] = useState([]); 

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

        const getCustomers = async () => {
            try {
                const res = await axios.get(`http://localhost/novacart/api/customers.php`, {withCredentials : true}); 
                setCustomers(res.data.data); 
            }catch(err) {
                console.error(`erorr : ${err}`);
            }
        }

        checkAuth();
        getCustomers();   
    },[])

    return (
    <>
    <header className="mb-5">
      <h1 className="font-semibold text-xl">Manajemen Pelanggan</h1>
      <p className="text-slate-500">{customers.length} pelanggan terdaftar</p>
    </header> 

    <div>
        {/* Table */}
        <div className="overflow-hidden border border-slate-500/15 rounded-2xl">
          <table className="w-full bg-white overflow-x-auto">
            <thead className="border-b border-slate-500/15">
              <tr>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">NAMA</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">EMAIL</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">PESANAN</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">BERGABUNG</td>
                <td className="text-slate-500 font-medium text-sm tracking-wide px-5 py-2">AKSI</td>
              </tr>
            </thead>
            <tbody>
              {customers.map(customer => (
                <tr
                  key={customer.id_user}
                  className="duration-200 transition-all hover:bg-slate-100"
                >
                  <td className="font-semibold text-sm px-5 py-2 border-b border-slate-500/15">{customer.username}</td>
                  <td className="text-slate-500 text-sm px-5 py-3 border-b border-slate-500/15">{customer.email}</td>
                  <td className="text-slate-500 px-5 py-3 border-b border-slate-500/15">{customer.total_order}</td>
                  <td className="text-slate-500 text-sm px-5 py-3 border-b border-slate-500/15">
                    {new Date(customer.created_at).toISOString().split("T")[0]}
                  </td>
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

export default Customer