import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, ArrowUp, Play } from 'lucide-react';

export default function Footer({ onReplayIntro }) {
  const { navigatePage, setSelectedPropertyType, setSelectedCity, currentView } = useStore();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handlePropertyFilter = (typeKey, cityKey = 'all') => {
    setSelectedPropertyType(typeKey);
    setSelectedCity(cityKey);
    if (currentView !== 'home') {
      navigatePage('home');
      setTimeout(() => {
        const el = document.getElementById('properties');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 240);
    } else {
      const el = document.getElementById('properties');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#080605] text-[#F6F1E7] pt-16 pb-12 border-t border-[#D4AF6A]/30 text-left">
      {/* SUBTLE SKYLINE EXECUTIVE LOUNGE PHOTO BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060504] via-[#0B0907]/92 to-[#090807]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF6A]/20">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigatePage('home')}>
              <svg viewBox="0 0 60 60" className="w-11 h-11 shrink-0" fill="none">
                <polygon points="30,3 55,17 55,43 30,57 5,43 5,17" stroke="#D4AF6A" strokeWidth="1.6" fill="rgba(16,13,10,0.9)" />
                <path d="M30 14L39 30V44H21V30L30 14Z" stroke="#F2DB9F" strokeWidth="1.4" fill="rgba(212,175,106,0.12)" />
                <line x1="30" y1="14" x2="30" y2="44" stroke="#D4AF6A" strokeWidth="1" />
                <line x1="16" y1="44" x2="44" y2="44" stroke="#F2DB9F" strokeWidth="1.4" />
              </svg>
              <div className="flex flex-col text-left">
                <span className="font-cinzel text-lg font-bold tracking-[0.18em] text-gold-gradient">
                  VYARA ESTATES
                </span>
                <span className="font-copperplate text-[10px] tracking-[0.22em] text-[#B9AE9C] uppercase">
                  Private Luxury Realty
                </span>
              </div>
            </div>

            <p className="text-xs text-[#DFD6C7]/80 leading-relaxed font-light">
              India’s bespoke real estate advisory for sea-facing penthouses, heritage villas, golf residences, coastal retreats, and RERA-audited institutional mandates.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-[#F2DB9F]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF6A]" />
              <span>36-Point Title Audited · RERA Compliant Mandates</span>
            </div>

            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#D4AF6A] text-[#F2DB9F] hover:text-[#090807] border border-[#D4AF6A]/40 text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Replay Grand Opening</span>
              </button>
            )}
          </div>

          {/* Portfolios */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-xs font-bold text-[#F2DB9F] uppercase tracking-widest">
              Asset Portfolios
            </h4>
            <ul className="space-y-2 text-xs text-[#D8CEC0]">
              <li><button onClick={() => handlePropertyFilter('penthouse')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">Sky Penthouses & Duplexes</button></li>
              <li><button onClick={() => handlePropertyFilter('villa')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">Signature Courtyard Villas</button></li>
              <li><button onClick={() => handlePropertyFilter('farmhouse')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">Alibaug & Goa Farmhouses</button></li>
              <li><button onClick={() => handlePropertyFilter('land')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">Lutyens & Prime Land Parcels</button></li>
            </ul>
          </div>

          {/* Client Desk */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-cinzel text-xs font-bold text-[#F2DB9F] uppercase tracking-widest">
              Private Client Desk
            </h4>
            <ul className="space-y-2 text-xs text-[#D8CEC0]">
              <li><button onClick={() => navigatePage('inquiries')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">My Inquiries & Site Visits</button></li>
              <li><button onClick={() => navigatePage('about')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">About Vyara Advisory</button></li>
              <li><button onClick={() => navigatePage('contact')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">Book Private Tour</button></li>
              <li><button onClick={() => handlePropertyFilter('all', 'Mumbai')} className="hover:text-[#F2DB9F] transition-colors cursor-pointer text-left">Mumbai Trophy Collection</button></li>
            </ul>
          </div>

          {/* Off-Market Alerts */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-xs font-bold text-[#F2DB9F] uppercase tracking-widest">
              Off-Market Dispatch
            </h4>
            <p className="text-xs text-[#D8CEC0] leading-relaxed font-light">
              Receive encrypted alerts when rare Worli, Jor Bagh, or Camellias pocket listings come to market.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Registered for private off-market portfolio alerts.');
              }}
              className="flex gap-2 pt-1"
            >
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="flex-1 !px-4 !py-2 rounded-full text-xs"
              />
              <button
                type="submit"
                className="btn-luxury-primary !px-4 !py-2 !text-[10px] shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9AE9C]">
          <p>© 2026 Vyara Estates Private Advisory. All Rights Reserved. RERA Audited Luxury Realty.</p>
          <button onClick={scrollToTop} className="flex items-center gap-1 hover:text-[#F2DB9F] transition-colors cursor-pointer">
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
