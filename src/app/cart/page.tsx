"use client";

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Wallet, CreditCard, User, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import QRCode from 'react-qr-code';
import { supabase } from '@/lib/supabase';

export default function CartPage() {
  const [items, setItems] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'qr' | null>(null);

  useEffect(() => {
    // ดึงข้อมูลจาก LocalStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
    setIsLoaded(true);
  }, []);

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isPhoneValid = customerPhone.length === 10 && /^[0-9]+$/.test(customerPhone);

  const handleCheckout = async () => {
    if (customerName.length < 2 || !isPhoneValid || !paymentMethod) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    const { error } = await supabase
      .from('orders')
      .insert([{ 
        customer_name: customerName,
        customer_phone: customerPhone,
        secondary_contact: customerContact,
        items: items, 
        total_price: totalPrice,
        payment_method: paymentMethod,
        status: 'pending'
      }]);

    if (!error) {
      alert('สั่งอาหารสำเร็จ!');
      localStorage.removeItem('cart');
      window.location.href = "/";
    } else {
      alert('Error: ' + error.message);
    }
  };

  if (!isLoaded) return <div className="p-10 text-center">กำลังโหลด...</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white p-4 shadow-sm flex items-center gap-4">
        <Link href="/menu"><ArrowLeft /></Link>
        <h1 className="text-xl font-bold font-sans">ยืนยันออเดอร์</h1>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        {/* ข้อมูลลูกค้า */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold mb-4 flex items-center gap-2"><User size={18} className="text-orange-600"/>ข้อมูลผู้สั่ง</h2>
          <div className="space-y-3">
            <input 
              className="w-full p-3 rounded-xl bg-gray-50 border outline-none focus:border-orange-500"
              placeholder="ชื่อของคุณ"
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <input 
              className="w-full p-3 rounded-xl bg-gray-50 border outline-none focus:border-orange-500"
              placeholder="เบอร์โทรศัพท์ 10 หลัก"
              maxLength={10}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
          </div>
        </div>

        {/* รายการสินค้า */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-bold mb-4">รายการอาหารในตะกร้า</h2>
          {items.length === 0 ? (
            <p className="text-gray-400 text-center py-4">ไม่มีสินค้า</p>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <span className="text-sm">{item.name} x {item.quantity}</span>
                  <span className="font-bold text-sm">฿{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t pt-3 mt-3 flex justify-between font-bold text-orange-600 text-lg">
                <span>ยอดรวมทั้งหมด</span>
                <span>฿{totalPrice}</span>
              </div>
            </div>
          )}
        </div>

        {/* วิธีชำระเงิน */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setPaymentMethod('cash')}
            className={`p-4 rounded-3xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'cash' ? 'border-orange-600 bg-orange-50' : 'bg-white border-transparent'}`}
          >
            <Wallet /> <span className="text-xs font-bold">เงินสด</span>
          </button>
          <button 
            onClick={() => setPaymentMethod('qr')}
            className={`p-4 rounded-3xl border-2 flex flex-col items-center gap-2 transition-all ${paymentMethod === 'qr' ? 'border-orange-600 bg-orange-50' : 'bg-white border-transparent'}`}
          >
            <CreditCard /> <span className="text-xs font-bold">QR Pay</span>
          </button>
        </div>

        {paymentMethod === 'qr' && (
          <div className="bg-white p-6 rounded-3xl text-center shadow-inner">
            <p className="font-bold mb-3">สแกนเพื่อชำระเงิน</p>
            <div className="flex justify-center bg-white p-2 border inline-block mx-auto">
              <QRCode value={`https://promptpay.io/0812345678/${totalPrice}`} size={160} />
            </div>
          </div>
        )}

        <button 
          onClick={handleCheckout}
          disabled={items.length === 0}
          className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg ${items.length > 0 ? 'bg-orange-600' : 'bg-gray-300'}`}
        >
          ยืนยันการสั่งซื้อ
        </button>
      </div>
    </div>
  );
}