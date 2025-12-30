"use client";
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Store, Utensils, Receipt, CheckCircle, BarChart3, Printer, ArrowLeft, ChevronRight, Trash2, Lock } from 'lucide-react';

// EXPANDED MENU DATA
const MENU_CATEGORIES = {
  "Burgers & Fries": [
    { id: 101, stall: "Stall 1", item: "Veg Maharaja Burger", price: 150 },
    { id: 102, stall: "Stall 1", item: "Cheese Lava Burger", price: 180 },
    { id: 103, stall: "Stall 1", item: "Classic Salted Fries", price: 90 },
    { id: 104, stall: "Stall 1", item: "Peri Peri Fries", price: 110 },
  ],
  "Pizzas": [
    { id: 201, stall: "Stall 2", item: "Margherita Pizza (M)", price: 250 },
    { id: 202, stall: "Stall 2", item: "Farmhouse Pizza (M)", price: 350 },
    { id: 203, stall: "Stall 2", item: "Paneer Tikka Pizza", price: 380 },
    { id: 204, stall: "Stall 2", item: "Extra Cheese Topping", price: 50 },
  ],
  "Rolls & Wraps": [
    { id: 301, stall: "Stall 3", item: "Veg Kathi Roll", price: 90 },
    { id: 302, stall: "Stall 3", item: "Paneer Tikka Roll", price: 130 },
    { id: 303, stall: "Stall 3", item: "Double Egg Roll", price: 100 },
    { id: 304, stall: "Stall 3", item: "Masala Soya Chaap Roll", price: 140 },
  ],
  "Chinese & Momos": [
    { id: 401, stall: "Stall 4", item: "Veg Steamed Momos", price: 120 },
    { id: 402, stall: "Stall 4", item: "Chilli Paneer Dry", price: 220 },
    { id: 403, stall: "Stall 4", item: "Veg Fried Rice", price: 160 },
  ],
  "Beverages": [
    { id: 501, stall: "Stall 5", item: "Masala Chai", price: 20 },
    { id: 502, stall: "Stall 5", item: "Cold Coffee", price: 90 },
    { id: 503, stall: "Stall 5", item: "Oreo Shake", price: 130 },
  ]
};

const ADMIN_PIN = "1234"; // YOU CAN CHANGE YOUR PIN HERE

export default function StreetFoodHub() {
  const [view, setView] = useState('menu'); // 'menu', 'admin', 'receipt', 'auth'
  const [pinInput, setPinInput] = useState('');
  const [activeCategory, setActiveCategory] = useState("Burgers & Fries");
  const [cart, setCart] = useState([]);
  const [salesHistory, setSalesHistory] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('sh_sales_v2');
    if (saved) setSalesHistory(JSON.parse(saved));
  }, []);

  const addToCart = (item) => {
    setCart([...cart, { ...item, cartId: Date.now() + Math.random() }]);
  };

  const processBill = () => {
    const newOrder = {
      id: Math.floor(1000 + Math.random() * 9000),
      items: cart,
      total: cart.reduce((sum, i) => sum + i.price, 0),
      date: new Date().toLocaleString()
    };
    const updatedHistory = [newOrder, ...salesHistory];
    setSalesHistory(updatedHistory);
    localStorage.setItem('sh_sales_v2', JSON.stringify(updatedHistory));
    setCurrentOrder(newOrder);
    setCart([]);
    setView('receipt');
  };

  const handleAdminAuth = () => {
    if (pinInput === ADMIN_PIN) {
      setView('admin');
      setPinInput('');
    } else {
      alert("Incorrect PIN!");
      setPinInput('');
    }
  };

  if (!mounted) return null;

  // --- VIEW: ADMIN AUTH (PIN ENTRY) ---
  if (view === 'auth') return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-3xl w-full max-w-sm text-center shadow-2xl">
        <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="text-orange-600" />
        </div>
        <h2 className="text-2xl font-black mb-2">Owner Login</h2>
        <p className="text-gray-400 text-sm mb-6">Enter PIN to view Sales Reports</p>
        <input 
          type="password" 
          value={pinInput}
          onChange={(e) => setPinInput(e.target.value)}
          placeholder="Enter 4-digit PIN"
          className="w-full border-2 border-gray-100 rounded-xl p-4 text-center text-2xl tracking-widest mb-4 focus:border-orange-500 outline-none"
        />
        <div className="flex gap-3">
          <button onClick={() => setView('menu')} className="flex-1 py-4 font-bold text-gray-400">Cancel</button>
          <button onClick={handleAdminAuth} className="flex-1 bg-orange-600 text-white rounded-xl font-bold">Verify</button>
        </div>
      </div>
    </div>
  );

  // --- VIEW: PRINTABLE RECEIPT ---
  if (view === 'receipt') return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center justify-center">
      <div id="bill-print" className="bg-white p-6 w-full max-w-[320px] shadow-lg font-mono border border-gray-200">
        <div className="text-center border-b-2 border-dashed pb-4 mb-4">
          <h2 className="text-2xl font-black">STREETFOOD HUB</h2>
          <p className="text-[10px] mt-1">{currentOrder.date}</p>
          <p className="text-sm font-bold mt-2 bg-black text-white py-1">TOKEN: #{currentOrder.id}</p>
        </div>
        <div className="space-y-2 mb-6">
          {currentOrder.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-xs">
              <span>{item.item}</span>
              <span>₹{item.price}</span>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-black pt-2 flex justify-between text-lg font-black">
          <span>GRAND TOTAL</span>
          <span>₹{currentOrder.total}</span>
        </div>
        <p className="text-[10px] text-center mt-8 uppercase tracking-widest opacity-50">100% Original Taste</p>
      </div>
      <div className="mt-8 flex gap-4 no-print">
        <button onClick={() => window.print()} className="bg-blue-600 text-white px-8 py-3 rounded-xl flex items-center gap-2 font-bold shadow-lg"><Printer size={20}/> Print Receipt</button>
        <button onClick={() => setView('menu')} className="bg-gray-800 text-white px-8 py-3 rounded-xl font-bold">New Order</button>
      </div>
      <style jsx global>{`
        @media print {
          body * { visibility: hidden; }
          #bill-print, #bill-print * { visibility: visible; }
          #bill-print { position: absolute; left: 0; top: 0; width: 100%; box-shadow: none; border: none; }
          .no-print { display: none; }
        }
      `}</style>
    </div>
  );

  // --- VIEW: ADMIN DASHBOARD ---
  if (view === 'admin') return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b p-4 flex justify-between items-center sticky top-0 z-10">
        <button onClick={() => setView('menu')} className="flex items-center gap-2 font-bold text-gray-600"><ArrowLeft size={18}/> Back</button>
        <h1 className="font-black text-lg tracking-tight">SALES INTELLIGENCE</h1>
        <button onClick={() => { if(confirm("Permanently delete all sales data?")) { setSalesHistory([]); localStorage.removeItem('sh_sales_v2'); }}}><Trash2 size={20} className="text-red-500"/></button>
      </header>
      <main className="p-6 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-green-600 text-white p-8 rounded-[2rem] shadow-xl shadow-green-100">
            <p className="opacity-70 text-xs font-bold uppercase mb-2">Total Earnings</p>
            <h2 className="text-5xl font-black italic">₹{salesHistory.reduce((s, o) => s + o.total, 0)}</h2>
            <p className="mt-4 text-xs bg-green-700 w-fit px-3 py-1 rounded-full">100% Business Revenue</p>
          </div>
          <div className="bg-white border-2 border-gray-100 p-8 rounded-[2rem] flex flex-col justify-center">
            <p className="text-gray-400 text-xs font-bold uppercase mb-2">Total Orders</p>
            <h2 className="text-5xl font-black text-gray-900">{salesHistory.length}</h2>
          </div>
        </div>
        
        <h3 className="font-black text-gray-400 uppercase text-xs mb-4 tracking-widest">Order History Log</h3>
        <div className="space-y-3">
          {salesHistory.map((order, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 flex justify-between items-center shadow-sm">
              <div>
                <p className="font-black text-gray-800">Order #{order.id}</p>
                <p className="text-[10px] text-gray-400 font-bold">{order.date}</p>
                <div className="flex gap-1 mt-1">
                  {order.items.slice(0,2).map((item, i) => <span key={i} className="text-[9px] bg-gray-100 px-1 rounded">{item.item}</span>)}
                  {order.items.length > 2 && <span className="text-[9px] bg-gray-100 px-1 rounded">+{order.items.length - 2} more</span>}
                </div>
              </div>
              <p className="font-black text-xl text-green-600">₹{order.total}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );

  // --- VIEW: MAIN POS MENU ---
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="bg-white border-b p-4 px-6 flex justify-between items-center sticky top-0 z-30">
        <h1 className="font-black text-2xl tracking-tighter flex items-center gap-2 text-orange-600">
          <Store size={28} fill="currentColor"/> STREETFOOD HUB
        </h1>
        <button onClick={() => setView('auth')} className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all">
          <BarChart3 size={20}/>
        </button>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Modern Category Sidebar */}
        <div className="w-full md:w-72 bg-gray-50 border-r p-6 space-y-3 overflow-y-auto">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Cuisine Categories</p>
          {Object.keys(MENU_CATEGORIES).map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`w-full text-left p-4 rounded-2xl font-black text-sm flex justify-between items-center transition-all ${activeCategory === cat ? 'bg-orange-600 text-white shadow-xl shadow-orange-100 translate-x-1' : 'bg-white border border-gray-100 text-gray-500 hover:border-orange-300'}`}
            >
              {cat} <ChevronRight size={16} className={activeCategory === cat ? 'opacity-100' : 'opacity-20'}/>
            </button>
          ))}
        </div>

        {/* Item Grid */}
        <div className="flex-1 p-8 overflow-y-auto bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MENU_CATEGORIES[activeCategory].map(item => (
              <button 
                key={item.id} 
                onClick={() => addToCart(item)}
                className="group relative bg-white p-6 rounded-[2rem] border-2 border-gray-50 text-left hover:border-orange-500 transition-all active:scale-95"
              >
                <p className="text-[10px] font-black text-orange-500 uppercase mb-1">{item.stall}</p>
                <p className="font-black text-xl text-gray-800 leading-tight mb-4">{item.item}</p>
                <div className="flex justify-between items-center mt-auto">
                  <p className="font-black text-2xl text-gray-900">₹{item.price}</p>
                  <div className="bg-gray-900 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold group-hover:bg-orange-600">+</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modern Floating Checkout Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl bg-gray-900 text-white p-5 rounded-[2.5rem] shadow-2xl z-40 flex justify-between items-center animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="pl-4">
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Order Value</p>
            <p className="text-3xl font-black text-orange-500">₹{cart.reduce((s, i) => s + i.price, 0)}</p>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => setCart([])} className="text-xs font-black uppercase text-gray-500 hover:text-white transition-colors">Reset</button>
            <button 
              onClick={processBill}
              className="bg-orange-600 text-white px-12 py-4 rounded-[2rem] font-black text-lg hover:bg-orange-500 shadow-xl shadow-orange-900/20 active:scale-95 transition-all"
            >
              CREATE BILL
            </button>
          </div>
        </div>
      )}
    </div>
  );
}