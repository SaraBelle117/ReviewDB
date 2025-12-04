import React, { useState } from 'react';
import { User, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AuthCard() {
  const [userType, setUserType] = useState('user');
  const [authMode, setAuthMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleUserTypeChange = (type) => {
    setUserType(type);
    if (type === 'admin') setAuthMode('login');
  };

  const handleSubmit = async () => {
    setError('');
    
    try {
      // API CALL TO BACKEND
      const response = await fetch('http://localhost:5000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();

      if (data.success) {
        // Store auth data (Using localStorage for this assignment)
        localStorage.setItem('userRole', data.role);
        localStorage.setItem('userName', data.user.name);
        
        alert(`Login Successful! Welcome ${data.role}`);
        
        // Redirect based on role 
        if (data.role === 'admin') {
            // In the real app, this would go to /admin-dashboard
            navigate('/'); 
        } else {
            navigate('/professional/1'); 
        }
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (err) {
      setError('Cannot connect to server. Is backend running?');
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden relative z-10 animate-fade-in-up">
      {/* Header */}
      <div className="bg-[#116530] p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[#18A558] opacity-10 pattern-grid-lg"></div>
        <h2 className="text-3xl font-bold text-white mb-2 relative z-10">
          {userType === 'admin' ? 'Admin Portal' : (authMode === 'login' ? 'Welcome Back' : 'Join Us')}
        </h2>
        <p className="text-[#A3EBB1] text-sm relative z-10">
          {userType === 'admin' 
            ? 'Enter your credentials to manage reviews' 
            : (authMode === 'login' ? 'Sign in to access your reviews' : 'Create an account to start reviewing')}
        </p>
      </div>

      {/* Type Toggle */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => handleUserTypeChange('user')}
          className={`flex-1 py-4 text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2
            ${userType === 'user' ? 'text-[#116530] bg-white border-b-2 border-[#116530]' : 'text-gray-400 bg-gray-50 hover:bg-gray-100'}`}
        >
          <User size={18} /> User
        </button>
        <button
          onClick={() => handleUserTypeChange('admin')}
          className={`flex-1 py-4 text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2
            ${userType === 'admin' ? 'text-[#116530] bg-white border-b-2 border-[#116530]' : 'text-gray-400 bg-gray-50 hover:bg-gray-100'}`}
        >
          <Lock size={18} /> Admin
        </button>
      </div>

      <div className="p-8 space-y-6">
        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-[#21B6A8] transition-colors" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#21B6A8] focus:border-transparent transition-all duration-200"
              placeholder={userType === 'admin' ? "Admin ID (try 'admin@test.com')" : "Email Address"}
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-[#21B6A8] transition-colors" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#21B6A8] focus:border-transparent transition-all duration-200"
              placeholder="Password"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-[#116530] transition-colors cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
        
        {/* Error Message Display */}
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button 
          onClick={handleSubmit}
          className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-[#18A558] hover:bg-[#116530] transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          <span className="absolute left-0 inset-y-0 flex items-center pl-3">
            <ArrowRight className="h-5 w-5 text-[#A3EBB1] group-hover:text-white transition-colors" />
          </span>
          {authMode === 'login' ? 'Sign In' : 'Create Account'}
        </button>
      </div>
    </div>
  );
}