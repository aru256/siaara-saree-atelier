import React, { createContext, useContext, useState, useEffect, useRef, useMemo } from 'react';
import { SAMPLE_PROPERTIES, SAMPLE_INQUIRIES, CURRENCY_CONFIG } from '../data/properties';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  // Navigation & Page View ('home' | 'properties' | 'property' | 'inquiries' | 'about' | 'contact')
  const [currentView, setCurrentView] = useState('home');
  const [activePropertyId, setActivePropertyId] = useState(null);
  const [pageTransition, setPageTransition] = useState('entered'); // 'entered' | 'exiting'

  // Preserved Scroll Position for seamless return from detail views
  const savedCatalogScrollY = useRef(0);

  // Properties Master State & Filtering
  const [properties] = useState(SAMPLE_PROPERTIES);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyFilters, setPropertyFilters] = useState({
    minPrice: null,
    maxPrice: null,
    minBeds: null,
    maxBeds: null,
    priceType: 'all', // 'all' | 'sale' | 'rent'
    status: 'all',
    sortBy: 'popular' // 'popular' | 'priceAsc' | 'priceDesc' | 'newest'
  });

  // Currency
  const [currency, setCurrency] = useState('INR');

  // Drawers & Modals state
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [quickViewProperty, setQuickViewProperty] = useState(null);

  // Toast notifications
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Saved Favorites (Wishlist)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('vyara_estates_wishlist');
      return saved ? JSON.parse(saved) : ['prop-001', 'prop-003'];
    } catch {
      return ['prop-001', 'prop-003'];
    }
  });

  // Site Visit Shortlist / Inquiry Basket
  const [inquiryBasket, setInquiryBasket] = useState(() => {
    try {
      const saved = localStorage.getItem('vyara_estates_shortlist');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      {
        propertyId: SAMPLE_PROPERTIES[0].id,
        property: SAMPLE_PROPERTIES[0],
        addedAt: new Date().toISOString()
      }
    ];
  });

  // Inquiries & Live Deal Tracking
  const [inquiries, setInquiries] = useState(() => {
    try {
      const saved = localStorage.getItem('vyara_estates_inquiries');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return SAMPLE_INQUIRIES;
  });

  // Authenticated User Profile
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('vyara_estates_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('vyara_estates_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.warn('Could not save wishlist', e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('vyara_estates_shortlist', JSON.stringify(inquiryBasket));
    } catch (e) {
      console.warn('Could not save inquiry basket', e);
    }
  }, [inquiryBasket]);

  useEffect(() => {
    try {
      localStorage.setItem('vyara_estates_inquiries', JSON.stringify(inquiries));
    } catch (e) {
      console.warn('Could not save inquiries', e);
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('vyara_estates_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('vyara_estates_user');
      }
    } catch (e) {
      console.warn('Could not save user', e);
    }
  }, [user]);

  // Computed Filtered Properties
  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = properties.filter((prop) => {
      // Property type match
      if (selectedPropertyType !== 'all' && prop.propertyType !== selectedPropertyType) {
        return false;
      }

      // City / Region match (e.g. selecting 'Delhi' matches Delhi NCR properties)
      if (selectedCity !== 'all') {
        const target = selectedCity.toLowerCase();
        const cityMatch = prop.location.city.toLowerCase() === target;
        const regionMatch = prop.location.region && prop.location.region.toLowerCase().includes(target);
        if (!cityMatch && !regionMatch) return false;
      }

      // Buy vs Rent
      if (propertyFilters.priceType && propertyFilters.priceType !== 'all') {
        if (prop.priceType !== propertyFilters.priceType) return false;
      }

      // Construction / Availability Status
      if (propertyFilters.status && propertyFilters.status !== 'all') {
        if (prop.status !== propertyFilters.status) return false;
      }

      // Price range (normalized against listing price)
      if (propertyFilters.minPrice && prop.price < propertyFilters.minPrice) return false;
      if (propertyFilters.maxPrice && prop.price > propertyFilters.maxPrice) return false;

      // Bedrooms filter
      if (propertyFilters.minBeds && prop.specs.bedrooms < propertyFilters.minBeds) return false;
      if (propertyFilters.maxBeds && prop.specs.bedrooms > propertyFilters.maxBeds) return false;

      // Free-text Search across Title, Micro-market, City, Developer, RERA, Tags
      if (q) {
        const haystack = [
          prop.title,
          prop.subtitle,
          prop.location.city,
          prop.location.region,
          prop.location.microMarket,
          prop.location.address,
          prop.developer?.name,
          prop.specs?.reraNumber,
          prop.propertyType,
          ...(prop.tags || [])
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    // Sorting
    const sorted = [...list];
    if (propertyFilters.sortBy === 'priceAsc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (propertyFilters.sortBy === 'priceDesc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (propertyFilters.sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      // 'popular' — Exclusive & Featured first, then inquiry count
      sorted.sort((a, b) => {
        const scoreA = (a.isExclusive ? 1000 : 0) + (a.isFeatured ? 500 : 0) + (a.inquiryCount || 0);
        const scoreB = (b.isExclusive ? 1000 : 0) + (b.isFeatured ? 500 : 0) + (b.inquiryCount || 0);
        return scoreB - scoreA;
      });
    }

    return sorted;
  }, [properties, selectedPropertyType, selectedCity, searchQuery, propertyFilters]);

  // Handle URL Hash Changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#property-')) {
        const propId = hash.replace('#property-', '');
        if (currentView === 'home' || currentView === 'properties') {
          savedCatalogScrollY.current = window.scrollY || window.pageYOffset || 0;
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
      } else if (hash === '#inquiries' || hash === '#track') {
        setCurrentView('inquiries');
        window.scrollTo(0, 0);
      } else if (hash === '#all-properties') {
        setCurrentView('properties');
        window.scrollTo(0, 0);
      } else if (!hash || hash === '#home') {
        if (currentView !== 'home') {
          setCurrentView('home');
          setActivePropertyId(null);
          window.scrollTo(0, savedCatalogScrollY.current || 0);
        }
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [currentView]);

  // Silk Fade Navigation Helper
  const navigatePage = (targetView) => {
    if (targetView === currentView) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentView === 'home' || currentView === 'properties') {
      savedCatalogScrollY.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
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
        window.scrollTo(0, savedCatalogScrollY.current || 0);
      } else {
        const hashMap = {
          properties: '#all-properties',
          inquiries: '#inquiries',
          about: '#about',
          contact: '#contact'
        };
        const hashTarget = hashMap[targetView] || `#${targetView}`;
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
    }, 180);
  };

  const openPropertyPage = (propertyId) => {
    if (currentView === 'home' || currentView === 'properties') {
      savedCatalogScrollY.current = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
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
    }, 180);
  };

  const goBackToCatalog = () => {
    navigatePage('home');
  };

  // Toast Notification Helper
  const showToast = (message, type = 'gold') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  };

  // Wishlist (Favorites)
  const toggleWishlist = (propertyId) => {
    const prop = properties.find((p) => p.id === propertyId);
    setWishlist((prev) => {
      const exists = prev.includes(propertyId);
      if (exists) {
        showToast(`Removed ${prop ? prop.title : 'property'} from saved list`, 'info');
        return prev.filter((id) => id !== propertyId);
      }
      showToast(`Saved ${prop ? prop.title : 'residence'} to favorites`, 'gold');
      return [...prev, propertyId];
    });
  };

  const isInWishlist = (propertyId) => wishlist.includes(propertyId);

  // Inquiry Shortlist Basket (toggle add/remove)
  const addToInquiryBasket = (propertyOrId) => {
    const prop = typeof propertyOrId === 'string'
      ? properties.find((p) => p.id === propertyOrId)
      : propertyOrId;
    if (!prop) return;

    setInquiryBasket((prev) => {
      const exists = prev.some((item) => item.propertyId === prop.id);
      if (exists) {
        showToast(`Removed ${prop.title} from Visit Shortlist`, 'info');
        return prev.filter((item) => item.propertyId !== prop.id);
      }
      showToast(`Added ${prop.title} to Site-Visit Shortlist`, 'gold');
      return [...prev, { propertyId: prop.id, property: prop, addedAt: new Date().toISOString() }];
    });
  };

  const removeFromInquiryBasket = (propertyId) => {
    setInquiryBasket((prev) => prev.filter((item) => item.propertyId !== propertyId));
    showToast('Removed from Site-Visit Shortlist', 'info');
  };

  const clearInquiryBasket = () => setInquiryBasket([]);

  // Create & Track Property Inquiries
  const createInquiry = ({
    property,
    type = 'siteVisit',
    customer,
    preferredDate,
    preferredTime,
    notes
  }) => {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const inquiryId = `INQ-${randomNum}`;
    const todayStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    const newInquiry = {
      inquiryId,
      date: todayStr,
      type,
      status: type === 'virtualTour' ? 'Virtual Tour Booked' : type === 'brochure' ? 'Dossier Shared' : 'Site Visit Scheduled',
      statusType: type === 'brochure' ? 'contacted' : 'siteVisitScheduled',
      customer,
      property,
      preferredDate: preferredDate || 'Tomorrow',
      preferredTime: preferredTime || '04:00 PM (Chauffeur Pick-up)',
      advisorName: 'Arjun Malhotra · Senior Private Client Advisor',
      notes: notes || 'Requesting floor plan walkthrough and RERA title summary.',
      steps: [
        { label: 'Inquiry Logged', date: todayStr, done: true, desc: `Request registered for ${property.title}.` },
        { label: 'Principal Advisor Assigned', date: 'Confirmed', done: true, desc: 'RERA dossier & stack availability unlocked.' },
        { label: type === 'virtualTour' ? 'Live 4K Virtual Tour' : 'Site Visit Scheduled', date: preferredDate || 'Scheduled', done: true, desc: `${preferredTime || 'Chauffeur itinerary confirmed'}.` },
        { label: 'Under Negotiation', date: 'Next Stage', done: false, desc: 'Private term sheet & milestone schedule.' },
        { label: 'Deed Registered', date: 'Closing', done: false, desc: 'Escrow closing & key handover.' }
      ]
    };

    setInquiries((prev) => [newInquiry, ...prev]);
    showToast(`Inquiry #${inquiryId} confirmed! Advisor assigned.`, 'gold');
    return newInquiry;
  };

  const updateInquiry = (inquiryId, updates) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.inquiryId === inquiryId ? { ...inq, ...updates } : inq))
    );
  };

  // Real Estate Aware Smart Currency Formatter
  const formatPrice = (inrAmount, options = {}) => {
    const { compact = true } = options;
    if (!inrAmount || isNaN(inrAmount)) return `${CURRENCY_CONFIG[currency]?.symbol || '₹'}0`;

    const conf = CURRENCY_CONFIG[currency] || CURRENCY_CONFIG.INR;
    const converted = inrAmount * conf.rate;

    if (!compact) {
      return `${conf.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
    }

    if (currency === 'INR') {
      if (converted >= 10000000) {
        const cr = converted / 10000000;
        const formatted = cr % 1 === 0 ? cr.toFixed(0) : parseFloat(cr.toFixed(2)).toString();
        return `₹${formatted} Cr`;
      }
      if (converted >= 100000) {
        const lk = converted / 100000;
        const formatted = lk % 1 === 0 ? lk.toFixed(0) : parseFloat(lk.toFixed(2)).toString();
        return `₹${formatted} L`;
      }
      return `₹${Math.round(converted).toLocaleString('en-IN')}`;
    }

    // Foreign currencies (USD, EUR, GBP, AED, etc.)
    if (converted >= 1000000) {
      const m = converted / 1000000;
      const formatted = parseFloat(m.toFixed(2)).toString();
      return `${conf.symbol}${formatted}M`;
    }
    if (converted >= 1000) {
      return `${conf.symbol}${Math.round(converted).toLocaleString('en-US')}`;
    }
    return `${conf.symbol}${Math.round(converted)}`;
  };

  // Authentication
  const login = (email, name) => {
    const newUser = {
      email,
      name: name || email.split('@')[0],
      phone: '+91 98200 54321',
      city: 'Mumbai · Worli Sea Face'
    };
    setUser(newUser);
    setAuthOpen(false);
    showToast(`Welcome to Vyara Private Desk, ${newUser.name}`, 'gold');
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out of your investor portal', 'info');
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
        searchQuery,
        setSearchQuery,
        propertyFilters,
        setPropertyFilters,
        currency,
        setCurrency,
        formatPrice,
        wishlist,
        toggleWishlist,
        isInWishlist,
        wishlistOpen,
        setWishlistOpen,
        inquiryBasket,
        addToInquiryBasket,
        removeFromInquiryBasket,
        clearInquiryBasket,
        shortlistOpen,
        setShortlistOpen,
        inquiries,
        createInquiry,
        updateInquiry,
        user,
        login,
        logout,
        authOpen,
        setAuthOpen,
        authMode,
        setAuthMode,
        quickViewProperty,
        setQuickViewProperty,
        toast,
        showToast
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
