import React, { useState, useEffect, useRef } from 'react';
import { REAL_ESTATE_HERO_SLIDES } from '../data/properties';
import { useStore } from '../context/StoreContext';
import {
  Sparkles, ArrowRight, Calendar, ChevronLeft, ChevronRight,
  Search, MapPin, Building2, ChevronsDown
} from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroCity, setHeroCity] = useState('all');
  const [heroType, setHeroType] = useState('all');
  const { openPropertyPage, setSelectedCity, setSelectedPropertyType, navigatePage } = useStore();

  const touchStartXRef = useRef(0);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHoveredRef.current) {
        setCurrentSlide((prev) => (prev + 1) % REAL_ESTATE_HERO_SLIDES.length);
      }
    }, 5800);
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

  const handleHeroSearch = (e) => {
    e.preventDefault();
    setSelectedCity(heroCity);
    setSelectedPropertyType(heroType);
    const el = document.getElementById('properties');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentSlideData = REAL_ESTATE_HERO_SLIDES[currentSlide];

  return (
    <section
      id="home"
      className="relative min-h-[84vh] lg:min-h-[88vh] w-full overflow-hidden bg-[#090807] flex flex-col justify-between"
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Architectural Slideshow with Cinematic Ken Burns Motion */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        {REAL_ESTATE_HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-[2]' : 'opacity-0 z-[1]'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover object-center filter brightness-[0.82] contrast-[1.06] ${
                  isActive ? 'animate-ken-burns' : ''
                }`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );
        })}
      </div>

      {/* Multi-Layer Atmospheric Architectural Scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090807]/90 via-[#090807]/48 to-[#090807]/15 pointer-events-none z-[3]" />
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#090807] via-[#090807]/60 to-transparent pointer-events-none z-[3]" />
      <div className="absolute inset-0 arch-grid-overlay opacity-40 pointer-events-none z-[3]" />

      {/* Slide Controls */}
      <button
        onClick={prevSlide}
        className="hidden sm:flex absolute left-5 lg:left-7 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#120E0B]/70 hover:bg-[#D4AF6A] text-[#F2DB9F] hover:text-[#090807] border border-[#D4AF6A]/45 backdrop-blur-xl items-center justify-center transition-all z-20 shadow-2xl cursor-pointer"
        aria-label="Previous Residence"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="hidden sm:flex absolute right-5 lg:right-7 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#120E0B]/70 hover:bg-[#D4AF6A] text-[#F2DB9F] hover:text-[#090807] border border-[#D4AF6A]/45 backdrop-blur-xl items-center justify-center transition-all z-20 shadow-2xl cursor-pointer"
        aria-label="Next Residence"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20 flex-1 flex flex-col justify-between gap-10 text-left">
        <div className="max-w-3xl space-y-5 my-auto animate-fade-up">
          {/* Live Featured Residence Chip */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14100C]/75 backdrop-blur-xl text-[#F2DB9F] border border-[#D4AF6A]/50 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>
              {currentSlideData.badge} · {currentSlideData.priceDisplay}
            </span>
          </div>

          <h1 className="font-cormorant text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#F6F1E7] leading-[1.02] drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">
            Private Trophy Estates, <br />
            <span className="font-italiana italic text-gold-shimmer font-normal">
              Architectural Permanence.
            </span>
          </h1>

          <p className="font-sans text-[#DFD6C7] text-xs sm:text-sm lg:text-base leading-relaxed max-w-xl font-light drop-shadow">
            Confidential acquisition of sea-facing penthouses, golf-course condominiums, and coastal acreage across <strong>Mumbai</strong>, <strong>Delhi NCR</strong>, <strong>Bengaluru</strong>, <strong>Hyderabad</strong>, and <strong>Goa</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              onClick={() => openPropertyPage(currentSlideData.propertyId)}
              className="btn-luxury-primary !py-3 !px-7 !text-xs shadow-2xl"
            >
              <span>Inspect {currentSlideData.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigatePage('contact')}
              className="btn-luxury-outline !py-3 !px-6 !text-xs"
            >
              <Calendar className="w-4 h-4 text-[#D4AF6A]" />
              <span>Schedule Private Viewing</span>
            </button>
          </div>

          {/* Sovereign Metrics Bar */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-md pt-6 border-t border-[#D4AF6A]/25">
            <div>
              <span className="font-cormorant text-2xl sm:text-3xl font-bold text-[#F2DB9F] block leading-none">₹18K Cr+</span>
              <span className="text-[10px] text-[#B9AE9C] uppercase tracking-widest mt-1 block">Mandate Volume</span>
            </div>
            <div>
              <span className="font-cormorant text-2xl sm:text-3xl font-bold text-[#F2DB9F] block leading-none">36-Pt</span>
              <span className="text-[10px] text-[#B9AE9C] uppercase tracking-widest mt-1 block">RERA Legal Audit</span>
            </div>
            <div>
              <span className="font-cormorant text-2xl sm:text-3xl font-bold text-[#F2DB9F] block leading-none">8 Hubs</span>
              <span className="text-[10px] text-[#B9AE9C] uppercase tracking-widest mt-1 block">Luxury Corridors</span>
            </div>
          </div>
        </div>

        {/* Bottom Dock: Smoked Glass Quick Finder + Slide Indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pt-4">
          <form
            onSubmit={handleHeroSearch}
            className="w-full lg:max-w-3xl obsidian-glass p-2.5 sm:p-3 rounded-2xl grid grid-cols-1 sm:grid-cols-12 gap-2.5"
          >
            <div className="sm:col-span-4 relative flex items-center">
              <MapPin className="w-4 h-4 text-[#D4AF6A] absolute left-3.5 pointer-events-none z-10" />
              <select
                value={heroCity}
                onChange={(e) => setHeroCity(e.target.value)}
                style={{ paddingLeft: '2.65rem' }}
                className="w-full !py-2.5 !pr-8 rounded-xl bg-[#0D0A08]/90 border border-[#D4AF6A]/35 text-xs font-semibold text-[#F6F1E7]"
                aria-label="Filter by City"
              >
                <option value="all">All Indian Corridors</option>
                <option value="Mumbai">Mumbai & Alibaug</option>
                <option value="Delhi">Delhi NCR & Gurgaon</option>
                <option value="Bengaluru">Bengaluru CBD</option>
                <option value="Hyderabad">Hyderabad Jubilee Hills</option>
                <option value="Pune">Pune Koregaon Park</option>
                <option value="Chennai">Chennai Boat Club</option>
                <option value="Kolkata">Kolkata Chowringhee</option>
                <option value="Goa">Goa Assagao</option>
              </select>
            </div>

            <div className="sm:col-span-4 relative flex items-center">
              <Building2 className="w-4 h-4 text-[#D4AF6A] absolute left-3.5 pointer-events-none z-10" />
              <select
                value={heroType}
                onChange={(e) => setHeroType(e.target.value)}
                style={{ paddingLeft: '2.65rem' }}
                className="w-full !py-2.5 !pr-8 rounded-xl bg-[#0D0A08]/90 border border-[#D4AF6A]/35 text-xs font-semibold text-[#F6F1E7]"
                aria-label="Filter by Property Type"
              >
                <option value="all">All Asset Classes</option>
                <option value="penthouse">Sky Penthouses</option>
                <option value="villa">Private Villas</option>
                <option value="apartment">Luxury Condominiums</option>
                <option value="farmhouse">Coastal Farmhouses</option>
                <option value="rowHouse">Row Houses</option>
                <option value="commercial">Commercial Suites</option>
                <option value="land">Freehold Land / Plots</option>
              </select>
            </div>

            <button
              type="submit"
              className="sm:col-span-4 btn-luxury-primary !py-2.5 !px-4 !text-xs !rounded-xl"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Find Residences</span>
            </button>
          </form>

          {/* Slide Dots + Scroll Hint */}
          <div className="flex items-center justify-between lg:flex-col lg:items-end gap-2.5">
            <div className="flex items-center gap-1.5 text-xs text-[#F6F1E7] bg-[#120E0B]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D4AF6A]/40">
              <span className="font-cinzel font-bold text-[#F2DB9F]">0{currentSlide + 1}</span>
              <span className="text-[#D4AF6A]">/</span>
              <span className="text-[#B9AE9C]">0{REAL_ESTATE_HERO_SLIDES.length}</span>
            </div>

            <div className="flex items-center gap-2">
              {REAL_ESTATE_HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentSlide ? 'w-8 bg-[#F2DB9F] shadow-[0_0_10px_#D4AF6A]' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Scroll Cue */}
      <button
        onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
        className="hidden lg:flex items-center gap-1.5 absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.28em] text-[#F2DB9F]/75 hover:text-[#F2DB9F] z-20 cursor-pointer"
      >
        <span>Scroll</span>
        <ChevronsDown className="w-3.5 h-3.5 animate-bounce" />
      </button>
    </section>
  );
}
