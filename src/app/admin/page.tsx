"use client";

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Phone, CheckCircle, Clock, ExternalLink, RefreshCcw } from 'lucide-react';

export default function AdminPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 1. ฟังก์ชันดึงข้อมูลออเดอร์
  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) setOrders(data);
    setLoading(false);
  };

  // 2. ระบบ Real-time: ฟังเสียงสัญญานเมื่อมีข้อมูลใหม่
  useEffect(() => {
    fetchOrders();

    const channel = supabase
      .channel('schema-db-changes')
      .on('postgres_changes', 
        { event: 'INSERT', schema: 'public', table: 'orders' }, 
        (payload) => {
          setOrders((prev) => [payload.new, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // 3. ฟังก์ชันอัปเดตสถานะ (เช่น ทำเสร็จแล้ว)
  const updateStatus = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', id);

    if (!error) {
      setOrders(orders.map(order => order.id === id ? { ...order, status: newStatus } : order));
    }
  };

  if (loading) return <div className="p-10 text-center">กำลังโหลดออเดอร์...</div>;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <RefreshCcw className="text-blue-400" /> รายการสั่งอาหารวันนี้
          </h1>
          <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
            ออเดอร์ทั้งหมด: {orders.length}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => (
            <div key={order.id} className={`p-6 rounded-3xl border-2 transition-all ${order.status === 'completed' ? 'bg-slate-800 border-green-500/30 opacity-60' : 'bg-slate-800 border-blue-500/30'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-blue-400">{order.customer_name}</h3>
                  <p className="text-sm text-slate-400">
                    {new Date(order.created_at).toLocaleTimeString('th-TH')}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'pending' ? 'bg-orange-500/20 text-orange-500' : 'bg-green-500/20 text-green-500'}`}>
                  {order.status === 'pending' ? 'กำลังรอ' : 'เสร็จแล้ว'}
                </span>
              </div>

              {/* รายการอาหาร */}
              <div className="space-y-2 mb-6 bg-slate-900/50 p-3 rounded-xl">
                {order.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="text-slate-400">฿{item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="border-t border-slate-700 pt-2 mt-2 flex justify-between font-bold">
                  <span>ยอดรวม</span>
                  <span className="text-green-400">฿{order.total_price}</span>
                </div>
              </div>

              {/* ช่องทางติดต่อ */}
              <div className="flex flex-col gap-3 mb-6">
                <a href={`tel:${order.customer_phone}`} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-xl transition-all justify-center">
                  <Phone size={18} /> โทรหาลูกค้า ({order.customer_phone})
                </a>
                {order.secondary_contact && (
                  <div className="text-xs text-slate-400 bg-slate-700/50 p-2 rounded-lg text-center">
                    ติดต่อสำรอง: {order.secondary_contact}
                  </div>
                )}
              </div>

              {/* ปุ่มจัดการสถานะ */}
              {order.status === 'pending' && (
                <button 
                  onClick={() => updateStatus(order.id, 'completed')}
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold transition-all"
                >
                  <CheckCircle size={20} /> ทำเสร็จแล้ว/ส่งแล้ว
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}