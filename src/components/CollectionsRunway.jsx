import React, { useState, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { REAL_ESTATE_CATEGORIES } from '../data/properties';
import {
  Crown, ChevronLeft, ChevronRight, ArrowRight, ArrowDown, Sparkles, MoveHorizontal
} from 'lucide-react';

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
    const elem = document.getElementById('properties');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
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
    <section id="categories" className="relative overflow-hidden border-t border-[#D4AF6A]/25 py-20 sm:py-28 bg-[#0B0908]">
      {/* FULL-BLEED ARCHITECTURAL INTERIOR PHOTO BACKGROUND */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/95 via-[#0E0B08]/78 to-[#090807]/95 pointer-events-none z-[1]" />
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: 'radial-gradient(circle at 50% 52%, rgba(212,175,106,0.14) 0%, transparent 58%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18130F]/80 backdrop-blur-md text-[#F2DB9F] border border-[#D4AF6A]/45 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-3">
              <Crown className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>3D Curved Runway · Signature Asset Classes</span>
            </div>

            <h2 className="font-cormorant text-4xl sm:text-6xl font-normal text-[#F6F1E7] drop-shadow">
              Explore by <span className="font-italiana italic text-gold-shimmer font-normal">Property Class</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#D8CEC0] mt-2 max-w-xl font-light">
              Swipe horizontally across our illuminated 3D cylindrical showcase to discover India's rarest real estate formats.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full obsidian-glass-soft">
              <span className="font-cinzel text-base font-bold text-[#F2DB9F]">0{activeIndex + 1}</span>
              <span className="text-[#D4AF6A] font-bold">/</span>
              <span className="text-[#B9AE9C] text-xs font-bold">05</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevCard}
                className="w-10 h-10 rounded-full bg-[#17120E]/85 hover:bg-[#D4AF6A] text-[#F2DB9F] hover:text-[#090807] border border-[#D4AF6A]/45 flex items-center justify-center transition-all shadow-lg cursor-pointer"
                aria-label="Previous Category"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextCard}
                className="w-10 h-10 rounded-full bg-[#17120E]/85 hover:bg-[#D4AF6A] text-[#F2DB9F] hover:text-[#090807] border border-[#D4AF6A]/45 flex items-center justify-center transition-all shadow-lg cursor-pointer"
                aria-label="Next Category"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {REAL_ESTATE_CATEGORIES.map((cat, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={cat.title}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 backdrop-blur-md ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F0D69A] to-[#C89E4F] text-[#090807] shadow-[0_0_18px_rgba(212,175,106,0.45)] scale-105'
                    : 'bg-[#171310]/75 hover:bg-[#221B15] text-[#EDE5D6] border border-[#D4AF6A]/30'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#090807]' : 'bg-[#D4AF6A]'}`} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Cylindrical Smoked-Glass Runway Stage */}
        <div
          ref={containerRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative w-full h-[565px] sm:h-[605px] my-4 flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing select-none"
          style={{ perspective: '1350px', perspectiveOrigin: 'center center' }}
        >
          {REAL_ESTATE_CATEGORIES.map((cat, i) => {
            let offset = i - activeIndex;
            const total = REAL_ESTATE_CATEGORIES.length;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const effectiveOffset = offset + dragRatio;
            const translateX = effectiveOffset * 72;
            const rotateY = effectiveOffset * -26;
            const translateZ = -Math.abs(effectiveOffset) * 95;
            const scale = Math.max(0.66, 1 - Math.abs(effectiveOffset) * 0.14);
            const opacity = Math.max(0, 1 - Math.abs(effectiveOffset) * 0.36);
            const zIndex = Math.round(25 - Math.abs(effectiveOffset) * 10);
            const isCenter = Math.abs(effectiveOffset) < 0.35;

            return (
              <div
                key={cat.title}
                onClick={() => {
                  if (offset === 1) nextCard();
                  else if (offset === -1) prevCard();
                }}
                style={{
                  transform: `translate3d(calc(-50% + ${translateX}%), 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transformStyle: 'preserve-3d',
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.52s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.52s ease',
                  willChange: 'transform, opacity'
                }}
                className={`absolute left-1/2 top-0 bottom-0 w-[85%] sm:w-[490px] max-w-[510px] h-full ${
                  isCenter ? 'pointer-events-auto' : 'cursor-pointer'
                }`}
              >
                <div className={`w-full h-full obsidian-card rounded-[30px] overflow-hidden flex flex-col justify-between p-4 sm:p-6 text-left relative ${
                  isCenter ? 'border-[#F2DB9F]/60 shadow-[0_28px_80px_rgba(0,0,0,0.92),0_0_40px_rgba(212,175,106,0.2)]' : ''
                }`}>
                  {/* Glass Reflection Sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#F2DB9F]/[0.05] to-[#FFF4D4]/[0.09] pointer-events-none rounded-[30px]" />

                  {/* Image */}
                  <div
                    className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-2xl shrink-0 cursor-pointer group border border-[#D4AF6A]/25"
                    onClick={() => isCenter && handleSelectCategory(cat.filterKey)}
                  >
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/90 via-black/15 to-transparent pointer-events-none" />

                    <span className="absolute top-3 left-3 bg-[#090807]/85 text-[#F2DB9F] border border-[#D4AF6A]/50 text-[9px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider backdrop-blur-md">
                      {cat.tag}
                    </span>
                    <span className="absolute top-3 right-3 bg-emerald-950/85 text-emerald-200 border border-emerald-400/40 text-[9px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1 backdrop-blur-md">
                      <Sparkles className="w-2.5 h-2.5 text-emerald-300" /> RERA Verified
                    </span>

                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="text-[10px] tracking-widest uppercase font-bold text-[#F2DB9F] block">
                        {cat.locationTag}
                      </span>
                      <p className="text-[11px] text-[#EDE5D6]/90 italic font-light">Flagship Residential Mandates</p>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="py-3 flex-1 flex flex-col justify-between relative z-10">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#D4AF6A] block mb-1">
                        Portfolio 0{i + 1} of 05
                      </span>
                      <h3 className="font-cormorant text-3xl font-bold text-[#F6F1E7] leading-tight">
                        {cat.title}
                      </h3>
                      <span className="font-italiana italic text-[#F2DB9F] text-sm block mt-0.5">
                        {cat.subtitle}
                      </span>
                      <p className="text-xs text-[#D8CEC0] mt-2 line-clamp-2 leading-relaxed font-light">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-3 my-2 border-y border-[#D4AF6A]/20 text-[11px]">
                      <div>
                        <span className="text-[9px] text-[#B9AE9C] uppercase tracking-wider block font-semibold">
                          {cat.metric1Label}
                        </span>
                        <span className="font-bold text-[#F6F1E7]">{cat.metric1Val}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-[#B9AE9C] uppercase tracking-wider block font-semibold">
                          {cat.metric2Label}
                        </span>
                        <span className="font-bold text-[#F2DB9F] font-cormorant text-lg">{cat.metric2Val}</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectCategory(cat.filterKey);
                      }}
                      className="btn-luxury-primary w-full !py-2.5 !text-xs shadow-lg"
                    >
                      <span>Explore {cat.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-[#D8CEC0] mt-2 mb-6">
          <MoveHorizontal className="w-4 h-4 text-[#D4AF6A] animate-pulse" />
          <span className="text-[11px] tracking-wide">Swipe sideways or tap flanking monoliths to rotate portfolio</span>
        </div>

        <div className="w-full mt-4 flex items-center justify-between gap-6">
          <div className="flex-1 bg-white/10 h-1.5 rounded-full overflow-hidden border border-[#D4AF6A]/20">
            <div
              className="bg-gradient-to-r from-[#9A7432] via-[#F2DB9F] to-[#D4AF6A] h-full rounded-full transition-all duration-300 shadow-[0_0_12px_#D4AF6A]"
              style={{ width: `${((activeIndex + 1) / 5) * 100}%` }}
            />
          </div>
          <button
            onClick={() => handleSelectCategory('all')}
            className="btn-luxury-outline !py-2 !px-5 !text-[11px] shrink-0"
          >
            <span>View All Mandates</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#D4AF6A]" />
          </button>
        </div>
      </div>
    </section>
  );
}
