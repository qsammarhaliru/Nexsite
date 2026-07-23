import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import { HeaderPriceTicker } from './components/common/Header';
import { Navbar } from './components/common/Navbar';
import { LandingPage } from './components/landing/LandingPage';
import { MainDashboard } from './components/dashboard/MainDashboard';
import { MarketPulseModule } from './components/modules/MarketPulseModule';
import { MaterialCatalogueModule } from './components/modules/MaterialCatalogueModule';
import { SupplierMarketplaceModule } from './components/modules/SupplierMarketplaceModule';
import { SupplierDirectoryModule } from './components/modules/SupplierDirectoryModule';
import { RFQModule } from './components/modules/RFQModule';
import { MessagingModule } from './components/modules/MessagingModule';
import { NotificationsModule } from './components/modules/NotificationsModule';
import { ProfileModule } from './components/modules/ProfileModule';
import { AdminPanel } from './components/admin/AdminPanel';
import { FutureModules } from './components/future/FutureModules';
import { AuthModal } from './components/auth/AuthModal';

const AppContent: React.FC = () => {
  const { activeModule } = useApp();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-blue-500 selection:text-white bento-grid-bg">
      {/* Top Live Price Ticker */}
      <HeaderPriceTicker />

      {/* Main Navbar */}
      <Navbar onOpenAuthModal={() => setIsAuthModalOpen(true)} />

      {/* Dynamic Module Body */}
      <main className="flex-1">
        {activeModule === 'landing' && (
          <LandingPage onOpenAuthModal={() => setIsAuthModalOpen(true)} />
        )}
        {activeModule === 'dashboard' && <MainDashboard />}
        {activeModule === 'market-pulse' && <MarketPulseModule />}
        {activeModule === 'materials' && <MaterialCatalogueModule />}
        {activeModule === 'suppliers' && <SupplierMarketplaceModule />}
        {activeModule === 'directory' && <SupplierDirectoryModule />}
        {activeModule === 'rfqs' && <RFQModule />}
        {activeModule === 'messages' && <MessagingModule />}
        {activeModule === 'notifications' && <NotificationsModule />}
        {activeModule === 'profile' && <ProfileModule />}
        {activeModule === 'admin' && <AdminPanel />}
        {activeModule === 'future-ai' && <FutureModules />}
      </main>

      {/* Global Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
