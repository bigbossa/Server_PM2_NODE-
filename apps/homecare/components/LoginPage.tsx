import React, { useState } from 'react';
import { Wrench, ArrowRight, Lock, User } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
       onLogin();
    } else {
       setError('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-gray-100 animate-in fade-in zoom-in duration-300">
        <div className="flex flex-col items-center mb-8">
            <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-4 rounded-2xl shadow-lg mb-4 transform rotate-3 hover:rotate-6 transition-transform">
              <Wrench className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">HomeCare Assistant</h1>
            <p className="text-gray-500 text-sm mt-2">ลงชื่อเข้าใช้เพื่อจัดการบ้านของคุณ</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white text-sm"
              placeholder="ชื่อผู้ใช้"
            />
          </div>
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white text-sm"
              placeholder="รหัสผ่าน"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-xs text-center font-medium animate-pulse">
              {error}
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          >
            <span>เข้าสู่ระบบ</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            © 2024 HomeCare Assistant
          </p>
        </div>
      </div>
    </div>
  );
};
