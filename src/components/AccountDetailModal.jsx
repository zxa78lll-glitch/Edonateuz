import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, User, CreditCard, Zap, ShoppingBag } from 'lucide-react';

export default function AccountDetailModal({ account, onClose, onSuccess }) {
  const [buyerContact, setBuyerContact] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Click');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!account) return null;

  const handleBuy = (e) => {
    e.preventDefault();
    if (!buyerContact.trim()) {
      alert("Iltimos, Telegram yoki Telefon raqamingizni kiriting!");
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(account);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card max-w-xl w-full rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative">
        
        {/* Banner image & close */}
        <div className="relative aspect-[16/8] overflow-hidden bg-slate-950">
          <img src={account.image} alt={account.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/70 text-slate-300 hover:text-white flex items-center justify-center border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <span className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-500 text-slate-950">
              {account.type}
            </span>
            {account.hasGalochka && (
              <span className="badge-galochka text-xs">
                <CheckCircle2 className="w-3.5 h-3.5 fill-white text-blue-600" />
                Galochkali Akkaunt
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <form onSubmit={handleBuy} className="p-6 space-y-4">
          
          <div>
            <h2 className="text-xl font-bold text-white mb-1">{account.title}</h2>
            <p className="text-xs text-slate-300 leading-relaxed">{account.description}</p>
          </div>

          {/* Stats & Guaranty */}
          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-300 font-semibold">
              <User className="w-4 h-4 text-cyan-400" />
              <span>Sotuvchi: <strong>{account.seller}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>EDonate Kafolati</span>
            </div>
          </div>

          {/* Bonus pill */}
          <div className="bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl flex items-center justify-between text-xs">
            <span className="text-amber-300 font-semibold flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              Xarid uchun +100 Token balansga tushadi!
            </span>
            <span className="font-bold text-amber-400">+100 T</span>
          </div>

          {/* Buyer contact */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
              Telegram Login yoki Telefon raqamingiz:
            </label>
            <input
              type="text"
              required
              placeholder="Masalan: @my_telegram yoki +998 90 123 45 67"
              value={buyerContact}
              onChange={(e) => setBuyerContact(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
              To'lov Usuli:
            </label>
            <div className="grid grid-cols-3 gap-3">
              {['Click', 'Payme', 'Uzum Bank'].map((method) => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                    paymentMethod === method
                      ? 'bg-amber-500 border-amber-400 text-slate-950 font-black'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>{method}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 block font-medium">Sotib olish narxi</span>
              <span className="text-xl font-black text-amber-400">
                {account.price.toLocaleString('uz-UZ')} so'm
              </span>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="btn-gold px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2"
            >
              {isProcessing ? 'Bajarilmoqda...' : 'Sotib Olish & +100 Token'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
