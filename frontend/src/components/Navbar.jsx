import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const userName = localStorage.getItem('userName');
  const userRole = localStorage.getItem('userRole');
  const userPicture = localStorage.getItem('userPicture');
  const hasValidPicture = userPicture && userPicture !== "null" && userPicture !== "";
  const isLoggedIn = !!userName;
  const isAdmin = userRole === 'admin';

  //console.log("NAVBAR:", { userName, userPicture });


  return (
    <nav className="navbar font-bold px-4 py-3 flex justify-between items-center">
      {/* Admin circle - far left */}
      {isAdmin && (
        <div className="relative group">
            <Link to="/admin">
            <div className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors">
                <img
                    src="/icons/admin.png"
                    alt="admin"
                    className="w-8 h-8 p-1 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:bg-emerald-600 transition-colors"/>
            </div>
            </Link>
            <span className="absolute top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Admin Dashboard</span>
        </div>
      )}
      {/* Left/center links */}
      <div className="flex gap-8 flex-1 justify-center">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/auth" className="nav-link">Login / Sign Up</Link>
        <Link to="/search" className="nav-link">Browse</Link>
      </div>
      
      {/* Profile circle - far right */}
      {isLoggedIn && (
        <div className="relative group">
            <Link to="/user">
            {hasValidPicture ? (
                <img
                src={userPicture}
                alt="profile"
                className="w-8 h-8 rounded-full object-cover cursor-pointer border border-emerald-500"
                />
            ) : (
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer hover:bg-emerald-600 transition-colors">
                {userName.charAt(0).toUpperCase()}
                </div>
            )}
            </Link>

            <span className="absolute top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            My Dashboard
            </span>
        </div>
        )}
    </nav>
  );
}