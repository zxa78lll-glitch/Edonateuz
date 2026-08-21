import React, { useState } from 'react';
import { 
  Smartphone, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  ChevronRight, 
  ShieldCheck, 
  Star,
  Send,
  Music,
  Tv,
  Bot,
  Video,
  Palette,
  GraduationCap,
  Play,
  Lock,
  Code2
} from 'lucide-react';

export default function AppsSection({ apps, searchQuery, onSelectApp }) {
  const [filterType, setFilterType] = useState('All');

  const categories = ['All', 'Galochka VIP', 'Telegram', 'AI Tools', 'Cinema & TV', 'Music', 'VPN'];

  const filteredApps = apps.filter((app) => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          app.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          app.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterType === 'All') return matchesSearch;
    if (filterType === 'Galochka VIP') return matchesSearch && app.isGalochka;
    if (filterType === 'Telegram') return matchesSearch && app.name.includes('Telegram');
    if (filterType === 'AI Tools') return matchesSearch && (app.name.includes('GPT') || app.name.includes('Midjourney') || app.name.includes('Claude') || app.name.includes('AI') || app.name.includes('Copilot'));
    if (filterType === 'Cinema & TV') return matchesSearch && (app.name.includes('Netflix') || app.name.includes('ITV') || app.name.includes('YouTube') || app.name.includes('Kinopoisk'));
    if (filterType === 'Music') return matchesSearch && (app.name.includes('Spotify') || app.name.includes('Apple Music'));
    if (filterType === 'VPN') return matchesSearch && app.type.includes('VPN');
    return matchesSearch;
  });

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Smartphone className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              21 ta Ilova & AI Premium Obunalar
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              21 ta ilova
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Instagram Galochka, Telegram Premium, ChatGPT, Netflix, Spotify va boshqa 21 ta premium servislarni rasmiy xarid qiling!
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                filterType === cat
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat === 'All' ? 'Barcha 21 ta Ilova' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Instagram Galochka Banner */}
      <div className="mb-8 relative rounded-3xl overflow-hidden glass-card p-6 sm:p-8 border border-cyan-500/40 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="badge-galochka">
              <CheckCircle2 className="w-3.5 h-3.5 fill-white text-blue-600" />
              <span>RASMIY INSTAGRAM GALOCHKA</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Instagram Akkauntingizga <span className="text-cyan-400">Ko'k Galochka</span> (Verified) Oling!
            </h3>

            <p className="text-xs sm:text-sm text-slate-300">
              Profilizga rasmiy tasdiqlangan maqom va Meta Verified xavfsizlik nishonini qo'shing. 100% kafolatlangan va har bir obuna uchun **+100 Token** bonus!
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onSelectApp(apps.find(a => a.isGalochka) || apps[0])}
                className="btn-glow px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Galochka Obunasini Tanlash
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-44 h-44 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 p-1 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full bg-slate-950 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center relative mb-2">
                  <span className="text-2xl font-black text-white">UZ</span>
                  <CheckCircle2 className="w-6 h-6 text-cyan-400 fill-cyan-400 absolute -bottom-1 -right-1 bg-slate-950 rounded-full" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-white">Shaxsiy Profil</span>
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                </div>
                <span className="text-[10px] text-cyan-300 font-semibold mt-1">META VERIFIED ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Apps */}
      {filteredApps.length === 0 ? (
        <div className="glass-card p-12 text-center rounded-3xl my-8">
          <Smartphone className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">Ilova topilmadi</h3>
          <p className="text-xs text-slate-400">Qidiruv bo'yicha boshqa so'z kiriting.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredApps.map((app) => (
            <div
              key={app.id}
              onClick={() => onSelectApp(app)}
              className={`glass-card group rounded-2xl p-4 cursor-pointer flex flex-col justify-between border ${
                app.isGalochka ? 'border-cyan-500/40 bg-slate-900/90' : 'border-slate-800'
              }`}
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-800 border border-slate-700/60 shrink-0">
                    <img src={app.image} alt={app.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  <div className="flex flex-col items-end">
                    {app.isGalochka ? (
                      <span className="badge-galochka text-[10px]">
                        <CheckCircle2 className="w-3 h-3 fill-white text-blue-600" />
                        Galochka
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 text-purple-300 border border-purple-500/20">
                        {app.badge || app.type}
                      </span>
                    )}

                    <div className="flex items-center gap-1 text-[11px] text-amber-400 font-bold mt-1">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{app.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Name & Desc */}
                <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors flex items-center gap-1.5 mb-1">
                  <span>{app.name}</span>
                  {app.isGalochka && <CheckCircle2 className="w-4 h-4 text-cyan-400 fill-cyan-400" />}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 mb-3">
                  {app.description}
                </p>
              </div>

              {/* Bottom package price & Bonus */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Boshlang'ich narx</span>
                  <span className="text-sm font-black text-cyan-400">
                    {app.packages[0]?.price.toLocaleString('uz-UZ')} so'm
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded-md border border-amber-500/20">
                    +100 Token
                  </span>

                  <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </section>
  );
}
