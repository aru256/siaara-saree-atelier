import React, { useState, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { REAL_ESTATE_CATEGORIES } from '../data/properties';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function CollectionsRunway() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { setSelectedPropertyType, setSelectedCity } = useStore();

  const [dragStartX, setDragStartX] = useState(null);
  const [dragCurrentX, setDragCurrentX] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleSelectCategory = (filterKey) => {
    setSelectedCity('all');
    setSelectedPropertyType(filterKey);
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  const nextCard = () => setActiveIndex((prev) => (prev + 1) % REAL_ESTATE_CATEGORIES.length);
  const prevCard = () =>
    setActiveIndex((prev) => (prev - 1 + REAL_ESTATE_CATEGORIES.length) % REAL_ESTATE_CATEGORIES.length);

  const handleTouchStart = (e) => {
    setDragStartX(e.touches[0].clientX);
    setDragCurrentX(e.touches[0].clientX);
    setIsDragging(true);
  };
  const handleTouchMove = (e) => {
    if (!isDragging || dragStartX === null) return;
    setDragCurrentX(e.touches[0].clientX);
  };
  const handleTouchEnd = () => {
    if (!isDragging || dragStartX === null || dragCurrentX === null) {
      setIsDragging(false); setDragStartX(null); setDragCurrentX(null); return;
    }
    const deltaX = dragCurrentX - dragStartX;
    if (deltaX < -40) nextCard();
    else if (deltaX > 40) prevCard();
    setIsDragging(false); setDragStartX(null); setDragCurrentX(null);
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setDragStartX(e.clientX); setDragCurrentX(e.clientX); setIsDragging(true);
  };
  const handleMouseMove = (e) => {
    if (!isDragging || dragStartX === null) return;
    setDragCurrentX(e.clientX);
  };
  const handleMouseUp = () => {
    if (!isDragging || dragStartX === null || dragCurrentX === null) {
      setIsDragging(false); setDragStartX(null); setDragCurrentX(null); return;
    }
    const deltaX = dragCurrentX - dragStartX;
    if (deltaX < -45) nextCard();
    else if (deltaX > 45) prevCard();
    setIsDragging(false); setDragStartX(null); setDragCurrentX(null);
  };

  const dragDelta = isDragging && dragStartX !== null && dragCurrentX !== null ? dragCurrentX - dragStartX : 0;
  const dragRatio = Math.max(-1, Math.min(1, dragDelta / 320));

  return (
    <section id="categories" className="relative overflow-hidden border-t border-[#D4AF6A]/15 py-24 sm:py-32 bg-[#080706]">
      {/* Full-Bleed Architectural Interior Photo Backdrop */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/95 via-[#0B0907]/82 to-[#080706]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Serene Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 text-left">
          <div>
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF6A] font-medium block mb-3">
              Curated Formats
            </span>
            <h2 className="font-cormorant text-4xl sm:text-6xl font-light text-[#F5EFE4] leading-tight">
              Property <span className="font-italiana italic text-gold-shimmer font-normal">Categories</span>
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <span className="font-cinzel text-xs tracking-[0.22em] text-[#F3DEA6]">
              0{activeIndex + 1} <span className="text-[#B2A591]/60">/ 0{REAL_ESTATE_CATEGORIES.length}</span>
            </span>

            <div className="flex items-center gap-2.5">
              <button
                onClick={prevCard}
                className="w-10 h-10 rounded-full border border-[#D4AF6A]/35 text-[#F3DEA6] hover:bg-[#D4AF6A]/15 hover:border-[#F3DEA6] flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous Category"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextCard}
                className="w-10 h-10 rounded-full border border-[#D4AF6A]/35 text-[#F3DEA6] hover:bg-[#D4AF6A]/15 hover:border-[#F3DEA6] flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next Category"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean 3D Cylindrical Curved Carousel */}
        <div
          ref={containerRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative w-full h-[460px] sm:h-[520px] flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing select-none"
          style={{ perspective: '1350px', perspectiveOrigin: 'center center' }}
        >
          {REAL_ESTATE_CATEGORIES.map((cat, i) => {
            let offset = i - activeIndex;
            const total = REAL_ESTATE_CATEGORIES.length;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const effectiveOffset = offset + dragRatio;
            const translateX = effectiveOffset * 76;
            const rotateY = effectiveOffset * -24;
            const translateZ = -Math.abs(effectiveOffset) * 105;
            const scale = Math.max(0.68, 1 - Math.abs(effectiveOffset) * 0.14);
            const opacity = Math.max(0, 1 - Math.abs(effectiveOffset) * 0.38);
            const zIndex = Math.round(25 - Math.abs(effectiveOffset) * 10);
            const isCenter = Math.abs(effectiveOffset) < 0.35;

            return (
              <div
                key={cat.title}
                onClick={() => {
                  if (offset === 1) nextCard();
                  else if (offset === -1) prevCard();
                  else if (isCenter) handleSelectCategory(cat.filterKey);
                }}
                style={{
                  transform: `translate3d(calc(-50% + ${translateX}%), 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transformStyle: 'preserve-3d',
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.55s ease',
                  willChange: 'transform, opacity'
                }}
                className="absolute left-1/2 top-0 bottom-0 w-[84%] sm:w-[440px] max-w-[460px] h-full cursor-pointer group"
              >
                <div
                  className={`relative w-full h-full rounded-[26px] overflow-hidden border transition-colors duration-500 ${
                    isCenter
                      ? 'border-[#D4AF6A]/45 shadow-[0_32px_90px_rgba(0,0,0,0.88)]'
                      : 'border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.7)]'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                    loading="lazy"
                  />

                  {/* Subtle Editorial Bottom Scrim Only — Unblemished Photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/92 via-[#080706]/24 to-transparent pointer-events-none" />

                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-left flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#F3DEA6]/80 font-medium">
                      0{i + 1} &nbsp;·&nbsp; {cat.locationTag}
                    </span>
                    <h3 className="font-cormorant text-3xl sm:text-4xl font-light text-[#F5EFE4] leading-tight">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#DCD2C2]/85 font-light line-clamp-1">
                      {cat.subtitle}
                    </p>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#F3DEA6] border-b border-[#D4AF6A]/40 pb-1 group-hover:border-[#F3DEA6] transition-colors">
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Whisper Swipe Cue */}
        <p className="text-center text-[10px] uppercase tracking-[0.28em] text-[#B2A591]/75 mt-10">
          Swipe or tap to rotate
        </p>
      </div>
    </section>
  );
}
