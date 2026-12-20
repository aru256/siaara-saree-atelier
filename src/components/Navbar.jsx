import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Menu, X, Play } from 'lucide-react';

export default function Navbar({ onReplayIntro }) {
  const { currentView, navigatePage, setSelectedPropertyType, setSelectedCity } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for smooth floating morph transition
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on Escape or view switch
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentView]);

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

  // Merged transparent over Hero photo at top of Home; floating light pill on scroll or inner pages
  const isOverPhoto = currentView === 'home' && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
        isOverPhoto ? 'top-0 px-0' : 'top-3 sm:top-4 px-3 sm:px-6'
      }`}
    >
      <div
        className={`pointer-events-auto mx-auto transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-between gap-4 ${
          isOverPhoto
            ? 'max-w-7xl px-5 sm:px-10 h-20 bg-transparent border border-transparent shadow-none rounded-none'
            : 'max-w-6xl px-4 sm:px-7 h-14 sm:h-16 bg-[#FFFDFA]/96 border border-[#E2D9C9] shadow-[0_14px_34px_-16px_rgba(25,22,19,0.24)] rounded-full'
        }`}
      >
        {/* Brand Crest & Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            navigatePage('home');
          }}
          className="flex items-center gap-2.5 min-h-[44px] cursor-pointer text-left shrink-0 active:scale-95 transition-transform"
        >
          <svg viewBox="0 0 40 40" className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" fill="none" aria-hidden="true">
            <polygon
              points="20,2 36,11 36,29 20,38 4,29 4,11"
              stroke={isOverPhoto ? '#E6CFA0' : '#9A7840'}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
            <path
              d="M20 10L26 21V29H14V21L20 10Z"
              stroke={isOverPhoto ? '#FFFDFA' : '#191613'}
              strokeWidth="1.3"
              className="transition-colors duration-300"
            />
          </svg>
          <span
            className={`font-cinzel text-sm sm:text-[15px] font-medium tracking-[0.22em] transition-colors duration-300 ${
              isOverPhoto ? 'text-[#FFFDFA] drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]' : 'text-[#191613]'
            }`}
          >
            VYARA ESTATES
          </span>
        </button>

        {/* Desktop Nav with Animated Hairline Underline */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = currentView === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={item.onClick}
                className={`group relative min-h-[44px] px-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer ${
                  isOverPhoto
                    ? isActive
                      ? 'text-[#F4DFA8]'
                      : 'text-[#FFFDFA]/92 hover:text-[#F4DFA8] drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)]'
                    : isActive
                    ? 'text-[#9A7840]'
                    : 'text-[#4B433B] hover:text-[#191613]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-2.5 left-0 right-0 h-[1.5px] origin-center transition-transform duration-300 ease-out ${
                    isOverPhoto ? 'bg-[#F4DFA8]' : 'bg-[#9A7840]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                />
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
              className={`hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-300 active:scale-95 cursor-pointer border ${
                isOverPhoto
                  ? 'border-[#FFFDFA]/45 text-[#FFFDFA] bg-[#191613]/25 hover:bg-[#FFFDFA] hover:text-[#191613]'
                  : 'border-[#D4C7B2] text-[#4B433B] hover:bg-[#191613] hover:text-[#FFFDFA] hover:border-[#191613]'
              }`}
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Intro</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`lg:hidden w-11 h-11 rounded-full flex items-center justify-center active:scale-90 transition-all duration-300 cursor-pointer ${
              isOverPhoto
                ? 'text-[#FFFDFA] hover:bg-white/15'
                : 'text-[#191613] hover:bg-[#EFE9DF]'
            }`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className="relative w-5 h-5 flex items-center justify-center">
              <Menu
                className={`w-5 h-5 absolute transition-all duration-300 ${
                  menuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                className={`w-5 h-5 absolute transition-all duration-300 ${
                  menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Animated Floating Mobile Menu Sheet */}
      <div
        className={`lg:hidden mx-auto max-w-6xl mt-2 origin-top transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-3 scale-[0.98] pointer-events-none'
        }`}
      >
        <div className="bg-[#FFFDFA]/98 border border-[#E2D9C9] rounded-3xl shadow-[0_24px_48px_-20px_rgba(25,22,19,0.28)] px-5 py-4 space-y-0.5">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              navigatePage('home');
            }}
            className={`w-full min-h-[48px] px-3 rounded-xl flex items-center justify-between text-left text-sm font-medium transition-colors active:bg-[#EFE9DF] cursor-pointer ${
              currentView === 'home' ? 'text-[#9A7840]' : 'text-[#191613]'
            }`}
          >
            <span>Home</span>
          </button>

          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`w-full min-h-[48px] px-3 rounded-xl flex items-center justify-between text-left text-sm font-medium transition-colors active:bg-[#EFE9DF] cursor-pointer ${
                currentView === item.key ? 'text-[#9A7840]' : 'text-[#191613]'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}

          {onReplayIntro && (
            <div className="pt-2 mt-2 border-t border-[#EFE9DF]">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onReplayIntro();
                }}
                className="w-full min-h-[46px] px-3 rounded-xl flex items-center gap-2 text-left text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7840] active:bg-[#EFE9DF] transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Replay Opening</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
