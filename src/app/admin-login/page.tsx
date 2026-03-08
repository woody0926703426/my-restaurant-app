"use client";
import React, { useState } from 'react'; // เพิ่ม React เข้าไปด้วยเพื่อความชัวร์
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "1234") { 
      router.push('/admin');
    } else {
      alert("รหัสผ่านไม่ถูกต้อง");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form onSubmit={handleLogin} className="bg-slate-800 p-8 rounded-3xl shadow-xl w-full max-w-sm border border-slate-700">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">Admin Login</h1>
        <input 
          type="password" 
          placeholder="ใส่รหัสผ่านร้านค้า" 
          className="w-full p-4 rounded-xl bg-slate-900 text-white mb-4 border border-slate-700 outline-none focus:border-orange-600"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold hover:bg-orange-700 transition-all">
          เข้าสู่ระบบแอดมิน
        </button>
      </form>
    </div>
  );
}