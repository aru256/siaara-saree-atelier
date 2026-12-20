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
  const { currentView, isFading } = useStore();
  const [introOpen, setIntroOpen] = useState(true);
  const [introKey, setIntroKey] = useState(0);

  const handleIntroComplete = useCallback(() => setIntroOpen(false), []);
  const handleReplayIntro = useCallback(() => {
    setIntroKey((k) => k + 1);
    setIntroOpen(true);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F3EC] text-[#191613] flex flex-col font-sans">
      <GrandDoorIntro key={introKey} isOpen={introOpen} onComplete={handleIntroComplete} />

      <Navbar onReplayIntro={handleReplayIntro} />

      <main
        className={`flex-1 w-full transition-opacity duration-150 ease-out ${
          isFading ? 'opacity-0' : 'opacity-100'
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
