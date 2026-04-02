import { Outlet } from "react-router-dom"
import { Link } from "react-router-dom"

const AuthLayout = () => {
  return (
    <>
    <div className="h-screen flex flex-col justify-center">
        {/* Big Icon */}
        <header className="flex flex-col gap-5 mb-10 items-center justify-center">
            <Link to="/" className="w-15 h-15">     
                <img src="/favicon.svg" alt="Brand Icon" className="w-full h-full object-cover object-center" />
            </Link>

            <h1 className="font-semibold text-2xl tracking-wide">NOVACART</h1>
        </header>

        {/* Main Content */}
        <main>
            <section>
                <div className="w-[90%] max-w-md mx-auto">
                    <Outlet  /> 
                </div>
            </section>
        </main>
    </div>
    </>
  )
}

export default AuthLayout