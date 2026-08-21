import React, { useState } from 'react';
import { 
  ShieldCheck, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Coins, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  Trash2, 
  Edit3, 
  Settings, 
  Search,
  Lock,
  Eye,
  RefreshCw
} from 'lucide-react';

export default function AdminPanel({ 
  games, 
  apps, 
  marketplaceAccounts, 
  setMarketplaceAccounts, 
  showToast 
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [adminTab, setAdminTab] = useState('orders'); // 'orders' | 'accounts' | 'games' | 'stats'

  // Mock Admin Orders List
  const [orders, setOrders] = useState([
    { id: 'ORD-1092', user: '@sardor_99', item: 'PUBG Mobile — 660 UC', price: 130000, payment: 'Click', status: 'Bajarildi', time: '10 daqiqa oldin', playerId: '512948711' },
    { id: 'ORD-1093', user: '@bekzod_ff', item: 'Free Fire — 520 Olmosh', price: 68000, payment: 'Payme', status: 'Kutilmoqda', time: '15 daqiqa oldin', playerId: '9920194' },
    { id: 'ORD-1094', user: '@jasur_insta', item: 'Instagram Galochka Meta Verified', price: 180000, payment: 'Uzum Bank', status: 'Kutilmoqda', time: '22 daqiqa oldin', playerId: '@jasur_official' },
    { id: 'ORD-1095', user: '@nodir_tg', item: 'Telegram Premium 1 Yillik', price: 340000, payment: 'Click', status: 'Bajarildi', time: '1 soat oldin', playerId: '@nodirbek_tg' }
  ]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'admin' || passwordInput === '1234') {
      setIsAuthenticated(true);
      showToast("Admin panelga muvaffaqiyatli kirdingiz! 🔓");
    } else {
      alert("Parol noto'g'ri! (Sinov uchun parol: admin)");
    }
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    showToast(`Buyurtma statusi "${newStatus}" ga o'zgartirildi!`);
  };

  const handleDeleteAccount = (accId) => {
    if (window.confirm("Ushbu e'lonni Savdo Bo'limidan o'chirmoqchimisiz?")) {
      setMarketplaceAccounts(prev => prev.filter(a => a.id !== accId));
      showToast("E'lon o'chirib tashlandi!");
    }
  };

  // Login Screen if not authenticated
  if (!isAuthenticated) {
    return (
      <section className="px-4 py-12 max-w-md mx-auto">
        <div className="glass-card p-8 rounded-3xl border border-cyan-500/40 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto border border-cyan-500/40">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <h2 className="text-2xl font-black text-white">EDonate.uz Admin Panel</h2>
            <p className="text-xs text-slate-400 mt-1">
              Boshqaruv paneliga kirish uchun parolni kiriting (Sinov paroli: <strong className="text-cyan-400">admin</strong>)
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Admin Paroli..."
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 text-center tracking-widest font-mono"
            />

            <button
              type="submit"
              className="w-full btn-glow py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Kirish</span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  // Calculate Statistics
  const totalRevenue = orders.reduce((sum, o) => sum + o.price, 0);
  const pendingOrders = orders.filter(o => o.status === 'Kutilmoqda').length;

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">Admin Dashboard</h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                ACTIVE
              </span>
            </div>
            <p className="text-xs text-slate-400">Buyurtmalar, Donatlar va Akkountlar savdosini boshqarish</p>
          </div>
        </div>

        <button
          onClick={() => setIsAuthenticated(false)}
          className="bg-slate-900 border border-slate-700 text-slate-300 hover:text-white px-4 py-2 rounded-xl text-xs font-bold"
        >
          Tizimdan Chiqish
        </button>
      </div>

      {/* Overview Analytics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-card p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Jami Tushum</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <span className="text-xl font-black text-white">{totalRevenue.toLocaleString('uz-UZ')} so'm</span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Kutilayotgan Buyurtmalar</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <RefreshCw className="w-4 h-4" />
            </div>
          </div>
          <span className="text-xl font-black text-amber-400">{pendingOrders} ta buyurtma</span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Faol Akkountlar</span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <span className="text-xl font-black text-white">{marketplaceAccounts.length} ta e'lon</span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400 font-medium">Tarqatilgan Tokenlar</span>
            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 text-yellow-400 flex items-center justify-center">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <span className="text-xl font-black text-yellow-400">14,200 Token</span>
        </div>

      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setAdminTab('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            adminTab === 'orders' ? 'bg-cyan-500 text-white shadow-lg' : 'bg-slate-900 text-slate-400'
          }`}
        >
          Buyurtmalar Ro'yxati ({orders.length})
        </button>

        <button
          onClick={() => setAdminTab('accounts')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            adminTab === 'accounts' ? 'bg-amber-500 text-slate-950 font-black shadow-lg' : 'bg-slate-900 text-slate-400'
          }`}
        >
          Savdo Bo'limi E'lonlari ({marketplaceAccounts.length})
        </button>

        <button
          onClick={() => setAdminTab('games')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            adminTab === 'games' ? 'bg-purple-500 text-white shadow-lg' : 'bg-slate-900 text-slate-400'
          }`}
        >
          30 O'yin & 21 Ilova Katalogi
        </button>
      </div>

      {/* Tab Content 1: Orders Table */}
      {adminTab === 'orders' && (
        <div className="glass-card rounded-3xl overflow-hidden border border-slate-800">
          <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Kelib tushgan donat va obuna buyurtmalari:</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 text-slate-400 font-bold uppercase text-[10px] border-b border-slate-800">
                <tr>
                  <th className="p-3.5">ID</th>
                  <th className="p-3.5">Foydalanuvchi</th>
                  <th className="p-3.5">Mahsulot / Paket</th>
                  <th className="p-3.5">ID / Nikneyim</th>
                  <th className="p-3.5">Summa</th>
                  <th className="p-3.5">To'lov Usuli</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-900/40">
                    <td className="p-3.5 font-mono font-bold text-cyan-400">{o.id}</td>
                    <td className="p-3.5 font-semibold text-white">{o.user}</td>
                    <td className="p-3.5 font-bold text-slate-200">{o.item}</td>
                    <td className="p-3.5 font-mono text-amber-300">{o.playerId}</td>
                    <td className="p-3.5 font-bold text-emerald-400">{o.price.toLocaleString('uz-UZ')} so'm</td>
                    <td className="p-3.5 font-semibold text-slate-400">{o.payment}</td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        o.status === 'Bajarildi' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-1">
                      {o.status === 'Kutilmoqda' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(o.id, 'Bajarildi')}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-[10px] font-bold"
                        >
                          Tasdiqlash
                        </button>
                      )}
                      <button
                        onClick={() => handleUpdateOrderStatus(o.id, 'Bekor qilindi')}
                        className="bg-red-950 text-red-400 border border-red-800 hover:bg-red-900 px-2 py-1 rounded text-[10px] font-bold"
                      >
                        Rad etish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Content 2: Marketplace Accounts Moderation */}
      {adminTab === 'accounts' && (
        <div className="glass-card rounded-3xl overflow-hidden border border-slate-800 p-4 space-y-4">
          <h3 className="text-sm font-bold text-white">Savdo Bo'limi E'lonlarini Moderatsiya Qilish:</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {marketplaceAccounts.map((acc) => (
              <div key={acc.id} className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={acc.image} alt={acc.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div>
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {acc.type}
                    </span>
                    <h4 className="text-xs font-bold text-white line-clamp-1 mt-1">{acc.title}</h4>
                    <span className="text-xs font-black text-amber-400">{acc.price.toLocaleString('uz-UZ')} so'm</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteAccount(acc.id)}
                  className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white p-2.5 rounded-xl border border-red-500/30 transition-colors shrink-0"
                  title="E'lonni o'chirish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 3: Games Catalog Overview */}
      {adminTab === 'games' && (
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white">Platforma Katalogi Statusi:</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">30 ta O'yinlar:</span>
              <strong className="text-cyan-400 text-sm">{games.length} ta faol o'yin</strong>
            </div>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">21 ta Ilovalar:</span>
              <strong className="text-purple-400 text-sm">{apps.length} ta premium obuna</strong>
            </div>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-400 block">Galochka Obunasi:</span>
              <strong className="text-blue-400 text-sm">Meta Verified Active</strong>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
