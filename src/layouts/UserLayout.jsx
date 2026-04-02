import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { Outlet } from "react-router-dom"

const UserLayout = () => {
  return (
    <>
        {/* Main Navbar */}
        <Navbar />

        <main className="font-primary">
            <Outlet />
        </main>

        {/* Main Footer */}
        <Footer />
    </>
  )
}


export default UserLayout