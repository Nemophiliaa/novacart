import Sidebar from "../components/Sidebar"
import Header from "../components/Header"
import { Outlet } from "react-router-dom"
import { useState } from "react"
import clsx from "clsx"

const AdminLayout = () => {
  const [open, SetOpen] = useState(false); 

  return (
    <>
    <div className="bg-secondary font-primary min-h-screen md:flex">
        {/* Overlay */}
        <div
          onClick={() => SetOpen(!open)}
          className={clsx("bg-black/15 backdrop-blur-xs fixed z-50 inset-0 transition-all duration-200 md:hidden", 
            open ? "opacity-100 visible" : "opacity-0 invisible"
          )}
        >
        </div>

        <Sidebar
          isOpen={open}
        />

        <main className="md:flex-1">
            <Header 
              onClick={() => SetOpen(!open)}
            /> 
            <section className="w-[90%] mx-auto py-10 md:15">
                <Outlet /> 
            </section>
        </main>
    </div>
    </>
  )
}

export default AdminLayout