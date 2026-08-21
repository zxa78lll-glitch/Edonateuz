import React, { useState } from 'react';
import { 
  ShoppingBag, 
  CheckCircle2, 
  ShieldCheck, 
  User, 
  PlusCircle, 
  Zap, 
  ChevronRight, 
  Search,
  Filter,
  Check
} from 'lucide-react';

export default function MarketplaceSection({ 
  marketplaceAccounts, 
  searchQuery, 
  onSelectAccount, 
  openPostModal 
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Instagram', 'YouTube', 'PUBG Mobile', 'Free Fire', 'Standoff 2', 'Clash of Clans'];

  const filteredAccounts = marketplaceAccounts.filter((acc) => {
    const matchesSearch = acc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          acc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          acc.stats.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedCategory === 'All') return matchesSearch;
    return matchesSearch && acc.type.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShoppingBag className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Savdo Bo'limi — Akkountlar Bozori
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Kafolatlangan
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Instagram, YouTube, Free Fire va PUBG akkountlarini xavfsiz sotib oling yoki o'z e'loningizni joylashtiring!
          </p>
        </div>

        {/* Post Ad CTA & Filter Pills */}
        <div className="flex items-center gap-3">
          <button
            onClick={openPostModal}
            className="btn-gold px-4 py-2 rounded-xl text-xs font-bold shrink-0 flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>O'z Akkauntingizni Sotish</span>
          </button>
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/30'
                : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat === 'All' ? 'Barcha Akkountlar' : cat}
          </button>
        ))}
      </div>

      {/* Grid of Accounts */}
      {filteredAccounts.length === 0 ? (
        <div className="glass-card p-12 text-center rounded-3xl my-8">
          <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">Akkount topilmadi</h3>
          <p className="text-xs text-slate-400">Filtr bo'yicha boshqa bo'limni tanlang yoki birinchi bo'lib e'lon joylang!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAccounts.map((account) => (
            <div
              key={account.id}
              onClick={() => onSelectAccount(account)}
              className="glass-card group rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between border border-slate-800 hover:border-amber-500/40"
            >
              {/* Image banner */}
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                <img
                  src={account.image}
                  alt={account.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-900/90 backdrop-blur-md text-amber-400 border border-amber-500/30">
                    {account.type}
                  </span>
                  {account.hasGalochka && (
                    <span className="badge-galochka text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 fill-white text-blue-600" />
                      Galochkali
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-300 bg-slate-900/80 backdrop-blur-md p-2 rounded-xl border border-slate-800">
                  <span className="font-semibold text-amber-300 truncate">{account.stats}</span>
                  <div className="flex items-center gap-1 text-emerald-400 font-bold shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Kafolat</span>
                  </div>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 mb-2">
                    {account.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2">
                    {account.description}
                  </p>
                </div>

                {/* Seller info */}
                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Sotuvchi: <strong className="text-slate-200">{account.seller}</strong></span>
                    {account.verifiedSeller && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                    )}
                  </div>
                  <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    +100 Token
                  </span>
                </div>

                {/* Price & Action */}
                <div className="pt-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Sotuv narxi</span>
                    <span className="text-lg font-black text-amber-400">
                      {account.price.toLocaleString('uz-UZ')} so'm
                    </span>
                  </div>

                  <button className="btn-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1">
                    <span>Sotib olish</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

    </section>
  );
}
