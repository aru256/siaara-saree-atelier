import React, { useState, useEffect } from 'react';

/**
 * Featherweight, 60fps Silk Curtain Architectural Intro.
 * Hardware-composited translateX only — no 3D perspective lag, no giant shadows,
 * instant Skip/tap response on mobile & desktop (~2.2s total).
 */
export default function GrandDoorIntro({ isOpen, onComplete }) {
  // 'closed' -> 'parting' -> 'done'
  const [phase, setPhase] = useState('closed');

  useEffect(() => {
    if (!isOpen) return;

    setPhase('closed');
    const t1 = setTimeout(() => setPhase('parting'), 850);
    const t2 = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2050);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isOpen, onComplete]);

  if (!isOpen || phase === 'done') return null;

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
      {/* Left Travertine-Obsidian Curtain Panel */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-[#161310] will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)] border-r border-[#C9A769]/30"
        style={{ transform: isParting ? 'translate3d(-100%, 0, 0)' : 'translate3d(0, 0, 0)' }}
      />

      {/* Right Travertine-Obsidian Curtain Panel */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-[#161310] will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.77,0,0.175,1)] border-l border-[#C9A769]/30"
        style={{ transform: isParting ? 'translate3d(100%, 0, 0)' : 'translate3d(0, 0, 0)' }}
      />

      {/* Centered Minimal Architectural Emblem & Wordmark */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${
          isParting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <svg viewBox="0 0 64 64" className="w-12 h-12 sm:w-14 sm:h-14 mb-5" fill="none" aria-hidden="true">
          <polygon
            points="32,4 56,18 56,46 32,60 8,46 8,18"
            stroke="#C9A769"
            strokeWidth="1.4"
          />
          <path d="M32 16L41 32V46H23V32L32 16Z" stroke="#F7F3EC" strokeWidth="1.2" />
          <line x1="32" y1="16" x2="32" y2="46" stroke="#C9A769" strokeWidth="0.9" />
        </svg>

        <span className="font-cinzel text-xl sm:text-3xl tracking-[0.28em] text-[#F7F3EC] pl-[0.28em]">
          VYARA ESTATES
        </span>

        <span className="mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#C9A769]">
          Private Residences
        </span>
      </div>

      {/* Instant Skip Pill */}
      <button
        type="button"
        onClick={handleSkip}
        className={`absolute bottom-7 right-6 sm:right-10 min-h-[44px] px-4 inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC]/75 hover:text-[#F7F3EC] transition-opacity duration-300 cursor-pointer ${
          isParting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Skip →
      </button>
    </div>
  );
}
