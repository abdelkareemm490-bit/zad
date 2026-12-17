/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AcademyProvider } from './context/AcademyContext';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ExplanationsSection } from './components/ExplanationsSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderBuilderSection } from './components/OrderBuilderSection';
import { PortfolioVaultSection } from './components/PortfolioVaultSection';
import { ServicesSection } from './components/ServicesSection';
import { VideoCinemaSection } from './components/VideoCinemaSection';
import { WhatsAppPickerModal } from './components/WhatsAppPickerModal';
import type { AcademicStage } from './types/academy';

function AcademyPlatform() {
  const [selectedStage, setSelectedStage] = useState<AcademicStage | 'all'>('all');
  const [adminOpen, setAdminOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.location.pathname === '/admin' || window.location.hash === '#admin';
  });

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleCloseAdmin = () => {
    setAdminOpen(false);
    if (window.location.pathname === '/admin') {
      window.history.replaceState({}, '', '/');
    } else if (window.location.hash === '#admin') {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0D1321]">
      <Navbar />
      <main className="flex-1">
        <HeroSection onSelectStageFilter={(stage) => setSelectedStage(stage)} />
        <ServicesSection />
        <ExplanationsSection
          selectedStage={selectedStage}
          onChangeStage={setSelectedStage}
        />
        <BeforeAfterSection />
        <PortfolioVaultSection />
        <VideoCinemaSection />
        <OrderBuilderSection />
      </main>
      <Footer onOpenAdmin={() => setAdminOpen(true)} />
      <FloatingWhatsApp />
      <WhatsAppPickerModal />
      <AdminDashboardModal open={adminOpen} onClose={handleCloseAdmin} />
    </div>
  );
}

export default function App() {
  return (
    <AcademyProvider>
      <AcademyPlatform />
    </AcademyProvider>
  );
}
