import React from 'react';
import { Gamepad2, Smartphone, ShoppingBag, Disc, Gift, Sparkles, Zap, ShieldCheck } from 'lucide-react';

export default function HeroBanner({ setActiveTab, tokens }) {
  return (
    <div className="relative overflow-hidden my-6 mx-4 sm:mx-6 lg:mx-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl">
      {/* Background Glowing Orbs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left text column */}
        <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>O'zbekistondagi Eng Tezkor Donat & Akkauntlar Servisi</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Sevimli O'yinlaringizga <br className="hidden sm:inline" />
            <span className="gradient-text">Arzon & Tez Donat Qiling!</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
            30 ta o'yin paketlari, 21 ta ilova hamda AI premium obunalari (Telegram Premium, Instagram Galochka, ChatGPT), 
            hamda kafolatlangan Instagram/PUBG/FF akkountlar savdosi!
          </p>

          {/* Cashback Banner Special Feature */}
          <div className="bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-amber-500/10 border border-amber-500/40 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/50 flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6 text-amber-400 animate-bounce" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                  Har Bir Donat Uchun 100 TOKEN!
                </h4>
                <p className="text-xs text-amber-200/80">
                  Xarid qiling va 100 token evaziga Yutuqli Barabanni aylantiring!
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('wheel')}
              className="btn-gold px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider shrink-0 flex items-center gap-2"
            >
              <Disc className="w-4 h-4" />
              Barabanni Aylantirish
            </button>
          </div>

          {/* Stats pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-slate-400 font-medium">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Xavfsiz To'lov</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>2-5 Daqiqada Yetkazish</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Avto Token Cashback</span>
            </div>
          </div>

        </div>

        {/* Right Feature Showcase Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
          
          <div 
            onClick={() => setActiveTab('games')}
            className="glass-card p-4 rounded-2xl cursor-pointer hover:border-cyan-500/50 group"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">30 ta O'yin</h3>
            <p className="text-xs text-slate-400">PUBG, Free Fire, Roblox, Standoff 2...</p>
          </div>

          <div 
            onClick={() => setActiveTab('apps')}
            className="glass-card p-4 rounded-2xl cursor-pointer hover:border-purple-500/50 group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">21 ta Ilova & AI</h3>
            <p className="text-xs text-slate-400">Galochka, Telegram, Spotify, AI...</p>
          </div>

          <div 
            onClick={() => setActiveTab('marketplace')}
            className="glass-card p-4 rounded-2xl cursor-pointer hover:border-amber-500/50 group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">Savdo Bo'limi</h3>
            <p className="text-xs text-slate-400">Insta, YT, FF & PUBG Akkountlar</p>
          </div>

          <div 
            onClick={() => setActiveTab('wheel')}
            className="glass-card p-4 rounded-2xl cursor-pointer hover:border-yellow-500/50 group bg-gradient-to-br from-amber-950/40 to-slate-900 border-amber-500/30"
          >
            <div className="w-10 h-10 rounded-xl bg-yellow-500/20 text-yellow-400 flex items-center justify-center mb-3 group-hover:rotate-45 transition-transform">
              <Disc className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-yellow-400 mb-1">Baraban Spin</h3>
            <p className="text-xs text-amber-200/80">100 Token evaziga aylantiring!</p>
          </div>

        </div>

      </div>
    </div>
  );
}
