import React, { createContext, useContext, useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { SAMPLE_PROPERTIES } from '../data/properties';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'property' | 'about' | 'contact'
  const [activePropertyId, setActivePropertyId] = useState(null);
  const [isFading, setIsFading] = useState(false);

  const savedScrollY = useRef(0);
  const transitionTimerRef = useRef(null);

  const [properties] = useState(SAMPLE_PROPERTIES);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');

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

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  // Hash navigation sync
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#property-')) {
        setActivePropertyId(hash.replace('#property-', ''));
        setCurrentView('property');
      } else if (hash === '#about') {
        setCurrentView('about');
      } else if (hash === '#contact') {
        setCurrentView('contact');
      } else if (!hash || hash === '#home') {
        setCurrentView('home');
        setActivePropertyId(null);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigatePage = useCallback((targetView, scrollTargetId = null) => {
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);

    // Same-page navigation: scroll cleanly to target section or top
    if (targetView === currentView) {
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (currentView === 'home') {
      savedScrollY.current = window.scrollY || window.pageYOffset || 0;
    }

    setIsFading(true);
    transitionTimerRef.current = setTimeout(() => {
      setCurrentView(targetView);
      if (targetView !== 'property') setActivePropertyId(null);

      if (targetView === 'home') {
        try {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch {
          window.location.hash = '';
        }

        if (scrollTargetId) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              const el = document.getElementById(scrollTargetId);
              if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
              else window.scrollTo({ top: 0, behavior: 'auto' });
            });
          });
        } else {
          window.scrollTo({ top: savedScrollY.current || 0, behavior: 'auto' });
        }
      } else {
        try {
          history.replaceState(null, '', `#${targetView}`);
        } catch {
          window.location.hash = `#${targetView}`;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      setIsFading(false);
    }, 110);
  }, [currentView]);

  const openPropertyPage = useCallback((propertyId) => {
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);

    if (currentView === 'home') {
      savedScrollY.current = window.scrollY || window.pageYOffset || 0;
    }

    setIsFading(true);
    transitionTimerRef.current = setTimeout(() => {
      setActivePropertyId(propertyId);
      setCurrentView('property');
      try {
        history.replaceState(null, '', `#property-${propertyId}`);
      } catch {
        window.location.hash = `#property-${propertyId}`;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      setIsFading(false);
    }, 110);
  }, [currentView]);

  const goBackToCatalog = useCallback(() => {
    navigatePage('home');
  }, [navigatePage]);

  const formatPrice = useCallback((inrAmount, options = {}) => {
    const { compact = true } = options;
    if (!inrAmount || isNaN(inrAmount)) return '₹—';
    if (!compact) return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
    if (inrAmount >= 10000000) {
      const cr = inrAmount / 10000000;
      return `₹${cr % 1 === 0 ? cr.toFixed(0) : parseFloat(cr.toFixed(2))} Cr`;
    }
    if (inrAmount >= 100000) {
      const lk = inrAmount / 100000;
      return `₹${lk % 1 === 0 ? lk.toFixed(0) : parseFloat(lk.toFixed(2))} L`;
    }
    return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
  }, []);

  return (
    <StoreContext.Provider
      value={{
        currentView,
        activePropertyId,
        isFading,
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
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
}
