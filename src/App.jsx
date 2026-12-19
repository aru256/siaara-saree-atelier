import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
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

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#58111A] flex flex-col font-sans selection:bg-[#C59B51] selection:text-[#2B070D]">

      {/* Global Luxury Real Estate Navbar */}
      <Navbar />

      {/* Dynamic View Router with Pure Silk Fade Transition */}
      <main
        className={`flex-1 transition-opacity duration-200 ease-out ${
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

      {/* Global Footer */}
      <Footer />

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
