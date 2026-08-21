import React from 'react';
import { 
  Gamepad2, 
  Smartphone, 
  ShoppingBag, 
  Disc, 
  Coins, 
  Search, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  PlusCircle
} from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  tokens, 
  searchQuery, 
  setSearchQuery,
  openPostModal
}) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('games')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Gamepad2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-white">
                  EDonate<span className="text-cyan-400">.uz</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  OFFICIAL
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                O'yinlar, Ilovalar & Akkountlar Savdosi
              </p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80">
            <button
              onClick={() => setActiveTab('games')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'games'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>30 O'yinlar</span>
            </button>

            <button
              onClick={() => setActiveTab('apps')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'apps'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>21 Ilova & AI</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
              </span>
            </button>

            <button
              onClick={() => setActiveTab('marketplace')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'marketplace'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Savdo Bo'limi</span>
            </button>

            <button
              onClick={() => setActiveTab('wheel')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'wheel'
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-950 font-bold shadow-lg shadow-yellow-500/30 animate-pulse'
                  : 'text-amber-400 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
            >
              <Disc className="w-4 h-4 animate-spin-slow" />
              <span>Baraban (100 Token)</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'admin'
                  ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                  : 'text-red-400 hover:bg-red-500/10'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </button>
          </nav>

          {/* Right Actions & Token Balance */}
          <div className="flex items-center gap-3">
            
            {/* Search input */}
            <div className="relative hidden md:block w-44 lg:w-56">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Qidiruv (PUBG, Telegram...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* Token Counter */}
            <div 
              onClick={() => setActiveTab('wheel')}
              className="flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-500/40 px-3.5 py-1.5 rounded-xl cursor-pointer hover:border-amber-400 transition-all group"
              title="100 Token evaziga Baraban aylantiring!"
            >
              <Coins className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
              <div className="flex flex-col">
                <span className="text-[10px] text-amber-300/80 font-bold uppercase tracking-wider leading-none">
                  Balans
                </span>
                <span className="text-sm font-black text-amber-400 leading-tight">
                  {tokens} <span className="text-[11px] font-normal text-amber-200">Token</span>
                </span>
              </div>
            </div>

            {/* Post Account Button (Marketplace) */}
            <button
              onClick={openPostModal}
              className="hidden sm:flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:text-white"
            >
              <PlusCircle className="w-4 h-4 text-cyan-400" />
              <span>E'lon berish</span>
            </button>
          </div>

        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex lg:hidden overflow-x-auto gap-2 py-2 border-t border-slate-800/60 no-scrollbar">
          <button
            onClick={() => setActiveTab('games')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
              activeTab === 'games' ? 'bg-cyan-500 text-white' : 'bg-slate-900 text-slate-300'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            30 O'yinlar
          </button>
          <button
            onClick={() => setActiveTab('apps')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
              activeTab === 'apps' ? 'bg-purple-500 text-white' : 'bg-slate-900 text-slate-300'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            21 Ilova & AI
          </button>
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
              activeTab === 'marketplace' ? 'bg-amber-500 text-white' : 'bg-slate-900 text-slate-300'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Savdo Bo'limi
          </button>
          <button
            onClick={() => setActiveTab('wheel')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
              activeTab === 'wheel' ? 'bg-yellow-400 text-slate-950' : 'bg-amber-950/60 text-amber-400 border border-amber-500/30'
            }`}
          >
            <Disc className="w-3.5 h-3.5" />
            Baraban (100 Token)
          </button>
        </div>

      </div>
    </header>
  );
}
