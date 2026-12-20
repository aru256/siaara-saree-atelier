import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';
import { SAMPLE_PROPERTIES } from '../data/properties';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  // Navigation & Page View ('home' | 'property' | 'about' | 'contact')
  const [currentView, setCurrentView] = useState('home');
  const [activePropertyId, setActivePropertyId] = useState(null);
  const [pageTransition, setPageTransition] = useState('entered'); // 'entered' | 'exiting'

  // Preserved Scroll Position for seamless return from residence monograph
  const savedScrollY = useRef(0);

  // Curated Residences & Gentle Filtering
  const [properties] = useState(SAMPLE_PROPERTIES);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');

  // Calm Showcase Filter Computation
  const filteredProperties = useMemo(() => {
    const list = properties.filter((prop) => {
      if (selectedPropertyType !== 'all' && prop.propertyType !== selectedPropertyType) {
        return false;
      }
      if (selectedCity !== 'all') {
        const target = selectedCity.toLowerCase();
        const cityMatch = prop.location.city.toLowerCase() === target;
        const regionMatch = prop.location.region && prop.location.region.toLowerCase().includes(target);
        if (!cityMatch && !regionMatch) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const scoreA = (a.isExclusive ? 1000 : 0) + (a.isFeatured ? 500 : 0) + (a.inquiryCount || 0);
      const scoreB = (b.isExclusive ? 1000 : 0) + (b.isFeatured ? 500 : 0) + (b.inquiryCount || 0);
      return scoreB - scoreA;
    });
  }, [properties, selectedPropertyType, selectedCity]);

  // URL Hash Sync
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#property-')) {
        const propId = hash.replace('#property-', '');
        if (currentView === 'home') {
          savedScrollY.current = window.scrollY || window.pageYOffset || 0;
        }
        setActivePropertyId(propId);
        setCurrentView('property');
        window.scrollTo(0, 0);
      } else if (hash === '#about') {
        setCurrentView('about');
        window.scrollTo(0, 0);
      } else if (hash === '#contact') {
        setCurrentView('contact');
        window.scrollTo(0, 0);
      } else if (!hash || hash === '#home') {
        if (currentView !== 'home') {
          setCurrentView('home');
          setActivePropertyId(null);
          window.scrollTo(0, savedScrollY.current || 0);
        }
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [currentView]);

  // Smooth Fade Navigation
  const navigatePage = (targetView) => {
    if (targetView === currentView) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentView === 'home') {
      savedScrollY.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    }

    setPageTransition('exiting');

    setTimeout(() => {
      setCurrentView(targetView);
      if (targetView !== 'property') {
        setActivePropertyId(null);
      }

      if (targetView === 'home') {
        try {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch {
          window.location.hash = '';
        }
        window.scrollTo(0, savedScrollY.current || 0);
      } else {
        const hashTarget = `#${targetView}`;
        try {
          history.replaceState(null, '', hashTarget);
        } catch {
          window.location.hash = hashTarget;
        }
        window.scrollTo(0, 0);
      }

      requestAnimationFrame(() => {
        setPageTransition('entered');
      });
    }, 200);
  };

  const openPropertyPage = (propertyId) => {
    if (currentView === 'home') {
      savedScrollY.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    }

    setPageTransition('exiting');

    setTimeout(() => {
      setActivePropertyId(propertyId);
      setCurrentView('property');
      try {
        history.replaceState(null, '', `#property-${propertyId}`);
      } catch {
        window.location.hash = `#property-${propertyId}`;
      }
      window.scrollTo(0, 0);

      requestAnimationFrame(() => {
        setPageTransition('entered');
      });
    }, 200);
  };

  const goBackToCatalog = () => {
    navigatePage('home');
  };

  // Clean Indian Rupee Formatter (Guide Valuations Only)
  const formatPrice = (inrAmount, options = {}) => {
    const { compact = true } = options;
    if (!inrAmount || isNaN(inrAmount)) return '₹—';

    if (!compact) {
      return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
    }

    if (inrAmount >= 10000000) {
      const cr = inrAmount / 10000000;
      const formatted = cr % 1 === 0 ? cr.toFixed(0) : parseFloat(cr.toFixed(2)).toString();
      return `₹${formatted} Cr`;
    }
    if (inrAmount >= 100000) {
      const lk = inrAmount / 100000;
      const formatted = lk % 1 === 0 ? lk.toFixed(0) : parseFloat(lk.toFixed(2)).toString();
      return `₹${formatted} L`;
    }
    return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
  };

  return (
    <StoreContext.Provider
      value={{
        currentView,
        activePropertyId,
        pageTransition,
        navigatePage,
        openPropertyPage,
        goBackToCatalog,
        properties,
        filteredProperties,
        selectedPropertyType,
        setSelectedPropertyType,
        selectedCity,
        setSelectedCity,
        formatPrice
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
