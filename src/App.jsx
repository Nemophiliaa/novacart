import { Route, Routes } from "react-router-dom"
import AuthLayout from "./layouts/AuthLayout" 
import UserLayout from "./layouts/UserLayout"
import AdminLayout from "./layouts/AdminLayout"
import HomePage from "./pages/HomePage"
import ProdukPage from "./pages/ProdukPage"
import CartPage from "./pages/CartPage"
import ProdukDetailPage from "./pages/ProdukDetailPage"
import CheckoutPage from "./pages/CheckoutPage"
import CheckoutSuccessPage from "./pages/CheckoutSuccessPage"
import Dashboard from "./admin/Dashboard"
import Product from "./admin/Product"
import Orders from "./admin/Orders"
import Customer from "./admin/Customer"
import Category from "./admin/Category"
import LoginPage from "./auth/LoginPage"
import RegisterPage from "./auth/RegisterPage"
  
const App = () => {
  return (
    <Routes>
      {/* User Route */}
      <Route element={<UserLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/produk" element={<ProdukPage />} />
        <Route path="/keranjang" element={<CartPage />} />
      </Route>

      <Route path="/produk/:id" element={<ProdukDetailPage />}/>
      <Route path="/checkout" element={<CheckoutPage />}/>
      <Route path="/success/:id" element={<CheckoutSuccessPage />}/> 

      {/* Admin Route */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="product" element={<Product />} />
        <Route path="order" element={<Orders />} />
        <Route path="customer" element={<Customer />} />
        <Route path="category" element={<Category />} />
      </Route>

      {/* Auth Route */}
    <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage  />} />
        <Route path="/register" element={<RegisterPage  />} />
      </Route>
    </Routes>
  )
}

export default App