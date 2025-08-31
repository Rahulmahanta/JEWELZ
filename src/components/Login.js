import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Hardcoded credentials
  const VALID_USERNAME = 'admin';
  const VALID_PASSWORD = 'admin123';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      // Successful login - redirect to dashboard
      navigate('/dashboard');
    } else {
      // Failed login - show error
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundImage: 'url(/desert-background.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/10"></div>
      
      <div className="max-w-md w-full relative z-10">
        {/* Login Card with enhanced glassmorphism */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border-2 border-gray-200 relative overflow-hidden">
          {/* Inner glass layer */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/80 to-white/70 rounded-3xl"></div>
          {/* Content wrapper */}
          <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-sans font-black text-gray-900 mb-3 drop-shadow-2xl tracking-wide">
              INFINITY DUBAI
            </h1>
            <p className="text-gray-800 font-semibold text-lg drop-shadow-xl tracking-wide">Welcome back</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Field */}
            <div>
              <label htmlFor="username" className="block text-base font-semibold text-gray-900 mb-3 drop-shadow-lg tracking-wide">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-primary-500/60 focus:border-primary-500 outline-none transition-all duration-200 font-sans bg-white/90 backdrop-blur-md text-gray-900 text-lg font-medium placeholder-gray-500"
                placeholder="Enter your username"
                required
              />
            </div>

                        {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-base font-semibold text-gray-900 mb-3 drop-shadow-lg tracking-wide">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-primary-500/60 focus:border-primary-500 outline-none transition-all duration-200 font-sans bg-white/90 backdrop-blur-md text-gray-900 text-lg font-medium placeholder-gray-500"
                placeholder="Enter your password"
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-red-800 text-base font-semibold text-center bg-red-100/90 backdrop-blur-md border-2 border-red-300 rounded-xl p-4 drop-shadow-xl">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-sans font-black text-xl py-4 px-6 rounded-xl hover:from-secondary-500 hover:to-primary-600 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl backdrop-blur-sm tracking-wider"
            >
              LOGIN
            </button>
          </form>  
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-base text-gray-700 font-medium drop-shadow-lg tracking-wide">
            © 2025 TVR. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
