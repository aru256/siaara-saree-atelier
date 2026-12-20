import React, { useState, useCallback } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import GrandDoorIntro from './components/GrandDoorIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import CollectionsRunway from './components/CollectionsRunway';
import PropertyCatalog from './components/real-estate/PropertyCatalog';
import PropertyDetailPage from './components/real-estate/PropertyDetailPage';
import MyInquiriesPage from './components/real-estate/MyInquiriesPage';
import Craftsmanship from './components/Craftsmanship';
import Testimonials from './components/Testimonials';
import AboutUsPage from './components/AboutUsPage';
import ContactUsPage from './components/ContactUsPage';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import AuthModal from './components/AuthModal';
import Toast from './components/Toast';

function AppContent() {
  const { currentView, pageTransition } = useStore();
  const [introOpen, setIntroOpen] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setIntroOpen(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#090807] text-[#F6F1E7] flex flex-col font-sans selection:bg-[#D4AF6A] selection:text-[#090807] relative">

      {/* Showstopping 3D Grand Architectural Bronze Double-Door Opening */}
      <GrandDoorIntro isOpen={introOpen} onComplete={handleIntroComplete} />

      {/* Global Sovereign Dark Glass Navbar */}
      <Navbar onReplayIntro={handleReplayIntro} />

      {/* Dynamic View Router with Pure Smooth Fade Transition */}
      <main
        className={`flex-1 transition-opacity duration-200 ease-out relative z-10 ${
          pageTransition === 'exiting'
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100 pointer-events-auto'
        }`}
      >
        {currentView === 'properties' && <PropertyCatalog />}
        {currentView === 'property' && <PropertyDetailPage />}
        {currentView === 'inquiries' && <MyInquiriesPage />}
        {currentView === 'about' && <AboutUsPage />}
        {currentView === 'contact' && <ContactUsPage />}

        {currentView === 'home' && (
          <>
            <Hero />
            <CollectionsRunway />
            <PropertyCatalog />
            <BrandStory />
            <Craftsmanship />
            <Testimonials />
          </>
        )}
      </main>

      {/* Global Architectural Photo Footer */}
      <Footer onReplayIntro={handleReplayIntro} />

      {/* Interactive Drawers & Modals */}
      <CartDrawer />
      <WishlistDrawer />
      <AuthModal />
      <Toast />

    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
