import React, { useState } from 'react';
import { X, PlusCircle, CheckCircle2, ShoppingBag } from 'lucide-react';

export default function PostAccountModal({ onClose, onSubmitAccount }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Instagram');
  const [price, setPrice] = useState('');
  const [stats, setStats] = useState('');
  const [seller, setSeller] = useState('');
  const [description, setDescription] = useState('');
  const [hasGalochka, setHasGalochka] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !seller) {
      alert("Iltimos, e'lon sarlavhasi, narxi va aloqa ma'lumotlarini kiriting!");
      return;
    }

    const newAccount = {
      id: 'user_acc_' + Date.now(),
      title,
      type,
      hasGalochka,
      price: parseInt(price) || 500000,
      seller,
      verifiedSeller: false,
      stats: stats || 'Foydalanuvchi akkaunti',
      image: type === 'Instagram' 
        ? 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80'
        : type === 'YouTube'
        ? 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=600&q=80'
        : type === 'PUBG Mobile'
        ? 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80'
        : 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
      description: description || "Sotuvchi tomonidan taqdim etilgan akkount."
    };

    onSubmitAccount(newAccount);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card max-w-lg w-full rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-amber-600 to-orange-700 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-6 h-6 text-white" />
            <h2 className="text-xl font-black text-white">Akkountni Sotuvga Qo'shish</h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-950/60 text-slate-300 hover:text-white flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase block mb-1">
              1. Sarlavha (Nom)
            </label>
            <input
              type="text"
              required
              placeholder="Masalan: Instagram 25k Obunachi Galochkali"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase block mb-1">
                2. Tur (Kategoriya)
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
                <option value="PUBG Mobile">PUBG Mobile</option>
                <option value="Free Fire">Free Fire</option>
                <option value="Standoff 2">Standoff 2</option>
                <option value="Clash of Clans">Clash of Clans</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase block mb-1">
                3. Sotish Narxi (So'mda)
              </label>
              <input
                type="number"
                required
                placeholder="1500000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase block mb-1">
                4. Statistika (Qisqacha)
              </label>
              <input
                type="text"
                placeholder="Level 70, 30k obunachi"
                value={stats}
                onChange={(e) => setStats(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase block mb-1">
                5. Telegram / Telefoningiz
              </label>
              <input
                type="text"
                required
                placeholder="@username"
                value={seller}
                onChange={(e) => setSeller(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="galochkaCheck"
              checked={hasGalochka}
              onChange={(e) => setHasGalochka(e.target.checked)}
              className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500"
            />
            <label htmlFor="galochkaCheck" className="text-xs font-bold text-slate-300 flex items-center gap-1.5 cursor-pointer">
              <span>Akkauntda Rasmiy Ko'k Galochka Bor</span>
              <CheckCircle2 className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            </label>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase block mb-1">
              6. Qo'shimcha Izoh
            </label>
            <textarea
              rows="3"
              placeholder="Akkaunt skinlari va imkoniyatlari haqida yozing..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-gold py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>E'lonni Bepul Joylashtirish</span>
          </button>

        </form>

      </div>
    </div>
  );
}
