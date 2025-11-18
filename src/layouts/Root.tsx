import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Root() {
    return (
        <div className='min-h-screen flex flex-col px-36'>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    )
}

export default Root