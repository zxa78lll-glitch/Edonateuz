import React, { useState } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import GamesSection from './components/GamesSection';
import AppsSection from './components/AppsSection';
import MarketplaceSection from './components/MarketplaceSection';
import WheelOfFortune from './components/WheelOfFortune';
import AdminPanel from './components/AdminPanel';
import DonateModal from './components/DonateModal';
import AccountDetailModal from './components/AccountDetailModal';
import PostAccountModal from './components/PostAccountModal';
import Toast from './components/Toast';
import Footer from './components/Footer';

import { 
  GAMES, 
  APPS_AND_AI, 
  INITIAL_MARKETPLACE_ACCOUNTS, 
  INITIAL_TOKENS 
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('games'); // 'games' | 'apps' | 'marketplace' | 'wheel'
  const [tokens, setTokens] = useState(INITIAL_TOKENS);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [donateItem, setDonateItem] = useState(null);
  const [accountItem, setAccountItem] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);

  // Dynamic Marketplace list
  const [marketplaceAccounts, setMarketplaceAccounts] = useState(INITIAL_MARKETPLACE_ACCOUNTS);

  // Toast notification
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  // On successful donation/purchase for games/apps:
  const handleDonateSuccess = (packageInfo, item) => {
    // Award +100 Tokens for every donation/purchase as requested!
    setTokens(prev => prev + 100);
    showToast(`Xaridingiz muvaffaqiyatli amalga oshirildi! Balansingizga +100 Token qo'shildi! 💎`);
  };

  // On successful account purchase:
  const handleAccountBuySuccess = (account) => {
    setTokens(prev => prev + 100);
    showToast(`"${account.title}" akkounti bo'yicha buyurtma qabul qilindi! Balansingizga +100 Token qo'shildi! 🚀`);
  };

  // On new account ad post:
  const handlePostAccountSubmit = (newAccount) => {
    setMarketplaceAccounts(prev => [newAccount, ...prev]);
    showToast(`E'loningiz Savdo Bo'limiga muvaffaqiyatli joylashtirildi! 🎉`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0c14] text-slate-100 selection:bg-cyan-500 selection:text-white">
      
      {/* Header Navbar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tokens={tokens}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        openPostModal={() => setShowPostModal(true)}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto">
        
        {/* Top Hero Banner */}
        <HeroBanner setActiveTab={setActiveTab} tokens={tokens} />

        {/* Tab 1: 30 Games */}
        {activeTab === 'games' && (
          <GamesSection
            games={GAMES}
            searchQuery={searchQuery}
            onSelectGame={(game) => setDonateItem(game)}
          />
        )}

        {/* Tab 2: 21 Apps & AI Premiums */}
        {activeTab === 'apps' && (
          <AppsSection
            apps={APPS_AND_AI}
            searchQuery={searchQuery}
            onSelectApp={(app) => setDonateItem(app)}
          />
        )}

        {/* Tab 3: Marketplace Savdo Bo'limi */}
        {activeTab === 'marketplace' && (
          <MarketplaceSection
            marketplaceAccounts={marketplaceAccounts}
            searchQuery={searchQuery}
            onSelectAccount={(acc) => setAccountItem(acc)}
            openPostModal={() => setShowPostModal(true)}
          />
        )}

        {/* Tab 4: Baraban (Wheel of Fortune) */}
        {activeTab === 'wheel' && (
          <WheelOfFortune
            tokens={tokens}
            setTokens={setTokens}
            addWinNotification={(msg) => showToast(msg)}
          />
        )}

        {/* Tab 5: Admin Panel */}
        {activeTab === 'admin' && (
          <AdminPanel
            games={GAMES}
            apps={APPS_AND_AI}
            marketplaceAccounts={marketplaceAccounts}
            setMarketplaceAccounts={setMarketplaceAccounts}
            showToast={showToast}
          />
        )}

      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Modals */}
      {donateItem && (
        <DonateModal
          item={donateItem}
          onClose={() => setDonateItem(null)}
          onSuccess={handleDonateSuccess}
        />
      )}

      {accountItem && (
        <AccountDetailModal
          account={accountItem}
          onClose={() => setAccountItem(null)}
          onSuccess={handleAccountBuySuccess}
        />
      )}

      {showPostModal && (
        <PostAccountModal
          onClose={() => setShowPostModal(false)}
          onSubmitAccount={handlePostAccountSubmit}
        />
      )}

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

    </div>
  );
}
