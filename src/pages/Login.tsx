import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, User } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/admin');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5] px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full glass p-12 rounded-[40px] shadow-2xl"
      >
        <div className="text-center mb-12">
          <div className="font-serif italic text-4xl font-bold mb-4">MKA.</div>
          <p className="text-sm opacity-50 font-mono uppercase tracking-widest">Admin Access Only</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase opacity-40">
              <User size={12} />
              Username
            </div>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-transparent border-b border-black/10 py-2 focus:border-black outline-none transition-colors" 
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase opacity-40">
              <Lock size={12} />
              Password
            </div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-black/10 py-2 focus:border-black outline-none transition-colors" 
            />
          </div>

          {error && <p className="text-red-500 text-xs font-mono">{error}</p>}

          <button className="w-full bg-black text-white py-6 rounded-full font-medium hover:bg-black/80 transition-all">
            Authorize
          </button>
        </form>
      </motion.div>
    </div>
  );
}
