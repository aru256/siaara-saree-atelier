import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowUp, Play } from 'lucide-react';

export default function Footer({ onReplayIntro }) {
  const { navigatePage, setSelectedPropertyType, setSelectedCity, currentView } = useStore();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handlePropertyFilter = (typeKey, cityKey = 'all') => {
    setSelectedPropertyType(typeKey);
    setSelectedCity(cityKey);
    if (currentView !== 'home') {
      navigatePage('home');
      setTimeout(() => {
        document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
      }, 240);
    } else {
      document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#080706] text-[#F5EFE4] pt-20 pb-12 border-t border-[#D4AF6A]/18 text-left">
      {/* Subtle Architectural Lounge Photo Backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-16 pointer-events-none z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060504] via-[#080706]/92 to-[#080706]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#D4AF6A]/15">
          {/* Brand Signature */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigatePage('home')}>
              <svg viewBox="0 0 60 60" className="w-9 h-9 shrink-0" fill="none">
                <polygon points="30,3 55,17 55,43 30,57 5,43 5,17" stroke="#D4AF6A" strokeWidth="1.4" fill="rgba(16,13,10,0.8)" />
                <path d="M30 14L39 30V44H21V30L30 14Z" stroke="#F3DEA6" strokeWidth="1.2" fill="rgba(212,175,106,0.08)" />
                <line x1="30" y1="14" x2="30" y2="44" stroke="#D4AF6A" strokeWidth="0.9" />
                <line x1="16" y1="44" x2="44" y2="44" stroke="#F3DEA6" strokeWidth="1.2" />
              </svg>
              <span className="font-cinzel text-base font-medium tracking-[0.24em] text-gold-gradient">
                VYARA ESTATES
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#B2A591] font-light leading-relaxed max-w-sm">
              A private architectural portfolio showcasing India’s finest residences. Viewing strictly by appointment.
            </p>

            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#F3DEA6]/85 hover:text-white transition-colors pt-1 cursor-pointer"
              >
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>Replay Opening</span>
              </button>
            )}
          </div>

          {/* Collection Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.28em] text-[#D4AF6A] font-medium">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#DCD2C2]/85 font-light">
              <li><button onClick={() => handlePropertyFilter('penthouse')} className="hover:text-[#F3DEA6] transition-colors cursor-pointer">Penthouses</button></li>
              <li><button onClick={() => handlePropertyFilter('villa')} className="hover:text-[#F3DEA6] transition-colors cursor-pointer">Villas</button></li>
              <li><button onClick={() => handlePropertyFilter('farmhouse')} className="hover:text-[#F3DEA6] transition-colors cursor-pointer">Coastal Estates</button></li>
              <li><button onClick={() => handlePropertyFilter('land')} className="hover:text-[#F3DEA6] transition-colors cursor-pointer">Freehold Land</button></li>
            </ul>
          </div>

          {/* Advisory Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.28em] text-[#D4AF6A] font-medium">
              Advisory
            </h4>
            <ul className="space-y-2.5 text-sm text-[#DCD2C2]/85 font-light">
              <li><button onClick={() => navigatePage('about')} className="hover:text-[#F3DEA6] transition-colors cursor-pointer">About</button></li>
              <li><button onClick={() => navigatePage('contact')} className="hover:text-[#F3DEA6] transition-colors cursor-pointer">Contact</button></li>
              <li><a href="tel:+919820054321" className="hover:text-[#F3DEA6] transition-colors">+91 98200 54321</a></li>
              <li><a href="mailto:concierge@vyaraestates.in" className="hover:text-[#F3DEA6] transition-colors">concierge@vyaraestates.in</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#B2A591]/80 font-light">
          <p>© 2026 Vyara Estates. Showcase Portfolio Only.</p>
          <button onClick={scrollToTop} className="inline-flex items-center gap-1.5 hover:text-[#F3DEA6] transition-colors cursor-pointer">
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
