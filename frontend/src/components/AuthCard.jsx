import React, { useState } from 'react';
import { User, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AuthCard() {
  const [userType, setUserType] = useState('user');
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [showPassword, setShowPassword] = useState(false);
  
  // State for form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState(''); // Only used for Signup
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleUserTypeChange = (type) => {
    setUserType(type);
    if (type === 'admin') setAuthMode('login'); // Admins can't sign up
  };

  const handleSubmit = async () => {
    setError('');
    
    // Determine which backend endpoint to hit
    const endpoint = authMode === 'login' 
      ? 'http://localhost:5001/auth/login' 
      : 'http://localhost:5001/auth/signup';

    // Prepare data payload 
    const payload = authMode === 'login'
      ? { email, password }
      : { email, password, username };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();

      if (data.success) {
        if (authMode === 'signup') {
            // SUCCESSFUL SIGNUP: Switch to login mode
            alert("Account created successfully! Please sign in.");
            setAuthMode('login');
            setPassword(''); // Clear sensitive fields
        } else {
            // SUCCESSFUL LOGIN: Clear old fields, save data and redirect
            localStorage.clear();

            localStorage.setItem('userRole', data.role);
            localStorage.setItem('userId', data.user.id);
            localStorage.setItem('userName', data.user.name);
            localStorage.setItem('userPicture', data.user.picture || '');
            
            alert(`Welcome ${data.user.name}!`);
            
            if (data.role === 'admin') {
                window.location.href = '/admin'; // Go to admin's dashboard
            } else {
                window.location.href = '/user'; // Go to user's dashboard
            }
        }
      } else {
        setError(data.message || 'Action failed');
      }
    } catch (err) {
      console.error(err);
      setError('Cannot connect to server. Is the backend running?');
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden relative z-10 animate-fade-in-up">
      {/* Header Section */}
      <div className="bg-[#11655A] p-8 text-center relative overflow-hidden">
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

      {/* User Type Toggle (User vs Admin) */}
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
          
          {/* USERNAME FIELD (Conditional: Only show for User Signup) */}
          {authMode === 'signup' && (
            <div className="relative group animate-fade-in">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400 group-focus-within:text-[#21B6A8] transition-colors" />
                </div>
                <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#21B6A8] focus:border-transparent transition-all duration-200"
                placeholder="Full Name / Username"
                />
            </div>
          )}

          {/* Email Field */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-[#21B6A8] transition-colors" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#21B6A8] focus:border-transparent transition-all duration-200"
              placeholder={userType === 'admin' ? "Admin ID" : "Email Address"}
            />
          </div>

          {/* Password Field */}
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
        {error && <p className="text-red-500 text-sm text-center font-medium animate-pulse">{error}</p>}

        {/* Toggle between Login and Signup modes */}
        <div className="flex items-center justify-between text-sm">
          {userType === 'user' && (
            <button 
              onClick={() => {
                setAuthMode(authMode === 'login' ? 'signup' : 'login');
                setError(''); // Clear errors when switching
              }}
              className="font-medium text-[#21B6A8] hover:text-[#116530] transition-colors"
            >
              {authMode === 'login' ? "Create account" : "Already have an account?"}
            </button>
          )}
          
          <a href="#" className="font-medium text-gray-500 hover:text-[#116530] transition-colors ml-auto">
            Forgot password?
          </a>
        </div>

        {/* Submit Button */}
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
      
      {/* Footer */}
      <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 flex items-center justify-center">
        <p className="text-xs text-gray-500 text-center">
          Protected by ReviewGuard Security Systems.
        </p>
      </div>
    </div>
  );
}