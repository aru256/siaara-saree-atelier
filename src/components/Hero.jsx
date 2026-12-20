import React, { useState, useEffect, useRef } from 'react';
import { REAL_ESTATE_HERO_SLIDES } from '../data/properties';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartXRef = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % REAL_ESTATE_HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % REAL_ESTATE_HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + REAL_ESTATE_HERO_SLIDES.length) % REAL_ESTATE_HERO_SLIDES.length);

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (e.changedTouches.length === 1) {
      const diff = e.changedTouches[0].clientX - touchStartXRef.current;
      if (Math.abs(diff) > 45) {
        if (diff < 0) nextSlide();
        else prevSlide();
      }
    }
  };

  const activeSlide = REAL_ESTATE_HERO_SLIDES[currentSlide];

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-68px)] w-full overflow-hidden bg-[#080706] flex flex-col justify-end"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Architectural Slideshow with Gentle Ken Burns Motion */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        {REAL_ESTATE_HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-[1200ms] ease-out ${
                isActive ? 'opacity-100 z-[2]' : 'opacity-0 z-[1]'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover object-center brightness-[0.82] ${
                  isActive ? 'animate-ken-burns' : ''
                }`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );
        })}
      </div>

      {/* Serene Gradient Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080706]/82 via-[#080706]/32 to-transparent pointer-events-none z-[3]" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#080706] via-[#080706]/42 to-transparent pointer-events-none z-[3]" />

      {/* Quiet Editorial Title & Single Action */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-12 lg:px-16 pb-14 sm:pb-20 pt-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="max-w-2xl space-y-6 text-left animate-fade-up">
          <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#F3DEA6]/85 font-medium">
            Mumbai &nbsp;·&nbsp; Delhi NCR &nbsp;·&nbsp; Bengaluru &nbsp;·&nbsp; Goa
          </span>

          <h1 className="font-cormorant text-5xl sm:text-7xl lg:text-[5.25rem] font-light tracking-tight text-[#F5EFE4] leading-[0.98]">
            Quiet Architecture. <br />
            <span className="font-italiana italic text-gold-shimmer font-normal">
              Lasting Address.
            </span>
          </h1>

          <p className="font-sans text-[#DCD2C2] text-sm sm:text-base leading-relaxed font-light max-w-lg">
            A private curated gallery of India’s rare penthouses, courtyard villas, and coastal sanctuaries.
          </p>

          <div className="pt-2">
            <button
              onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-editorial-ghost"
            >
              <span>Explore Residences</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D4AF6A]" />
            </button>
          </div>
        </div>

        {/* Quiet Slide Caption & Indicator */}
        <div className="flex flex-col md:items-end gap-4 text-left md:text-right shrink-0">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#B2A591] block">
              {activeSlide.badge}
            </span>
            <p className="font-cormorant text-xl text-[#F5EFE4] italic">
              {activeSlide.title}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-cinzel text-xs tracking-[0.2em] text-[#F3DEA6]">
              0{currentSlide + 1} <span className="text-[#B2A591]/60">/ 0{REAL_ESTATE_HERO_SLIDES.length}</span>
            </span>
            <div className="flex items-center gap-2">
              {REAL_ESTATE_HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-[2px] rounded-full transition-all duration-500 cursor-pointer ${
                    idx === currentSlide ? 'w-9 bg-[#F3DEA6]' : 'w-3 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`View slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
