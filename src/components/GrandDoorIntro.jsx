import React, { useState, useEffect } from 'react';
import { optImg } from '../utils/image';

const INTRO_HERO_IMG = optImg(
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
  1280,
  74
);

/**
 * Rich, Featherweight Architectural Photo Opening.
 * Both halves use object-center so the twilight photo splits seamlessly
 * down the exact golden center seam. 60fps translate3d, instant skip.
 */
export default function GrandDoorIntro({ isOpen, onComplete }) {
  const [phase, setPhase] = useState('closed'); // 'closed' -> 'seam' -> 'parting' -> 'done'

  useEffect(() => {
    if (!isOpen) return;

    const t1 = setTimeout(() => setPhase('seam'), 260);
    const t2 = setTimeout(() => setPhase('parting'), 1120);
    const t3 = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2350);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isOpen, onComplete]);

  if (!isOpen || phase === 'done') return null;

  const isSeamLit = phase === 'seam' || phase === 'parting';
  const isParting = phase === 'parting';

  const handleSkip = (e) => {
    e.stopPropagation();
    setPhase('done');
    onComplete?.();
  };

  return (
    <div
      onClick={handleSkip}
      role="dialog"
      aria-label="Vyara Estates Opening"
      className={`fixed inset-0 z-[9999] overflow-hidden cursor-pointer select-none ${
        isParting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Left Warm Bronze Architectural Curtain */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden will-change-transform transition-transform ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transitionDuration: '1100ms',
          transform: isParting ? 'translate3d(-100%, 0, 0)' : 'translate3d(0, 0, 0)',
          background: 'linear-gradient(155deg, #241A12 0%, #140F0B 52%, #20160F 100%)',
          borderRight: '1px solid rgba(212, 175, 106, 0.30)'
        }}
      >
        <img
          src={INTRO_HERO_IMG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-[200%] max-w-none h-full object-cover object-center opacity-45 pointer-events-none"
          style={{ left: '0%' }}
          decoding="async"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(164,122,58,0.20) 0%, rgba(20,15,11,0.62) 55%, rgba(16,12,8,0.84) 100%)'
          }}
        />
        <div className="absolute inset-y-6 sm:inset-y-10 left-4 sm:left-10 right-3 sm:right-6 border border-[#D4AF6A]/30 pointer-events-none" />
      </div>

      {/* Right Warm Bronze Architectural Curtain */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden will-change-transform transition-transform ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transitionDuration: '1100ms',
          transform: isParting ? 'translate3d(100%, 0, 0)' : 'translate3d(0, 0, 0)',
          background: 'linear-gradient(205deg, #241A12 0%, #140F0B 52%, #20160F 100%)',
          borderLeft: '1px solid rgba(212, 175, 106, 0.30)'
        }}
      >
        <img
          src={INTRO_HERO_IMG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-[200%] max-w-none h-full object-cover object-center opacity-45 pointer-events-none"
          style={{ left: '-100%' }}
          decoding="async"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(225deg, rgba(164,122,58,0.20) 0%, rgba(20,15,11,0.62) 55%, rgba(16,12,8,0.84) 100%)'
          }}
        />
        <div className="absolute inset-y-6 sm:inset-y-10 right-4 sm:right-10 left-3 sm:left-6 border border-[#D4AF6A]/30 pointer-events-none" />
      </div>

      {/* Luminous Warm Champagne Center Seam (Softened Behind Emblem & Text) */}
      <div
        className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] z-10 pointer-events-none transition-opacity ${
          isParting ? 'opacity-0 duration-150' : isSeamLit ? 'opacity-50 duration-300' : 'opacity-0 duration-200'
        }`}
        style={{
          background: 'linear-gradient(180deg, transparent 6%, #F4DFA8 26%, transparent 40%, transparent 60%, #F4DFA8 74%, transparent 94%)'
        }}
      />

      {/* Centered Warm Gold Emblem & Wordmark (Crisp Fast Reveal Above Curtain Seam) */}
      <div
        className={`absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none transition-all duration-300 ease-out ${
          isParting ? 'opacity-0 scale-105' : isSeamLit ? 'opacity-100 scale-100' : 'opacity-0 translate-y-1'
        }`}
      >
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#18120C] border border-[#D4AF6A]/70 flex items-center justify-center mb-5 shadow-[0_12px_36px_rgba(0,0,0,0.65)]">
          <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
            <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" stroke="#D4AF6A" strokeWidth="1.6" />
            <path d="M32 18L40 32V45H24V32L32 18Z" stroke="#F7F3EC" strokeWidth="1.4" />
            <line x1="32" y1="18" x2="32" y2="45" stroke="#D4AF6A" strokeWidth="1" />
          </svg>
        </div>

        <span
          className="font-cinzel text-xl sm:text-4xl font-medium tracking-[0.2em] sm:tracking-[0.28em] pl-[0.2em] sm:pl-[0.28em]"
          style={{
            background: 'linear-gradient(135deg, #FFF5DC 0%, #DFBC78 52%, #B98E45 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          VYARA ESTATES
        </span>

        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent my-3.5" />

        <span className="font-cormorant italic text-lg sm:text-2xl text-[#F7F3EC] tracking-[0.06em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
          Private Architectural Residences
        </span>
      </div>

      {/* Subtle Skip Control */}
      <button
        type="button"
        onClick={handleSkip}
        className={`absolute bottom-7 right-6 sm:right-10 z-30 min-h-[44px] px-4 inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-[#F4DFA8] hover:text-white border-b border-[#D4AF6A]/50 transition-opacity duration-300 cursor-pointer ${
          isParting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Skip →
      </button>
    </div>
  );
}
