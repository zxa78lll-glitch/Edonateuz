import React, { useState } from 'react';
import { Gamepad2, Star, Zap, ChevronRight, Search, Sparkles } from 'lucide-react';

export default function GamesSection({ games, searchQuery, onSelectGame }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Popular', 'Shooter', 'Battle Royale', 'Strategy', 'MOBA', 'RPG', 'FPS'];

  const filteredGames = games.filter(game => {
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedCategory === 'All') return matchesSearch;
    if (selectedCategory === 'Popular') return matchesSearch && game.popular;
    return matchesSearch && game.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Gamepad2 className="w-6 h-6 text-cyan-400" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              30 ta O'yinlar Katalogi
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              30 ta o'yin
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Istalgan o'yinni tanlang, tezkor donat qiling va har bir xarid uchun +100 Token oling!
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat === 'All' ? 'Barcha 30 ta O\'yin' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Games Grid */}
      {filteredGames.length === 0 ? (
        <div className="glass-card p-12 text-center rounded-3xl my-8">
          <Gamepad2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">O'yin topilmadi</h3>
          <p className="text-xs text-slate-400">Qidiruv yoki kategoriya bo'yicha boshqa so'z kiriting.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              onClick={() => onSelectGame(game)}
              className="glass-card group rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              {/* Image & Badge Header */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Popular Badge */}
                {game.popular && (
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-amber-500 text-slate-950 shadow-md">
                    TOP
                  </span>
                )}

                {/* Rating */}
                <div className="absolute top-2 right-2 flex items-center gap-1 bg-slate-900/80 backdrop-blur-md border border-slate-700/60 px-2 py-0.5 rounded-md text-[11px] font-bold text-amber-400">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{game.rating}</span>
                </div>

                {/* Official Game Logo Badge */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none">
                  <div className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider text-white shadow-xl bg-gradient-to-r ${game.logoColor || 'from-cyan-500 to-blue-600'} border border-white/30 backdrop-blur-md drop-shadow-lg`}>
                    {game.logoText || game.name}
                  </div>
                  <span className="text-[9px] font-bold text-slate-300 bg-slate-950/80 backdrop-blur-sm px-1.5 py-0.5 rounded border border-slate-700">
                    {game.category}
                  </span>
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                    {game.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {game.packages.length} ta donat paketi
                  </p>
                </div>

                {/* Token bonus tag & CTA */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                    <Zap className="w-3 h-3 fill-amber-400" />
                    <span>+100 Token</span>
                  </div>

                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-white transition-colors">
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
