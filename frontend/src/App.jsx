import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AuthCard from './components/AuthCard';
import ProfessionalDetails from './components/ProfessionalDetails'; 

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f0fdf4] flex flex-col font-sans relative overflow-hidden">
        
        {/* Background Elements */}
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-[#A3EBB1] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#21B6A8] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>

        <Navbar />

        <div className="flex-grow flex items-center justify-center p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<AuthCard />} />
            <Route path="/professional/:id" element={<ProfessionalDetails />} />
          </Routes>
        </div>
        
      </div>
    </BrowserRouter>
  );
}