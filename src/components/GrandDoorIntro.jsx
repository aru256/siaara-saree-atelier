import React, { useState, useEffect } from 'react';

const MOTES = [
  { left: '16%', top: '28%', size: 3.5, delay: '0s', dur: '6s' },
  { left: '29%', top: '66%', size: 2.5, delay: '0.8s', dur: '7s' },
  { left: '41%', top: '34%', size: 4, delay: '1.1s', dur: '5.5s' },
  { left: '54%', top: '72%', size: 3, delay: '0.3s', dur: '6.8s' },
  { left: '66%', top: '24%', size: 3.5, delay: '1.5s', dur: '6.2s' },
  { left: '78%', top: '60%', size: 4.5, delay: '0.6s', dur: '7.4s' },
  { left: '86%', top: '38%', size: 2.5, delay: '1.8s', dur: '5.8s' },
  { left: '24%', top: '48%', size: 2.5, delay: '1.3s', dur: '6.5s' }
];

export default function GrandDoorIntro({ isOpen, onComplete }) {
  // 'sealed' -> 'unlocking' -> 'opening' -> 'revealed' -> 'entering'
  const [stage, setStage] = useState('sealed');

  useEffect(() => {
    if (!isOpen) return;

    setStage('sealed');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = setTimeout(() => setStage('unlocking'), 350);
    const t2 = setTimeout(() => setStage('opening'), 1150);
    const t3 = setTimeout(() => setStage('revealed'), 1850);
    const t4 = setTimeout(() => setStage('entering'), 4150);
    const t5 = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    }, 5050);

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

  const isUnlocking = stage === 'unlocking' || stage === 'opening' || stage === 'revealed' || stage === 'entering';
  const doorsOpen = stage === 'opening' || stage === 'revealed' || stage === 'entering';
  const showCrest = stage === 'revealed' || stage === 'entering';
  const isEntering = stage === 'entering';

  const handleEnterNow = () => {
    document.body.style.overflow = '';
    onComplete?.();
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] w-full h-[100dvh] overflow-hidden bg-[#080706] flex items-center justify-center transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isEntering ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto'
      }`}
      style={{ perspective: '2200px' }}
    >
      {/* 1. REVEALED ARCHITECTURAL SANCTUARY BACKDROP (Dusk Infinity-Pool Estate) */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=90"
          alt="Vyara Estates Dusk Residence"
          className={`w-full h-full object-cover object-center transition-transform duration-[4800ms] ease-out ${
            doorsOpen ? 'scale-100 brightness-[0.76]' : 'scale-[1.16] brightness-[0.38]'
          }`}
        />

        {/* Warm Volumetric Sunset Shafts Through the Threshold */}
        <div
          className="absolute inset-0 transition-opacity duration-[1600ms]"
          style={{
            opacity: doorsOpen ? 1 : 0,
            background:
              'radial-gradient(ellipse 68% 60% at 50% 48%, rgba(243,222,166,0.30) 0%, rgba(24,18,13,0.42) 52%, rgba(8,7,6,0.92) 100%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/92 via-transparent to-[#080706]/78" />

        {/* Subtle Architectural Portal Frame Inside Threshold */}
        <div
          className={`absolute inset-6 sm:inset-10 border border-[#D4AF6A]/28 pointer-events-none transition-opacity duration-[1400ms] ${
            doorsOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Ambient Floating Golden Light Motes */}
        {doorsOpen &&
          MOTES.map((m, i) => (
            <span
              key={i}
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

      {/* 2. ENGRAVED ARCHITECTURAL BRAND CREST (Draws Itself in Gold) */}
      <div
        className={`relative z-20 px-6 flex flex-col items-center text-center transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showCrest
            ? isEntering
              ? 'opacity-0 -translate-y-8 scale-105'
              : 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-5 scale-95 pointer-events-none'
        }`}
      >
        {/* Self-Drawing Geometric Spire Emblem */}
        <div className="relative mb-6 flex items-center justify-center">
          <div className="absolute inset-0 bg-[#D4AF6A]/28 blur-3xl rounded-full scale-150 pointer-events-none" />
          <svg
            viewBox="0 0 120 120"
            className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_0_28px_rgba(243,222,166,0.5)]"
            fill="none"
          >
            <polygon
              points="60,8 106,34 106,86 60,112 14,86 14,34"
              stroke="url(#introGold)"
              strokeWidth="1.6"
              fill="rgba(10,8,7,0.55)"
              className={showCrest ? 'svg-draw-line' : ''}
            />
            <polygon
              points="60,18 96,39 96,81 60,102 24,81 24,39"
              stroke="url(#introGold)"
              strokeWidth="0.7"
              strokeOpacity="0.6"
              className={showCrest ? 'svg-draw-line' : ''}
            />
            <path
              d="M60 30L75 58V82H45V58L60 30Z"
              stroke="url(#introGold)"
              strokeWidth="1.7"
              fill="rgba(212,175,106,0.08)"
              className={showCrest ? 'svg-draw-line' : ''}
            />
            <line x1="60" y1="30" x2="60" y2="82" stroke="#F3DEA6" strokeWidth="1" />
            <line x1="36" y1="82" x2="84" y2="82" stroke="#D4AF6A" strokeWidth="1.6" />
            <defs>
              <linearGradient id="introGold" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF5D8" />
                <stop offset="0.5" stopColor="#D4AF6A" />
                <stop offset="1" stopColor="#8F6B28" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[0.32em] text-gold-shimmer pl-[0.32em] drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">
          VYARA ESTATES
        </h1>

        <div
          className={`h-[1px] my-5 bg-gradient-to-r from-transparent via-[#F3DEA6] to-transparent transition-all duration-[1200ms] ease-out ${
            showCrest ? 'w-44 sm:w-72 opacity-100' : 'w-0 opacity-0'
          }`}
        />

        <span className="font-italiana italic text-xl sm:text-2xl text-[#F5EFE4] tracking-[0.14em] drop-shadow">
          Private Architectural Residences
        </span>

        <span className="mt-4 text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#F3DEA6]/80 font-light">
          Mumbai &nbsp;·&nbsp; Delhi NCR &nbsp;·&nbsp; Bengaluru &nbsp;·&nbsp; Goa
        </span>
      </div>

      {/* 3. LEFT MONOLITHIC BRONZE-OBSIDIAN ARCHITECTURAL DOOR */}
      <div
        className="absolute top-0 left-0 bottom-0 w-1/2 z-30 will-change-transform transition-transform duration-[1650ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformOrigin: 'left center',
          transform: doorsOpen ? 'rotateY(-108deg) translateZ(2px)' : 'rotateY(0deg)',
          background: 'linear-gradient(130deg, #1A1410 0%, #0E0B09 45%, #1D1610 82%, #0B0907 100%)',
          boxShadow: 'inset -32px 0 85px rgba(0,0,0,0.9), inset -1px 0 0 rgba(243,222,166,0.52)'
        }}
      >
        {/* Fluted Vertical Walnut-Bronze Grain */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(212,175,106,0.09) 0px, rgba(212,175,106,0.09) 1px, transparent 1px, transparent 22px)'
          }}
        />
        {/* Recessed Double Brass Inlay Frames */}
        <div className="absolute inset-y-8 sm:inset-y-12 left-6 sm:left-14 right-5 sm:right-10 border border-[#D4AF6A]/35 pointer-events-none">
          <div className="absolute inset-3 sm:inset-6 border border-[#D4AF6A]/18" />
          {/* Curved Top Arch Ornament */}
          <div className="hidden sm:block absolute top-6 left-12 right-12 h-24 rounded-t-full border-t border-x border-[#D4AF6A]/22" />
        </div>
        {/* Sculpted Vertical Brushed-Brass Door Bar */}
        <div
          className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-8 w-[6px] sm:w-[8px] h-40 sm:h-56 rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, #7A5A22 0%, #FFF4D4 42%, #D4AF6A 68%, #6D4F1D 100%)',
            boxShadow: '0 0 24px rgba(212,175,106,0.45), -4px 8px 16px rgba(0,0,0,0.75)'
          }}
        />
        {/* Left Half of Split Center Seal */}
        <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 right-0 w-20 h-40 items-center justify-end overflow-hidden pointer-events-none">
          <div
            className={`w-36 h-36 rounded-full border border-[#D4AF6A]/75 bg-[#0F0C09]/95 flex items-center justify-center translate-x-1/2 transition-all duration-700 ${
              isUnlocking ? 'shadow-[0_0_40px_rgba(243,222,166,0.45)] border-[#F3DEA6]' : ''
            }`}
          >
            <span className="font-cinzel text-3xl text-[#F3DEA6] font-normal tracking-widest -translate-x-5">V</span>
          </div>
        </div>
      </div>

      {/* 4. RIGHT MONOLITHIC BRONZE-OBSIDIAN ARCHITECTURAL DOOR */}
      <div
        className="absolute top-0 right-0 bottom-0 w-1/2 z-30 will-change-transform transition-transform duration-[1650ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformOrigin: 'right center',
          transform: doorsOpen ? 'rotateY(108deg) translateZ(2px)' : 'rotateY(0deg)',
          background: 'linear-gradient(230deg, #1A1410 0%, #0E0B09 45%, #1D1610 82%, #0B0907 100%)',
          boxShadow: 'inset 32px 0 85px rgba(0,0,0,0.9), inset 1px 0 0 rgba(243,222,166,0.52)'
        }}
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(212,175,106,0.09) 0px, rgba(212,175,106,0.09) 1px, transparent 1px, transparent 22px)'
          }}
        />
        <div className="absolute inset-y-8 sm:inset-y-12 right-6 sm:right-14 left-5 sm:left-10 border border-[#D4AF6A]/35 pointer-events-none">
          <div className="absolute inset-3 sm:inset-6 border border-[#D4AF6A]/18" />
          <div className="hidden sm:block absolute top-6 left-12 right-12 h-24 rounded-t-full border-t border-x border-[#D4AF6A]/22" />
        </div>
        <div
          className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-8 w-[6px] sm:w-[8px] h-40 sm:h-56 rounded-full pointer-events-none"
          style={{
            background: 'linear-gradient(180deg, #7A5A22 0%, #FFF4D4 42%, #D4AF6A 68%, #6D4F1D 100%)',
            boxShadow: '0 0 24px rgba(212,175,106,0.45), 4px 8px 16px rgba(0,0,0,0.75)'
          }}
        />
        <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 left-0 w-20 h-40 items-center justify-start overflow-hidden pointer-events-none">
          <div
            className={`w-36 h-36 rounded-full border border-[#D4AF6A]/75 bg-[#0F0C09]/95 flex items-center justify-center -translate-x-1/2 transition-all duration-700 ${
              isUnlocking ? 'shadow-[0_0_40px_rgba(243,222,166,0.45)] border-[#F3DEA6]' : ''
            }`}
          >
            <span className="font-cinzel text-3xl text-[#F3DEA6] font-normal tracking-widest translate-x-5">E</span>
          </div>
        </div>
      </div>

      {/* 5. CENTER GOLDEN LIGHT SHAFT + HORIZONTAL LOCKING HAIRLINE + APERTURE RING */}
      {!doorsOpen && (
        <>
          <div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F3DEA6]/55 z-40 pointer-events-none transition-all duration-[900ms] ease-out ${
              isUnlocking ? 'w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] opacity-0 scale-110' : 'w-28 h-28 opacity-0 scale-75'
            }`}
            style={{
              opacity: isUnlocking ? 0.35 : 0,
              boxShadow: isUnlocking ? '0 0 60px rgba(243,222,166,0.35)' : 'none'
            }}
          />
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex items-center justify-center">
            <div
              className="h-full transition-all duration-700 ease-out"
              style={{
                width: isUnlocking ? '4px' : '1px',
                background:
                  'linear-gradient(180deg, transparent 0%, #FFF5D8 28%, #F3DEA6 50%, #FFF5D8 72%, transparent 100%)',
                opacity: isUnlocking ? 1 : 0.35,
                boxShadow: isUnlocking
                  ? '0 0 42px 10px rgba(243,222,166,0.9), 0 0 110px 30px rgba(212,175,106,0.55)'
                  : '0 0 12px 1px rgba(212,175,106,0.3)'
              }}
            />
          </div>
          <div
            className={`absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-[1px] z-40 pointer-events-none bg-gradient-to-r from-transparent via-[#F3DEA6] to-transparent transition-all duration-700 ${
              isUnlocking ? 'w-[70vw] sm:w-[46vw] opacity-90' : 'w-0 opacity-0'
            }`}
          />
        </>
      )}

      {/* Quiet Corner Skip Control */}
      <button
        onClick={handleEnterNow}
        className="absolute bottom-7 right-6 sm:right-10 z-50 text-[10px] uppercase tracking-[0.28em] text-[#F3DEA6]/80 hover:text-white border-b border-[#D4AF6A]/45 hover:border-[#F3DEA6] pb-1 transition-all cursor-pointer"
      >
        Skip →
      </button>
    </div>
  );
}
