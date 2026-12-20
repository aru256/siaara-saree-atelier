import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Menu, X, Play } from 'lucide-react';

export default function Navbar({ onReplayIntro }) {
  const { currentView, navigatePage, setSelectedPropertyType, setSelectedCity } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const go = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (currentView !== 'home') {
      navigatePage('home');
      setTimeout(go, 180);
    } else {
      go();
    }
  };

  const navItems = [
    { key: 'categories', label: 'Categories', onClick: () => scrollToSection('categories') },
    {
      key: 'properties',
      label: 'Residences',
      onClick: () => {
        setSelectedPropertyType('all');
        setSelectedCity('all');
        scrollToSection('properties');
      }
    },
    { key: 'story', label: 'Philosophy', onClick: () => scrollToSection('story') },
    { key: 'about', label: 'About', onClick: () => { setMenuOpen(false); navigatePage('about'); } },
    { key: 'contact', label: 'Contact', onClick: () => { setMenuOpen(false); navigatePage('contact'); } }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F7F3EC]/95 border-b border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            navigatePage('home');
          }}
          className="flex items-center gap-2.5 min-h-[44px] cursor-pointer text-left shrink-0"
        >
          <svg viewBox="0 0 40 40" className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" fill="none" aria-hidden="true">
            <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" stroke="#9A7840" strokeWidth="1.5" />
            <path d="M20 10L26 21V29H14V21L20 10Z" stroke="#191613" strokeWidth="1.3" />
          </svg>
          <span className="font-cinzel text-sm sm:text-base font-medium tracking-[0.2em] text-[#191613]">
            VYARA ESTATES
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = currentView === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={item.onClick}
                className={`min-h-[44px] px-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer relative ${
                  isActive ? 'text-[#9A7840]' : 'text-[#4B433B] hover:text-[#191613]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-2.5 left-0 right-0 h-[1.5px] bg-[#9A7840]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full border border-[#D4C7B2] text-[10px] font-medium uppercase tracking-[0.18em] text-[#4B433B] hover:border-[#191613] hover:text-[#191613] transition-colors cursor-pointer"
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Intro</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-[#191613] hover:bg-[#EFE9DF] active:scale-95 transition-all cursor-pointer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Crisp Lightweight Mobile Dropdown Sheet */}
      {menuOpen && (
        <div className="lg:hidden bg-[#FFFDFA] border-b border-[#E2D9C9] px-5 py-4 space-y-1">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              navigatePage('home');
            }}
            className={`w-full min-h-[48px] px-2 flex items-center text-left text-sm font-medium border-b border-[#EFE9DF] cursor-pointer ${
              currentView === 'home' ? 'text-[#9A7840]' : 'text-[#191613]'
            }`}
          >
            Home
          </button>
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`w-full min-h-[48px] px-2 flex items-center text-left text-sm font-medium border-b border-[#EFE9DF] last:border-b-0 cursor-pointer ${
                currentView === item.key ? 'text-[#9A7840]' : 'text-[#191613]'
              }`}
            >
              {item.label}
            </button>
          ))}
          {onReplayIntro && (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onReplayIntro();
              }}
              className="w-full min-h-[48px] px-2 flex items-center gap-2 text-left text-xs font-medium uppercase tracking-[0.18em] text-[#9A7840] cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Replay Opening</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
