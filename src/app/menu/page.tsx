"use client";

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// 1. จำลองข้อมูลอาหาร (เดี๋ยวเราจะย้ายไปไว้ใน Supabase ภายหลัง)
const menuItems = [
  { id: 1, name: 'ปังหน้าเนยนม', price: 25, category: 'ขนมปังปิ้ง', image: 'https://img-global.cpcdn.com/recipes/3d12149f7a07b11b/680x781cq80/%E0%B8%A3%E0%B8%9B-%E0%B8%AB%E0%B8%A5%E0%B8%81-%E0%B8%82%E0%B8%AD%E0%B8%87-%E0%B8%AA%E0%B8%95%E0%B8%A3-%E0%B8%82%E0%B8%99%E0%B8%A1%E0%B8%9B%E0%B8%87%E0%B8%9B%E0%B8%87%E0%B9%80%E0%B8%95%E0%B8%B2%E0%B8%96%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%99%E0%B8%A2-%E0%B8%99%E0%B8%A1-%E0%B8%99%E0%B8%B3%E0%B8%95%E0%B8%B2%E0%B8%A5.jpg' },
  { id: 2, name: 'ปังหน้าโอวัลติน ข็อกโกแลต', price: 25, category: 'ขนมปังปิ้ง', image: 'https://img.wongnai.com/p/256x256/2024/03/09/5b99f9822e254eb5b8fe3726d4fedfa9.jpg' },
  { id: 3, name: 'ปังหน้านูเทลล่า+กล้วย', price: 35, category: 'ขนมปังปิ้ง', image: 'https://pbs.twimg.com/media/C6oPszDVAAAV_hM.jpg' },
  { id: 4, name: 'ปังหน้าแยมสตอเบอร์รี่', price: 25, category: 'ขนมปังปิ้ง', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZs2PiT58kN3lxBJXtaTtNzOUG81z1UaV-uA&s' },
  { id: 5, name: 'วาฟเฟิลคาราเมล', price: 70, category: 'วาฟเฟิล', image: 'https://i.ytimg.com/vi/ZK9itMtAdoA/sddefault.jpg' },
  { id: 6, name: 'วาฟเฟิลนมสด', price: 70, category: 'วาฟเฟิล', image: 'https://i.ytimg.com/vi/x4DFYxFeDEs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBXnTv84ssko51Yi_gWfj4TIXFtpw' },
  { id: 7, name: 'วาฟเฟิลไอศครีม', price: 90, category: 'วาฟเฟิล', image: 'https://1.bp.blogspot.com/-jQfbEeynt8U/XtC_dIw1CyI/AAAAAAABnDg/9lN_HaEoG8U4VmFiSQWhxcnBhxJ5FWA-QCK4BGAsYHg/d/Easy%2BWaffles%2BBud%2527s%2BIce%2BCream%2B54.JPG' },
  { id: 8, name: 'ฮันนี่โทสต์', price: 90, category: 'ขนมปังปิ้ง', image: 'https://th-images.th-hellomagazine.com/wp-content/uploads/2023/02/17124934/%E0%B8%AE%E0%B8%B1%E0%B8%99%E0%B8%99%E0%B8%B5%E0%B9%82%E0%B8%97%E0%B8%AA%E0%B8%95%E0%B9%8C_f.jpg?tr=w-1200,h-900' },
  { id: 9, name: 'ชาไทย', price: 60, category: 'เครื่องดื่ม', image: 'https://cms.dmpcdn.com/food/2021/05/05/00a9fe30-ad7d-11eb-a73b-c395e0dfc07b_original.jpg' },
  { id: 10, name: 'ชาเขียว', price: 60, category: 'เครื่องดื่ม', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN8toQ1zyhTtEFT8QHNK4AutPT5ezw3rQAvA&s' },
  { id: 11, name: 'นมชมพู', price: 60, category: 'เครื่องดื่ม', image: 'https://obs-ect.line-scdn.net/r/ect/ect/cj0tNnZlOGptMXB0bHBpMCZzPWpwNiZ0PW0mdT0xZnZjODQycGMzNmcwJmk9MA' },
  { id: 12, name: 'มัจฉะลาเต้', price: 60, category: 'เครื่องดื่ม', image: 'https://momomatcha.com/wp-content/uploads/2023/11/%E0%B8%A1%E0%B8%B1%E0%B8%97%E0%B8%89%E0%B8%B0%E0%B8%A5%E0%B8%B2%E0%B9%80%E0%B8%95%E0%B9%89-%E0%B8%A1%E0%B8%B1%E0%B8%97%E0%B8%89%E0%B8%B0%E0%B9%82%E0%B8%81%E0%B9%82%E0%B8%81%E0%B9%89.jpg' },
  { id: 13, name: 'ลาเต้เย็น', price: 60, category: 'เครื่องดื่ม', image: 'https://www.nestleprofessional.co.th/sites/default/files/styles/np_recipe_detail/public/2022-04/nescafe-iced-signature-540x400.jpg?itok=5gl_au1G' },
];

export default function MenuPage() {
  const [cartCount, setCartCount] = useState(0);

  // โหลดจำนวนของในตะกร้าตอนเปิดหน้าเว็บครั้งแรก
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const items = JSON.parse(savedCart);
      const total = items.reduce((sum: number, i: any) => sum + i.quantity, 0);
      setCartCount(total);
    }
  }, []);

  const addToCart = (item: any) => {
    const rawData = localStorage.getItem('cart');
    let currentCart = rawData ? JSON.parse(rawData) : [];

    const existingIndex = currentCart.findIndex((i: any) => i.id === item.id);

    if (existingIndex > -1) {
      currentCart[existingIndex].quantity += 1;
    } else {
      currentCart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(currentCart));
    
    // อัปเดตตัวเลขบนวงกลมสีส้ม
    const total = currentCart.reduce((sum: number, i: any) => sum + i.quantity, 0);
    setCartCount(total);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10">
        <Link href="/"><ArrowLeft /></Link>
        <h1 className="text-xl font-bold text-orange-600">FreshBite Menu</h1>
        <Link href="/cart" className="relative p-2">
          <ShoppingCart size={24} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      <div className="p-4 max-w-md mx-auto space-y-4">
        {menuItems.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm flex justify-between items-center border border-gray-100">
            <div>
              <h3 className="font-bold text-gray-800">{item.name}</h3>
              <p className="text-orange-600 font-bold">฿{item.price}</p>
            </div>
            <button 
              onClick={() => addToCart(item)}
              className="bg-orange-600 text-white p-2 rounded-xl hover:bg-orange-700 active:scale-90 transition-all"
            >
              <Plus size={20} />
            </button>
          </div>
        ))}
      </div>

      {/* ปุ่มลอยด้านล่าง */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-0 right-0 px-4 max-w-md mx-auto">
          <Link href="/cart">
            <button className="w-full bg-orange-600 text-white py-4 rounded-2xl shadow-xl font-bold flex justify-between px-8 hover:bg-orange-700 transition-all">
              <span>{cartCount} รายการ</span>
              <span>ดูตะกร้าสินค้า</span>
              <span>฿{/* ราคารวมจะคำนวณในหน้าตะกร้า */}</span>
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}