import React from 'react';
import { Gamepad2, ShieldCheck, Send, Heart } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="glass-panel border-t border-slate-800 mt-16 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-white">
              EDonate<span className="text-cyan-400">.uz</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            O'zbekistondagi eng yirik o'yinlar va ilovalar uchun donat hamda akkountlar savdosi platformasi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Bo'limlar</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button onClick={() => setActiveTab('games')} className="hover:text-cyan-400 transition-colors">
                30 ta O'yinlar Donati
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('apps')} className="hover:text-purple-400 transition-colors">
                21 ta Ilovalar & AI Premium
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('marketplace')} className="hover:text-amber-400 transition-colors">
                Savdo Bo'limi (Akkountlar)
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('wheel')} className="hover:text-yellow-400 transition-colors">
                Omadli Baraban (100 Token)
              </button>
            </li>
          </ul>
        </div>

        {/* Popular games & apps list */}
        <div>
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Mashhur Xizmatlar</h4>
          <ul className="space-y-1.5 text-xs text-slate-400">
            <li>PUBG Mobile UC & Royale Pass</li>
            <li>Free Fire Olmosh & Pass</li>
            <li>Instagram Meta Verified Galochka</li>
            <li>Telegram Premium Sovg'a</li>
            <li>ChatGPT Plus & Midjourney</li>
          </ul>
        </div>

        {/* Support & Contact */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Qo'llab-quvvatlash</h4>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>24/7 Avtomatik yetkazib berish</span>
          </div>
          <a
            href="https://t.me"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold hover:bg-cyan-500 hover:text-white transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Telegram Qo'llab-quvvatlash</span>
          </a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-800/80 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <span>© {new Date().getFullYear()} EDonate.uz — Barcha huquqlar himoyalangan.</span>
        <span className="flex items-center gap-1">
          O'zbekistonda <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> bilan yaratildi
        </span>
      </div>
    </footer>
  );
}
