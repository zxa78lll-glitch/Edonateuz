import React, { useState } from 'react';
import { X, CheckCircle2, Zap, ShieldCheck, CreditCard, Wallet, Smartphone, Gamepad2 } from 'lucide-react';

export default function DonateModal({ item, onClose, onSuccess }) {
  const [selectedPackage, setSelectedPackage] = useState(item.packages[0] || null);
  const [playerId, setPlayerId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Click');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!item) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!playerId.trim()) {
      alert("Iltimos, ID raqamingiz, Nikneyim yoki Akkaunt ma'lumotlarini kiriting!");
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(selectedPackage, item);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card max-w-xl w-full rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl relative">
        
        {/* Header with Background Gradient */}
        <div className={`p-6 bg-gradient-to-r ${item.bannerBg || 'from-cyan-900 to-indigo-950'} flex items-start justify-between relative`}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-950 border border-white/20 shadow-lg shrink-0">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-black text-white">{item.name}</h2>
                {item.isGalochka && <CheckCircle2 className="w-5 h-5 text-cyan-400 fill-cyan-400" />}
              </div>
              <p className="text-xs text-slate-200 font-medium">
                {item.category || item.type} — Arzon & Rasmiy yetkazish
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-950/60 text-slate-300 hover:text-white flex items-center justify-center border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Cashback Token Highlight */}
          <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
              <div>
                <span className="text-xs font-bold text-amber-300 block">KAFOLATLANGAN BONUS!</span>
                <span className="text-[11px] text-amber-200/80">Ushbu xarid uchun balansingizga +100 Token taqdim etiladi.</span>
              </div>
            </div>
            <span className="text-xs font-black text-amber-400 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30 shrink-0">
              +100 Token
            </span>
          </div>

          {/* Package Selector */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
              1. Paketni Tanlang:
            </label>
            <div className="grid grid-cols-2 gap-2.5 max-h-48 overflow-y-auto pr-1 no-scrollbar">
              {item.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`p-3 rounded-xl cursor-pointer border transition-all flex flex-col justify-between ${
                    selectedPackage?.id === pkg.id
                      ? 'bg-cyan-500/10 border-cyan-400 text-white shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-200 line-clamp-1">{pkg.name}</span>
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-800/60">
                    <span className="text-sm font-black text-cyan-400">
                      {pkg.price.toLocaleString('uz-UZ')} so'm
                    </span>
                    <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">
                      +100 T
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Player ID Input */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              2. Akkaunt ID yoki Telegram/Instagram Nikneyim:
            </label>
            <input
              type="text"
              required
              placeholder="Masalan: 512398471 yoki @username"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
              3. To'lov Tizimini Tanlang:
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['Click', 'Payme', 'Uzum Bank'].map((method) => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                    paymentMethod === method
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 border-cyan-400 text-white shadow-lg'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>{method}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">To'lanadigan summa</span>
              <span className="text-xl font-black text-cyan-400">
                {selectedPackage?.price.toLocaleString('uz-UZ')} so'm
              </span>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className={`btn-glow px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 ${
                isProcessing ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isProcessing ? (
                <span>To'lov bajarilmoqda...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Xarid Qilish & +100 Token Olish</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
