import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({onNavigate}){
    return(
        <nav className="navbar font-bold px-8 py-8 flex gap-8 justify-evenly items-center">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/auth" className="nav-link">Login / Sign Up</Link>
        <Link to="/search" className="nav-link">Browse</Link>
        <Link to="/user" className="nav-link">My Dashboard</Link>
        </nav>
    );
}