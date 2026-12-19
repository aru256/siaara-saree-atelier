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

  // Touch swipe handlers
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
      setIsDragging(false);
      setDragStartX(null);
      setDragCurrentX(null);
      return;
    }
    const deltaX = dragCurrentX - dragStartX;
    if (deltaX < -40) nextCard();
    else if (deltaX > 40) prevCard();
    setIsDragging(false);
    setDragStartX(null);
    setDragCurrentX(null);
  };

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setDragStartX(e.clientX);
    setDragCurrentX(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || dragStartX === null) return;
    setDragCurrentX(e.clientX);
  };

  const handleMouseUp = () => {
    if (!isDragging || dragStartX === null || dragCurrentX === null) {
      setIsDragging(false);
      setDragStartX(null);
      setDragCurrentX(null);
      return;
    }
    const deltaX = dragCurrentX - dragStartX;
    if (deltaX < -45) nextCard();
    else if (deltaX > 45) prevCard();
    setIsDragging(false);
    setDragStartX(null);
    setDragCurrentX(null);
  };

  const dragDelta = isDragging && dragStartX !== null && dragCurrentX !== null ? dragCurrentX - dragStartX : 0;
  const dragRatio = Math.max(-1, Math.min(1, dragDelta / 320));

  return (
    <section id="categories" className="relative overflow-hidden border-t border-[#C59B51]/20 bg-[#F8F5EE] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#58111A] text-[#E4C58B] border border-[#C59B51]/30 text-xs font-semibold uppercase tracking-wider mb-2.5">
              <Crown className="w-3.5 h-3.5 text-[#C59B51]" />
              <span>3D Curved Portfolio · Architectural Asset Classes</span>
            </div>

            <h2 className="font-cormorant text-4xl sm:text-6xl font-normal text-[#58111A]">
              Explore by <span className="font-italiana italic text-gold-gradient font-normal">Property Class</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#7C2335] mt-1.5 max-w-xl font-light">
              Swipe sideways across our 3D cylindrical runway to rotate through bespoke asset classes.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-[#7C2335]">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EFE8DA]/80 border border-[#C59B51]/30 shadow-sm">
              <span className="font-cinzel text-base font-bold text-[#58111A]">0{activeIndex + 1}</span>
              <span className="text-[#C59B51] font-bold">/</span>
              <span className="text-[#7C2335]/70 text-xs font-bold">05</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={prevCard}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#58111A] hover:text-white text-[#58111A] border border-[#C59B51]/30 flex items-center justify-center transition-all shadow-sm cursor-pointer"
                aria-label="Previous Category"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextCard}
                className="w-10 h-10 rounded-full bg-white hover:bg-[#58111A] hover:text-white text-[#58111A] border border-[#C59B51]/30 flex items-center justify-center transition-all shadow-sm cursor-pointer"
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
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#58111A] text-[#E4C58B] shadow-md border border-[#E4C58B]/40 scale-105'
                    : 'bg-white hover:bg-[#EFE8DA] text-[#58111A] border border-[#C59B51]/25'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#E4C58B]' : 'bg-[#58111A]/40'}`} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Cylindrical Runway Stage */}
        <div
          ref={containerRef}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative w-full h-[560px] sm:h-[600px] my-4 flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing select-none"
          style={{ perspective: '1300px', perspectiveOrigin: 'center center' }}
        >
          {REAL_ESTATE_CATEGORIES.map((cat, i) => {
            let offset = i - activeIndex;
            const total = REAL_ESTATE_CATEGORIES.length;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const effectiveOffset = offset + dragRatio;
            const translateX = effectiveOffset * 72;
            const rotateY = effectiveOffset * -26;
            const translateZ = -Math.abs(effectiveOffset) * 90;
            const scale = Math.max(0.65, 1 - Math.abs(effectiveOffset) * 0.14);
            const opacity = Math.max(0, 1 - Math.abs(effectiveOffset) * 0.38);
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
                    : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease',
                  willChange: 'transform, opacity'
                }}
                className={`absolute left-1/2 top-0 bottom-0 w-[85%] sm:w-[480px] max-w-[500px] h-full ${
                  isCenter ? 'pointer-events-auto shadow-2xl' : 'cursor-pointer hover:opacity-90 shadow-lg'
                }`}
              >
                <div className="w-full h-full bg-[#FAF7F2] border-2 border-[#C59B51]/35 rounded-[30px] overflow-hidden shadow-2xl flex flex-col justify-between p-4 sm:p-6 text-left relative">
                  {/* Visual */}
                  <div
                    className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-md shrink-0 cursor-pointer group"
                    onClick={() => isCenter && handleSelectCategory(cat.filterKey)}
                  >
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B070D]/85 via-black/20 to-transparent pointer-events-none" />

                    <span className="absolute top-3 left-3 bg-[#2B070D]/90 text-[#E4C58B] border border-[#C59B51]/40 text-[9px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider">
                      {cat.tag}
                    </span>

                    <span className="absolute top-3 right-3 bg-white/95 text-[#2B070D] text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-[#C59B51]" /> RERA Verified
                    </span>

                    <div className="absolute bottom-3 left-3 right-3 text-[#F8F5EE]">
                      <span className="text-[10px] tracking-widest uppercase font-bold text-[#E4C58B] block">
                        {cat.locationTag}
                      </span>
                      <p className="text-[11px] text-[#FAF7F2]/90 italic font-light">Flagship Residential Mandates</p>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="py-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C59B51] block mb-1">
                        Portfolio 0{i + 1} of 05
                      </span>
                      <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] leading-tight">
                        {cat.title}
                      </h3>
                      <span className="font-italiana italic text-[#C59B51] text-xs sm:text-sm block mt-0.5">
                        {cat.subtitle}
                      </span>
                      <p className="text-xs text-[#7C2335] mt-2 line-clamp-2 leading-relaxed font-light">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-2.5 my-2 border-y border-[#C59B51]/20 text-[11px]">
                      <div>
                        <span className="text-[9px] text-[#7C2335] uppercase tracking-wider block font-semibold">
                          {cat.metric1Label}
                        </span>
                        <span className="font-bold text-[#58111A]">{cat.metric1Val}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-[#7C2335] uppercase tracking-wider block font-semibold">
                          {cat.metric2Label}
                        </span>
                        <span className="font-bold text-[#C59B51] font-cormorant text-base">{cat.metric2Val}</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectCategory(cat.filterKey);
                      }}
                      className="btn-luxury-primary w-full !py-2.5 !text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md hover:scale-[1.02] transition-transform"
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

        {/* Swipe Hint */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#7C2335] mt-2 mb-6">
          <MoveHorizontal className="w-4 h-4 text-[#C59B51] animate-pulse" />
          <span className="text-[11px] font-medium">Swipe sideways or tap flanking cards to rotate categories</span>
        </div>

        {/* Runway Progress Footer */}
        <div className="w-full mt-4 flex items-center justify-between gap-6">
          <div className="flex-1 bg-[#EFE8DA]/80 h-1.5 rounded-full overflow-hidden border border-[#C59B51]/20">
            <div
              className="bg-gradient-to-r from-[#C59B51] via-[#E4C58B] to-[#C59B51] h-full rounded-full transition-all duration-300"
              style={{ width: `${((activeIndex + 1) / 5) * 100}%` }}
            />
          </div>
          <button
            onClick={() => handleSelectCategory('all')}
            className="btn-luxury-outline !py-2 !px-5 !text-[11px] shrink-0 cursor-pointer"
          >
            <span>View All Mandates</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#C59B51]" />
          </button>
        </div>
      </div>
    </section>
  );
}
