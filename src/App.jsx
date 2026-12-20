import React, { useState, useCallback } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import GrandDoorIntro from './components/GrandDoorIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CollectionsRunway from './components/CollectionsRunway';
import PropertyCatalog from './components/real-estate/PropertyCatalog';
import BrandStory from './components/BrandStory';
import Craftsmanship from './components/Craftsmanship';
import Testimonials from './components/Testimonials';
import PropertyDetailPage from './components/real-estate/PropertyDetailPage';
import AboutUsPage from './components/AboutUsPage';
import ContactUsPage from './components/ContactUsPage';
import Footer from './components/Footer';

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
    <div className="min-h-screen bg-[#080706] text-[#F5EFE4] flex flex-col font-sans selection:bg-[#D4AF6A] selection:text-[#080706] relative">
      {/* 5-Stage 3D Grand Bronze Architectural Double-Door Opening */}
      <GrandDoorIntro isOpen={introOpen} onComplete={handleIntroComplete} />

      {/* Single Calm Translucent Navigation Bar */}
      <Navbar onReplayIntro={handleReplayIntro} />

      {/* Pure Editorial Showcase Router */}
      <main
        className={`flex-1 transition-opacity duration-200 ease-out relative z-10 ${
          pageTransition === 'exiting'
            ? 'opacity-0 pointer-events-none'
            : 'opacity-100 pointer-events-auto'
        }`}
      >
        {currentView === 'property' && <PropertyDetailPage />}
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

      {/* Quiet Editorial Footer */}
      <Footer onReplayIntro={handleReplayIntro} />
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
