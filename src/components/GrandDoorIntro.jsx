import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const MOTES = [
  { left: '14%', top: '26%', size: 4, delay: '0s', dur: '5.5s' },
  { left: '28%', top: '68%', size: 3, delay: '0.8s', dur: '6.2s' },
  { left: '42%', top: '32%', size: 5, delay: '1.2s', dur: '5.1s' },
  { left: '58%', top: '74%', size: 3, delay: '0.4s', dur: '7s' },
  { left: '72%', top: '22%', size: 4, delay: '1.5s', dur: '5.8s' },
  { left: '84%', top: '58%', size: 5, delay: '0.6s', dur: '6.6s' },
  { left: '22%', top: '48%', size: 3, delay: '1.9s', dur: '6s' },
  { left: '76%', top: '40%', size: 3, delay: '1.1s', dur: '5.4s' }
];

export default function GrandDoorIntro({ isOpen, onComplete }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'illuminating' | 'opening' | 'revealed' | 'exiting'

  useEffect(() => {
    if (!isOpen) return;

    setStage('sealed');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = setTimeout(() => setStage('illuminating'), 450);
    const t2 = setTimeout(() => setStage('opening'), 1100);
    const t3 = setTimeout(() => setStage('revealed'), 1800);
    const t4 = setTimeout(() => setStage('exiting'), 3900);
    const t5 = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    }, 4750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const isIlluminated = stage === 'illuminating' || stage === 'opening' || stage === 'revealed' || stage === 'exiting';
  const doorsOpen = stage === 'opening' || stage === 'revealed' || stage === 'exiting';
  const showCrest = stage === 'revealed' || stage === 'exiting';
  const isExiting = stage === 'exiting';

  const handleSkip = () => {
    document.body.style.overflow = '';
    onComplete?.();
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] w-full h-[100dvh] overflow-hidden bg-[#090807] flex items-center justify-center transition-all duration-700 ease-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto'
      }`}
      style={{ perspective: '1800px' }}
    >
      {/* BACKDROP: Full-Bleed Twilight Luxury Infinity-Pool Residence */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=90"
          alt="Vyara Estates Twilight Residence"
          className={`w-full h-full object-cover object-center transition-transform duration-[4500ms] ease-out ${
            doorsOpen ? 'scale-100 brightness-[0.68]' : 'scale-115 brightness-[0.42]'
          }`}
        />
        {/* Golden Sunset Atmospheric Wash + Deep Edge Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/80 via-[#090807]/35 to-[#090807]/92" />
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(242,219,159,0.28) 0%, rgba(16,13,10,0.45) 48%, rgba(9,8,7,0.92) 100%)',
            opacity: doorsOpen ? 1 : 0.4
          }}
        />

        {/* Ambient Floating Golden Light Motes */}
        {doorsOpen &&
          MOTES.map((m, idx) => (
            <span
              key={idx}
              className="gold-mote"
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                animationDelay: m.delay,
                animationDuration: m.dur
              }}
            />
          ))}
      </div>

      {/* CENTER BRAND REVEAL (Inside the Opened Grand Doors) */}
      <div
        className={`relative z-20 px-6 flex flex-col items-center text-center transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showCrest
            ? isExiting
              ? 'opacity-0 -translate-y-12 scale-110'
              : 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-6 scale-90 pointer-events-none'
        }`}
      >
        {/* Bespoke Geometric Architectural Crown SVG Emblem */}
        <div className="relative mb-5 flex items-center justify-center">
          <div className="absolute inset-0 bg-[#D4AF6A]/30 blur-3xl rounded-full scale-150 pointer-events-none" />
          <svg
            viewBox="0 0 120 120"
            className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_0_28px_rgba(242,219,159,0.55)]"
            fill="none"
          >
            <polygon
              points="60,6 110,33 110,87 60,114 10,87 10,33"
              stroke="url(#vyaraGold)"
              strokeWidth="2"
              fill="rgba(12,10,8,0.65)"
            />
            <polygon
              points="60,16 100,38 100,82 60,104 20,82 20,38"
              stroke="url(#vyaraGold)"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
            {/* Minimalist Penthouse Spire & Horizon Line */}
            <path
              d="M60 28L76 58V84H44V58L60 28Z"
              stroke="url(#vyaraGold)"
              strokeWidth="2"
              fill="rgba(212,175,106,0.12)"
            />
            <line x1="60" y1="28" x2="60" y2="84" stroke="url(#vyaraGold)" strokeWidth="1.2" />
            <line x1="34" y1="84" x2="86" y2="84" stroke="url(#vyaraGold)" strokeWidth="2" />
            <line x1="48" y1="58" x2="72" y2="58" stroke="url(#vyaraGold)" strokeWidth="1.2" />
            <defs>
              <linearGradient id="vyaraGold" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF2CB" />
                <stop offset="0.5" stopColor="#D4AF6A" />
                <stop offset="1" stopColor="#9A7432" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Engraved Wordmark */}
        <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[0.26em] text-gold-shimmer pl-[0.26em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
          VYARA ESTATES
        </h1>

        {/* Shimmering Architectural Rule */}
        <div className="w-40 sm:w-64 h-[1px] my-4 bg-gradient-to-r from-transparent via-[#F2DB9F] to-transparent" />

        <span className="font-italiana italic text-lg sm:text-2xl text-[#F6F1E7] tracking-[0.12em] drop-shadow-md">
          Where Architectural Permanence Lives
        </span>

        <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E0B08]/75 border border-[#D4AF6A]/45 backdrop-blur-md text-[10px] sm:text-xs text-[#F2DB9F] uppercase tracking-[0.24em]">
          <Sparkles className="w-3 h-3 text-[#D4AF6A]" />
          <span>Mumbai · Delhi NCR · Bengaluru · Hyderabad · Goa</span>
        </div>
      </div>

      {/* LEFT GRAND BRONZE ARCHITECTURAL DOOR */}
      <div
        className="absolute top-0 left-0 bottom-0 w-1/2 z-30 will-change-transform transition-transform duration-[1450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformOrigin: 'left center',
          transform: doorsOpen ? 'rotateY(-104deg) translateZ(2px)' : 'rotateY(0deg)',
          background:
            'linear-gradient(135deg, #17120E 0%, #0E0B09 42%, #1C1510 78%, #0C0907 100%)',
          boxShadow: 'inset -30px 0 80px rgba(0,0,0,0.88), inset -1px 0 0 rgba(242,219,159,0.55)'
        }}
      >
        {/* Subtle Architectural Fluted Brushed Grain */}
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(212,175,106,0.08) 0px, rgba(212,175,106,0.08) 1px, transparent 1px, transparent 28px)'
          }}
        />
        {/* Recessed Art Deco Brass Panel Frames */}
        <div className="absolute inset-y-8 left-6 sm:left-12 right-5 sm:right-8 border border-[#D4AF6A]/35 pointer-events-none">
          <div className="absolute inset-3 sm:inset-5 border border-[#D4AF6A]/20" />
          <div className="hidden sm:block absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF6A]/25 to-transparent" />
        </div>
        {/* Ornate Tall Vertical Brass Pull Handle */}
        <div
          className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-7 w-2 sm:w-2.5 h-36 sm:h-52 rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, #9A7432 0%, #FFF1C9 45%, #D4AF6A 68%, #7F5E24 100%)',
            boxShadow: '0 0 22px rgba(212,175,106,0.45), -4px 6px 14px rgba(0,0,0,0.7)'
          }}
        />
        {/* Split Left Half of Center Brass Crest */}
        <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 right-0 w-16 h-32 items-center justify-end overflow-hidden pointer-events-none">
          <div className="w-32 h-32 rounded-full border-2 border-[#D4AF6A]/70 bg-[#120E0B]/95 flex items-center justify-center translate-x-1/2 shadow-[0_0_30px_rgba(212,175,106,0.3)]">
            <span className="font-cinzel text-3xl text-[#F2DB9F] font-bold tracking-widest">V</span>
          </div>
        </div>
      </div>

      {/* RIGHT GRAND BRONZE ARCHITECTURAL DOOR */}
      <div
        className="absolute top-0 right-0 bottom-0 w-1/2 z-30 will-change-transform transition-transform duration-[1450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformOrigin: 'right center',
          transform: doorsOpen ? 'rotateY(104deg) translateZ(2px)' : 'rotateY(0deg)',
          background:
            'linear-gradient(225deg, #17120E 0%, #0E0B09 42%, #1C1510 78%, #0C0907 100%)',
          boxShadow: 'inset 30px 0 80px rgba(0,0,0,0.88), inset 1px 0 0 rgba(242,219,159,0.55)'
        }}
      >
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(212,175,106,0.08) 0px, rgba(212,175,106,0.08) 1px, transparent 1px, transparent 28px)'
          }}
        />
        <div className="absolute inset-y-8 right-6 sm:right-12 left-5 sm:left-8 border border-[#D4AF6A]/35 pointer-events-none">
          <div className="absolute inset-3 sm:inset-5 border border-[#D4AF6A]/20" />
          <div className="hidden sm:block absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF6A]/25 to-transparent" />
        </div>
        <div
          className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-7 w-2 sm:w-2.5 h-36 sm:h-52 rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, #9A7432 0%, #FFF1C9 45%, #D4AF6A 68%, #7F5E24 100%)',
            boxShadow: '0 0 22px rgba(212,175,106,0.45), 4px 6px 14px rgba(0,0,0,0.7)'
          }}
        />
        <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 left-0 w-16 h-32 items-center justify-start overflow-hidden pointer-events-none">
          <div className="w-32 h-32 rounded-full border-2 border-[#D4AF6A]/70 bg-[#120E0B]/95 flex items-center justify-center -translate-x-1/2 shadow-[0_0_30px_rgba(212,175,106,0.3)]">
            <span className="font-cinzel text-3xl text-[#F2DB9F] font-bold tracking-widest">E</span>
          </div>
        </div>
      </div>

      {/* RADIANT GOLDEN LIGHT SHAFT SPLITTING THE CENTER SEAM */}
      {!doorsOpen && (
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex items-center justify-center">
          <div
            className="w-[3px] h-full transition-all duration-700"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, #FFF3CC 30%, #F2DB9F 50%, #FFF3CC 70%, transparent 100%)',
              opacity: isIlluminated ? 1 : 0.28,
              boxShadow: isIlluminated
                ? '0 0 38px 8px rgba(242,219,159,0.85), 0 0 90px 24px rgba(212,175,106,0.5)'
                : '0 0 12px 1px rgba(212,175,106,0.35)'
            }}
          />
        </div>
      )}

      {/* Bottom Enter / Skip Trigger */}
      <button
        onClick={handleSkip}
        className="absolute bottom-6 right-5 sm:right-8 z-50 px-5 py-2.5 rounded-full bg-[#120E0B]/85 hover:bg-[#D4AF6A] text-[#F2DB9F] hover:text-[#090807] border border-[#D4AF6A]/55 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] backdrop-blur-md transition-all shadow-2xl flex items-center gap-2 cursor-pointer"
      >
        <span>Enter Residences</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
