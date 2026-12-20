import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Menu, X, Play } from 'lucide-react';

export default function Navbar({ onReplayIntro }) {
  const { currentView, navigatePage, setSelectedPropertyType, setSelectedCity } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 240);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { key: 'categories', label: 'Categories', action: () => scrollToSection('categories') },
    {
      key: 'properties',
      label: 'Residences',
      action: () => {
        setSelectedPropertyType('all');
        setSelectedCity('all');
        scrollToSection('properties');
      }
    },
    { key: 'advisory', label: 'Advisory', action: () => scrollToSection('story') },
    { key: 'about', label: 'About', action: () => { setMobileMenuOpen(false); navigatePage('about'); } },
    { key: 'contact', label: 'Contact', action: () => { setMobileMenuOpen(false); navigatePage('contact'); } }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#080706]/65 backdrop-blur-xl border-b border-[#D4AF6A]/18 transition-all">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-4 flex items-center justify-between">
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
            className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 group-hover:scale-105 transition-transform duration-300"
            fill="none"
          >
            <polygon
              points="30,3 55,17 55,43 30,57 5,43 5,17"
              stroke="#D4AF6A"
              strokeWidth="1.4"
              fill="rgba(16,13,10,0.75)"
            />
            <path d="M30 14L39 30V44H21V30L30 14Z" stroke="#F3DEA6" strokeWidth="1.2" fill="rgba(212,175,106,0.08)" />
            <line x1="30" y1="14" x2="30" y2="44" stroke="#D4AF6A" strokeWidth="0.9" />
            <line x1="16" y1="44" x2="44" y2="44" stroke="#F3DEA6" strokeWidth="1.2" />
          </svg>

          <div className="flex flex-col text-left leading-none">
            <span className="font-cinzel text-sm sm:text-base font-medium tracking-[0.24em] text-gold-gradient">
              VYARA ESTATES
            </span>
          </div>
        </a>

        {/* Desktop Calm Editorial Navigation */}
        <nav className="hidden lg:flex items-center gap-9 text-[11px] font-medium tracking-[0.2em] uppercase">
          {navItems.map((item) => {
            const active = currentView === item.key;
            return (
              <button
                key={item.key}
                onClick={item.action}
                className={`py-1 transition-colors duration-300 cursor-pointer relative ${
                  active ? 'text-[#F3DEA6]' : 'text-[#DCD2C2] hover:text-[#F3DEA6]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#D4AF6A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Quiet Intro Replay & Mobile Trigger */}
        <div className="flex items-center gap-3">
          {onReplayIntro && (
            <button
              onClick={onReplayIntro}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#D4AF6A]/35 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F3DEA6] hover:bg-[#D4AF6A]/15 hover:border-[#F3DEA6] transition-all cursor-pointer"
              title="Replay Grand Opening"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Intro</span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#F3DEA6] hover:bg-white/5 rounded-full transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Minimalist Slide-Over Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[120] lg:hidden transition-opacity duration-500 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
        />

        <div
          className={`absolute top-0 right-0 bottom-0 w-[82%] max-w-[320px] h-[100dvh] bg-[#0B0907]/98 border-l border-[#D4AF6A]/22 px-8 py-8 flex flex-col justify-between transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between pb-6 border-b border-[#D4AF6A]/18">
            <span className="font-cinzel text-xs font-medium tracking-[0.24em] text-gold-gradient">
              VYARA ESTATES
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 text-[#F3DEA6] hover:bg-white/5 rounded-full cursor-pointer"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-6 text-left">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigatePage('home');
              }}
              className={`font-cormorant text-3xl font-light tracking-wide transition-colors text-left cursor-pointer ${
                currentView === 'home' ? 'text-[#F3DEA6]' : 'text-[#F5EFE4] hover:text-[#F3DEA6]'
              }`}
            >
              Home
            </button>

            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={item.action}
                className={`font-cormorant text-3xl font-light tracking-wide transition-colors text-left cursor-pointer ${
                  currentView === item.key ? 'text-[#F3DEA6]' : 'text-[#F5EFE4] hover:text-[#F3DEA6]'
                }`}
              >
                {item.label}
              </button>
            ))}

            {onReplayIntro && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayIntro();
                }}
                className="pt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#F3DEA6] hover:text-white cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Replay Intro</span>
              </button>
            )}
          </div>

          <div className="pt-6 border-t border-[#D4AF6A]/18 text-left">
            <span className="font-italiana italic text-sm text-[#B2A591] tracking-wide">
              Quiet Architecture. Lasting Address.
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
