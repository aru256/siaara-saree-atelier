import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowUp, Play } from 'lucide-react';

export default function Footer({ onReplayIntro }) {
  const { navigatePage, setSelectedPropertyType, setSelectedCity, currentView } = useStore();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleFilter = (typeKey) => {
    setSelectedPropertyType(typeKey);
    setSelectedCity('all');
    const go = () => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    if (currentView !== 'home') {
      navigatePage('home');
      setTimeout(go, 180);
    } else {
      go();
    }
  };

  return (
    <footer className="w-full bg-[#191613] text-[#F7F3EC] pt-14 pb-10 text-left">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => navigatePage('home')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <svg viewBox="0 0 40 40" className="w-7 h-7 shrink-0" fill="none" aria-hidden="true">
                <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" stroke="#C9A769" strokeWidth="1.5" />
                <path d="M20 10L26 21V29H14V21L20 10Z" stroke="#F7F3EC" strokeWidth="1.3" />
              </svg>
              <span className="font-cinzel text-sm sm:text-base tracking-[0.22em] text-[#F7F3EC]">
                VYARA ESTATES
              </span>
            </button>

            <p className="text-sm text-[#CFC6B8] leading-relaxed max-w-sm">
              A private architectural portfolio showcasing India’s finest residences. Viewing by appointment only.
            </p>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-2 min-h-[40px] text-[11px] uppercase tracking-[0.2em] text-[#C9A769] hover:text-[#F7F3EC] transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Replay Opening</span>
              </button>
            )}
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C9A769] font-medium">
              Collections
            </h4>
            <ul className="space-y-1 text-sm text-[#DDD5C7]">
              <li><button type="button" onClick={() => handleFilter('penthouse')} className="min-h-[38px] hover:text-white transition-colors cursor-pointer">Penthouses</button></li>
              <li><button type="button" onClick={() => handleFilter('villa')} className="min-h-[38px] hover:text-white transition-colors cursor-pointer">Villas</button></li>
              <li><button type="button" onClick={() => handleFilter('farmhouse')} className="min-h-[38px] hover:text-white transition-colors cursor-pointer">Coastal Estates</button></li>
              <li><button type="button" onClick={() => handleFilter('land')} className="min-h-[38px] hover:text-white transition-colors cursor-pointer">Freehold Land</button></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#C9A769] font-medium">
              Advisory
            </h4>
            <ul className="space-y-1 text-sm text-[#DDD5C7]">
              <li><button type="button" onClick={() => navigatePage('about')} className="min-h-[38px] hover:text-white transition-colors cursor-pointer">About</button></li>
              <li><button type="button" onClick={() => navigatePage('contact')} className="min-h-[38px] hover:text-white transition-colors cursor-pointer">Contact</button></li>
              <li><a href="tel:+919820054321" className="inline-flex items-center min-h-[38px] hover:text-white transition-colors">+91 98200 54321</a></li>
              <li><a href="mailto:concierge@vyaraestates.in" className="inline-flex items-center min-h-[38px] hover:text-white transition-colors">concierge@vyaraestates.in</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89E8E]">
          <p>© 2026 Vyara Estates. Showcase Portfolio Only.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 min-h-[40px] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
