import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { CURRENCY_CONFIG } from '../data/properties';
import {
  Heart, User, Menu, X, ChevronDown, ChevronUp, BookmarkCheck, Play
} from 'lucide-react';

export default function Navbar({ onReplayIntro }) {
  const {
    inquiryBasket,
    setShortlistOpen,
    wishlist,
    setWishlistOpen,
    user,
    setAuthOpen,
    setAuthMode,
    currency,
    setCurrency,
    currentView,
    navigatePage,
    setSelectedPropertyType
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [typesDropdown, setTypesDropdown] = useState(true);

  useEffect(() => {
    if (mobileMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (currentView !== 'home') {
      navigatePage('home');
      setTimeout(() => {
        const elem = document.getElementById(id);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      }, 240);
      return;
    }
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 transition-all shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
      {/* Top Sovereign Status Strip */}
      <div className="bg-[#0C0A08]/95 text-[#D8CEC0] border-b border-[#D4AF6A]/20 text-[10px] sm:text-[11px] py-1.5 px-4 flex items-center justify-between sm:justify-center relative backdrop-blur-md">
        <div className="flex items-center gap-3 tracking-[0.16em] uppercase font-medium">
          <span className="hidden md:inline-block text-[#F2DB9F]">
            RERA Certified Private Real Estate · Mumbai · Delhi NCR · Bengaluru · Hyderabad · Goa
          </span>
          <span className="md:hidden text-[#F2DB9F]">RERA Private Estates · India</span>
          {onReplayIntro && (
            <button
              onClick={onReplayIntro}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D4AF6A]/15 hover:bg-[#D4AF6A] text-[#F2DB9F] hover:text-[#090807] border border-[#D4AF6A]/40 text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer"
              title="Replay Grand Architectural Opening"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Opening Film</span>
            </button>
          )}
        </div>

        {/* Currency Switcher */}
        <div className="relative sm:absolute sm:right-6">
          <button
            onClick={() => setCurrencyOpen(!currencyOpen)}
            className="flex items-center gap-1 text-[10px] text-[#F2DB9F] font-bold tracking-widest uppercase hover:text-white transition-colors bg-[#18130F] border border-[#D4AF6A]/40 px-2.5 py-0.5 rounded-full cursor-pointer"
          >
            <span>{currency}</span>
            <ChevronDown className="w-3 h-3 text-[#D4AF6A]" />
          </button>

          {currencyOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-28 bg-[#14100D]/95 backdrop-blur-xl border border-[#D4AF6A]/40 rounded-xl shadow-2xl py-1 z-50">
              {Object.keys(CURRENCY_CONFIG).map((cur) => (
                <button
                  key={cur}
                  onClick={() => {
                    setCurrency(cur);
                    setCurrencyOpen(false);
                  }}
                  className={`w-full text-left px-3 py-1.5 text-[11px] font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    currency === cur ? 'bg-[#D4AF6A] text-[#090807]' : 'text-[#F6F1E7] hover:bg-white/10'
                  }`}
                >
                  <span>{cur}</span>
                  <span className="text-[10px] opacity-75">{CURRENCY_CONFIG[cur].symbol}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Smoked Obsidian Glass Navbar */}
      <div className="bg-[#0E0B09]/82 backdrop-blur-2xl border-b border-[#D4AF6A]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">

          {/* Engraved Brand Crest & Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigatePage('home');
            }}
            className="flex items-center gap-3 group cursor-pointer"
            id="navbar-brand-logo"
          >
            <svg
              viewBox="0 0 60 60"
              className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 group-hover:scale-105 transition-transform drop-shadow-[0_0_12px_rgba(212,175,106,0.35)]"
              fill="none"
            >
              <polygon
                points="30,3 55,17 55,43 30,57 5,43 5,17"
                stroke="#D4AF6A"
                strokeWidth="1.6"
                fill="rgba(22,18,14,0.9)"
              />
              <path d="M30 14L39 30V44H21V30L30 14Z" stroke="#F2DB9F" strokeWidth="1.4" fill="rgba(212,175,106,0.12)" />
              <line x1="30" y1="14" x2="30" y2="44" stroke="#D4AF6A" strokeWidth="1" />
              <line x1="16" y1="44" x2="44" y2="44" stroke="#F2DB9F" strokeWidth="1.4" />
            </svg>

            <div className="flex flex-col text-left justify-center leading-none">
              <span className="font-cinzel text-base sm:text-xl font-bold tracking-[0.18em] text-gold-gradient">
                VYARA ESTATES
              </span>
              <span className="font-copperplate text-[9px] sm:text-[10px] tracking-[0.26em] text-[#D8CEC0] uppercase mt-1">
                Private Luxury Realty
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[11px] font-semibold tracking-[0.16em] text-[#F6F1E7] uppercase">
            {[
              { key: 'home', label: 'Home', action: () => (currentView !== 'home' ? navigatePage('home') : window.scrollTo({ top: 0, behavior: 'smooth' })) },
              { key: 'properties', label: 'Properties', action: () => { setSelectedPropertyType('all'); scrollToSection('properties'); } },
              { key: 'categories', label: 'Categories', action: () => scrollToSection('categories') },
              { key: 'about', label: 'About Us', action: () => navigatePage('about') },
              { key: 'inquiries', label: 'My Inquiries', action: () => navigatePage('inquiries') },
              { key: 'contact', label: 'Contact', action: () => navigatePage('contact') }
            ].map((item) => {
              const active = currentView === item.key;
              return (
                <button
                  key={item.key}
                  onClick={item.action}
                  className={`py-1 transition-colors cursor-pointer relative hover:text-[#F2DB9F] ${
                    active ? 'text-[#F2DB9F]' : 'text-[#EDE5D6]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F2DB9F] to-transparent" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            <button
              onClick={() => {
                setAuthMode(user ? 'account' : 'login');
                setAuthOpen(true);
              }}
              className="p-2 sm:px-3 sm:py-1.5 rounded-full hover:bg-white/10 text-[#F6F1E7] border border-transparent hover:border-[#D4AF6A]/35 transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              title={user ? `Signed in as ${user.name}` : 'Investor Portal Sign In'}
            >
              <User className="w-4 h-4 text-[#F2DB9F]" />
              <span className="hidden md:inline-block">{user ? user.name.split(' ')[0] : 'Account'}</span>
            </button>

            <button
              onClick={() => setWishlistOpen(true)}
              className="p-2 rounded-full hover:bg-white/10 text-[#F6F1E7] relative transition-colors cursor-pointer"
              title="Saved Homes"
            >
              <Heart className={`w-4 h-4 sm:w-5 sm:h-5 ${wishlist.length > 0 ? 'fill-[#F2DB9F] text-[#F2DB9F]' : 'text-[#F6F1E7]'}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#D4AF6A] text-[#090807] text-[9px] font-bold flex items-center justify-center shadow">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setShortlistOpen(true)}
              className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-[#F0D69A] via-[#D4AF6A] to-[#A67C33] text-[#0E0B08] transition-all flex items-center gap-1.5 shadow-[0_6px_20px_rgba(212,175,106,0.35)] hover:scale-105 cursor-pointer"
              title="Site-Visit Shortlist"
            >
              <BookmarkCheck className="w-4 h-4 text-[#0E0B08]" />
              <span className="text-xs font-bold font-cinzel">{inquiryBasket.length}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#F2DB9F] hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Repeating Wave Clip Path for Mobile Drawer */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="wavy-drawer-clip" clipPathUnits="objectBoundingBox">
            <path d="M 1 0 L 1 1 L 0.0800 1 C 0.1400 0.9700, 0.1400 0.9300, 0.0800 0.9000 C 0.0200 0.8700, 0.0200 0.8300, 0.0800 0.8000 C 0.1400 0.7700, 0.1400 0.7300, 0.0800 0.7000 C 0.0200 0.6700, 0.0200 0.6300, 0.0800 0.6000 C 0.1400 0.5700, 0.1400 0.5300, 0.0800 0.5000 C 0.0200 0.4700, 0.0200 0.4300, 0.0800 0.4000 C 0.1400 0.3700, 0.1400 0.3300, 0.0800 0.3000 C 0.0200 0.2700, 0.0200 0.2300, 0.0800 0.2000 C 0.1400 0.1700, 0.1400 0.1300, 0.0800 0.1000 C 0.0200 0.0700, 0.0200 0.0300, 0.0800 0.0000 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Mobile Wavy Smoked-Glass Drawer */}
      <div
        className={`fixed inset-0 z-[120] lg:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
        />

        <div
          className={`absolute top-0 right-0 bottom-0 w-[88%] max-w-[340px] h-[100dvh] bg-gradient-to-b from-[#17120E] via-[#100C09] to-[#080605] text-[#F6F1E7] shadow-[-25px_0_60px_rgba(0,0,0,0.95)] flex flex-col justify-between overflow-y-auto transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            WebkitClipPath: 'url(#wavy-drawer-clip)',
            clipPath: 'url(#wavy-drawer-clip)'
          }}
        >
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-30"
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
          >
            <path
              d="M 0.0800 0 C 0.0200 0.0300, 0.0200 0.0700, 0.0800 0.1000 C 0.1400 0.1300, 0.1400 0.1700, 0.0800 0.2000 C 0.0200 0.2300, 0.0200 0.2700, 0.0800 0.3000 C 0.1400 0.3300, 0.1400 0.3700, 0.0800 0.4000 C 0.0200 0.4300, 0.0200 0.4700, 0.0800 0.5000 C 0.1400 0.5300, 0.1400 0.5700, 0.0800 0.6000 C 0.0200 0.6300, 0.0200 0.6700, 0.0800 0.7000 C 0.1400 0.7300, 0.1400 0.7700, 0.0800 0.8000 C 0.0200 0.8300, 0.0200 0.8700, 0.0800 0.9000 C 0.1400 0.9300, 0.1400 0.9700, 0.0800 1.0000"
              fill="none"
              stroke="#D4AF6A"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="pt-6 pb-4 pl-14 pr-5 border-b border-[#D4AF6A]/25 flex items-center justify-between">
            <div className="flex flex-col text-left">
              <span className="font-cinzel text-sm font-bold tracking-widest text-gold-gradient">VYARA ESTATES</span>
              <span className="text-[9px] text-[#B9AE9C] uppercase tracking-widest">Private Realty</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-[#D4AF6A]/35 text-[#F2DB9F] flex items-center justify-center cursor-pointer"
              aria-label="Close Menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-5 pl-12 pr-4 flex-1 space-y-1 text-sm font-semibold tracking-wider uppercase overflow-y-auto">
            <button onClick={() => { setMobileMenuOpen(false); navigatePage('home'); }} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F6F1E7] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center gap-3 cursor-pointer">
              <span className={`w-1.5 h-1.5 rounded-full ${currentView === 'home' ? 'bg-[#F2DB9F]' : 'bg-white/30'}`} />
              <span>Home</span>
            </button>
            <button onClick={() => { setSelectedPropertyType('all'); scrollToSection('properties'); }} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F6F1E7] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center gap-3 cursor-pointer">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
              <span>All Properties</span>
            </button>
            <button onClick={() => scrollToSection('categories')} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F6F1E7] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
                <span>Asset Classes</span>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#D4AF6A] text-[#090807] font-bold">3D</span>
            </button>

            <div className="rounded-2xl bg-white/5 border border-[#D4AF6A]/20 overflow-hidden my-1">
              <button onClick={() => setTypesDropdown(!typesDropdown)} className="w-full flex items-center justify-between px-3.5 py-2.5 text-[#F6F1E7] hover:bg-white/10 text-left cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
                  <span>Property Types</span>
                </div>
                {typesDropdown ? <ChevronUp className="w-4 h-4 text-[#F2DB9F]" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
              </button>
              {typesDropdown && (
                <div className="pl-6 pr-3 pb-2 pt-0.5 space-y-1 text-xs font-medium">
                  {[
                    { key: 'penthouse', label: 'Sky Penthouses' },
                    { key: 'villa', label: 'Signature Villas' },
                    { key: 'apartment', label: 'Luxury Apartments' },
                    { key: 'farmhouse', label: 'Coastal Farmhouses' },
                    { key: 'land', label: 'Freehold Land & Plots' }
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => { setSelectedPropertyType(item.key); scrollToSection('properties'); }}
                      className="w-full text-left py-2 px-3 rounded-lg text-[#D8CEC0] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="text-[#D4AF6A]">–</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => { setMobileMenuOpen(false); setWishlistOpen(true); }} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F6F1E7] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF6A]" />
                <span>Saved Homes</span>
              </div>
              {wishlist.length > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4AF6A] text-[#090807] font-bold">{wishlist.length}</span>
              )}
            </button>
            <button onClick={() => { setMobileMenuOpen(false); navigatePage('inquiries'); }} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F6F1E7] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center gap-3 cursor-pointer">
              <span className={`w-1.5 h-1.5 rounded-full ${currentView === 'inquiries' ? 'bg-[#F2DB9F]' : 'bg-white/30'}`} />
              <span>My Inquiries</span>
            </button>
            <button onClick={() => { setMobileMenuOpen(false); navigatePage('about'); }} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F6F1E7] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center gap-3 cursor-pointer">
              <span className={`w-1.5 h-1.5 rounded-full ${currentView === 'about' ? 'bg-[#F2DB9F]' : 'bg-white/30'}`} />
              <span>About Advisory</span>
            </button>
            <button onClick={() => { setMobileMenuOpen(false); navigatePage('contact'); }} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F6F1E7] hover:text-[#F2DB9F] hover:bg-white/5 flex items-center gap-3 cursor-pointer">
              <span className={`w-1.5 h-1.5 rounded-full ${currentView === 'contact' ? 'bg-[#F2DB9F]' : 'bg-white/30'}`} />
              <span>Contact Us</span>
            </button>
            {onReplayIntro && (
              <button onClick={() => { setMobileMenuOpen(false); onReplayIntro(); }} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[#F2DB9F] hover:bg-white/5 flex items-center gap-3 cursor-pointer">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Replay Opening Film</span>
              </button>
            )}

            <div className="pt-3">
              <button
                onClick={() => { setMobileMenuOpen(false); setAuthMode(user ? 'account' : 'login'); setAuthOpen(true); }}
                className="btn-luxury-primary w-full !py-2.5 !text-xs cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{user ? `Account (${user.name.split(' ')[0]})` : 'Investor Login'}</span>
              </button>
            </div>
          </div>

          <div className="p-5 pl-14 pr-5 border-t border-[#D4AF6A]/20 text-center">
            <span className="font-italiana italic text-xs text-[#F2DB9F] tracking-wide block">
              Where Architectural Permanence Lives
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
