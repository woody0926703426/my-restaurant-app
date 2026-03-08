import React from 'react';
import Link from 'next/link';
import { Utensils, ShoppingBag, Clock } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-orange-50">
      {/* ส่วนหัว (Hero Section) */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600 flex items-center gap-2">
            <Utensils /> FreshBite
          </h1>
          <Link href="/admin-login">
            <button className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              แผงควบคุมร้าน
            </button>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4">
            หิวเมื่อไหร่ก็ <span className="text-orange-600">สั่งเลย</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            สั่งอาหารออนไลน์ง่ายๆ แล้วมารับที่ร้านได้ทันที ไม่ต้องรอนาน
          </p>
          
          <Link href="/menu">
            <button className="bg-orange-600 hover:bg-orange-700 text-white text-xl px-8 py-4 rounded-2xl shadow-lg transition-all transform hover:scale-105">
              เริ่มสั่งอาหารตอนนี้
            </button>
          </Link>
        </div>

        {/* ส่วนฟีเจอร์สั้นๆ */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="text-orange-600" />
            </div>
            <h3 className="font-bold mb-2">สั่งออนไลน์</h3>
            <p className="text-gray-500 text-sm">เลือกเมนูโปรดผ่านหน้าเว็บได้ทุกที่</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="text-orange-600" />
            </div>
            <h3 className="font-bold mb-2">ไม่ต้องรอคิว</h3>
            <p className="text-gray-500 text-sm">รับแจ้งเตือนเมื่ออาหารเสร็จ พร้อมมารับทันที</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Utensils className="text-orange-600" />
            </div>
            <h3 className="font-bold mb-2">อาหารสดใหม่</h3>
            <p className="text-gray-500 text-sm">เราทำสดใหม่ทุกออเดอร์เพื่อคุณ</p>
          </div>
        </div>
      </main>
    </div>
    
  );
}
