import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-teal-800 text-white font-bold px-4 py-3 flex gap-6 justify-center z-50 relative">
      <Link to="/" className="text-emerald-400 hover:text-green-950 transition-colors">
        Home
      </Link>
      <Link to="/auth" className="text-emerald-400 hover:text-green-950 transition-colors">
        Login / Sign Up
      </Link>
    </nav>
  );
}
