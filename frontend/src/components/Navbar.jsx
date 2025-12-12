import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({onNavigate}){
    return(
        <nav className="bg-teal-800 text-white font-bold px-4 py-3 flex gap-6 justify-center">
            <Link to="/" className="text-emerald-400 hover:text-green-950">Home</Link>
            <Link to="/auth" className="text-emerald-400 hover:text-green-950 transition-colors">Login / Sign Up</Link>
            <Link to="/search" className="text-emerald-400 hover:text-green-950">Browse</Link>
            <Link to="/user" className="text-emerald-400 hover:text-green-950">My Dashboard</Link>
        </nav>

    );
}