import React from 'react'
import { Link } from 'react-router-dom'
function Navbar(){
    return(
        <nav className="bg-blue-500 text-2xl p-4 text-white">
            <h1 className="text-xl font-bold">Student Management System</h1>
            <div className="flex space-x-4">
                <Link to="/login" className="hover:underline">
                Login</Link>
                <br></br>
                <Link to="/register" className="hover:underline">

                    Register
                </Link>
                
            </div>
        </nav>
    )
}

export default Navbar