import React, { useState, useEffect } from 'react';
import { REAL_ESTATE_HERO_SLIDES } from '../data/properties';
import { optImg } from '../utils/image';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const total = REAL_ESTATE_HERO_SLIDES.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % total);
    }, 6500);
    return () => clearInterval(timer);
  }, [total]);

  // Preload next slide seamlessly so transitions never flash
  useEffect(() => {
    const nextIdx = (currentSlide + 1) % total;
    const pre = new Image();
    pre.src = optImg(REAL_ESTATE_HERO_SLIDES[nextIdx].image, 1400, 76);
  }, [currentSlide, total]);

  const slide = REAL_ESTATE_HERO_SLIDES[currentSlide];

  const prev = () => setCurrentSlide((i) => (i - 1 + total) % total);
  const next = () => setCurrentSlide((i) => (i + 1) % total);

  const scrollToResidences = () => {
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative w-full h-[88svh] min-h-[540px] sm:h-[92svh] max-h-[880px] overflow-hidden bg-[#1D1915]"
    >
      {/* Keep single img element mounted + preload next for zero flash */}
      <img
        src={optImg(slide.image, 1400, 76)}
        alt={slide.title}
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
        loading="eager"
        decoding="async"
      />

      {/* Top Gradient for Floating Merged Navbar + Bottom Scrim for Headline */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#14100C]/75 via-[#14100C]/35 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#14100C]/85 via-[#14100C]/30 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-10 pb-8 sm:pb-14 pt-24 flex flex-col justify-end">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl space-y-3 sm:space-y-4 text-left">
            <span className="block text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E6D1A5] font-medium">
              {slide.badge}
            </span>

            <h1 className="font-cormorant text-[2.5rem] sm:text-6xl lg:text-[4.25rem] font-normal text-[#FFFDFA] leading-[1.04]">
              Quiet Architecture.{' '}
              <span className="italic block sm:inline">Lasting Address.</span>
            </h1>

            <p className="text-sm sm:text-[15px] text-[#EFE9DF]/90 leading-relaxed max-w-md">
              A private showcase of India’s rare penthouses, villas, and coastal estates.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToResidences}
                className="btn-outline-light"
              >
                <span>Explore Residences</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Minimal Mobile-Friendly Controls */}
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-4">
            <span className="text-xs font-medium tracking-[0.18em] text-[#EFE9DF]">
              0{currentSlide + 1} / 0{total}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous featured residence"
                className="w-11 h-11 rounded-full bg-[#191613]/45 border border-white/40 text-white hover:bg-white hover:text-[#191613] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next featured residence"
                className="w-11 h-11 rounded-full bg-[#191613]/45 border border-white/40 text-white hover:bg-white hover:text-[#191613] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
