import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, ArrowUp, Building2 } from 'lucide-react';

export default function Footer() {
  const { navigatePage, setSelectedPropertyType, setSelectedCity, currentView } = useStore();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePropertyFilter = (typeKey, cityKey = 'all') => {
    setSelectedPropertyType(typeKey);
    setSelectedCity(cityKey);
    if (currentView !== 'home') {
      navigatePage('home');
      setTimeout(() => {
        const el = document.getElementById('properties');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 220);
    } else {
      const el = document.getElementById('properties');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#2B070D] text-[#FAF7F2] pt-16 pb-12 border-t border-[#C59B51]/30 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C59B51]/20">

          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigatePage('home')}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#C59B51] via-[#E4C58B] to-[#9E7428] p-[1.5px] shrink-0">
                <div className="w-full h-full bg-[#2B070D] rounded-[10px] flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-[#E4C58B]" />
                </div>
              </div>
              <div className="flex flex-col text-left justify-center">
                <span className="font-cinzel text-lg font-bold tracking-[0.14em] text-white">
                  VYARA ESTATES
                </span>
                <span className="font-copperplate text-[10px] tracking-[0.22em] text-[#E4C58B] uppercase">
                  Private Luxury Realty
                </span>
              </div>
            </div>

            <p className="text-xs text-[#FAF7F2]/75 leading-relaxed font-light">
              India’s bespoke real estate advisory for sea-facing penthouses, heritage villas, golf residences, coastal retreats, and RERA-audited institutional mandates.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-[#E4C58B]">
              <ShieldCheck className="w-4 h-4 text-[#C59B51]" />
              <span>36-Point Title Audited · RERA Compliant Mandates</span>
            </div>
          </div>

          {/* Property Classes */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-xs font-bold text-[#E4C58B] uppercase tracking-wider">
              Asset Portfolios
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/75">
              <li>
                <button
                  onClick={() => handlePropertyFilter('penthouse')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  Sky Penthouses & Duplexes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePropertyFilter('villa')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  Signature Courtyard Villas
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePropertyFilter('farmhouse')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  Alibaug & Goa Farmhouses
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePropertyFilter('land')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  Lutyens & Prime Land Parcels
                </button>
              </li>
            </ul>
          </div>

          {/* Client Advisory */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-cinzel text-xs font-bold text-[#E4C58B] uppercase tracking-wider">
              Private Client Desk
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF7F2]/75">
              <li>
                <button
                  onClick={() => navigatePage('inquiries')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  My Inquiries & Site Visits
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigatePage('about')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  About Vyara Advisory
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigatePage('contact')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  Book Private Tour
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePropertyFilter('all', 'Mumbai')}
                  className="hover:text-[#E4C58B] transition-colors cursor-pointer text-left"
                >
                  Mumbai Trophy Collection
                </button>
              </li>
            </ul>
          </div>

          {/* Private Off-Market Alerts */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-cinzel text-xs font-bold text-[#E4C58B] uppercase tracking-wider">
              Off-Market Dispatch
            </h4>
            <p className="text-xs text-[#FAF7F2]/75 leading-relaxed">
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
                className="flex-1 !px-4 !py-2 rounded-full bg-white text-xs text-[#2B070D] border border-[#C59B51]/50 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-[#58111A] text-[#E4C58B] border border-[#C59B51]/40 text-xs font-bold uppercase hover:bg-[#C59B51] hover:text-[#2B070D] transition-colors cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <p>© 2026 Vyara Estates Private Advisory. All Rights Reserved. RERA Audited Luxury Realty.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 hover:text-[#E4C58B] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
