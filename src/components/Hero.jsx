import React, { useState, useEffect, useRef } from 'react';
import { REAL_ESTATE_HERO_SLIDES } from '../data/properties';
import { useStore } from '../context/StoreContext';
import {
  Sparkles, ArrowRight, Calendar, ChevronLeft, ChevronRight,
  Search, MapPin, Building2
} from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroCity, setHeroCity] = useState('all');
  const [heroType, setHeroType] = useState('all');
  const {
    openPropertyPage,
    setSelectedCity,
    setSelectedPropertyType,
    navigatePage
  } = useStore();

  const touchStartXRef = useRef(0);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHoveredRef.current) {
        setCurrentSlide((prev) => (prev + 1) % REAL_ESTATE_HERO_SLIDES.length);
      }
    }, 5500);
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
      className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] w-full overflow-hidden bg-[#2B070D] flex flex-col justify-between"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Architectural Slideshow */}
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
                className="w-full h-full object-cover object-center filter brightness-[0.82] contrast-[1.04]"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );
        })}
      </div>

      {/* Architectural Scrims for Rich Contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2B070D]/92 via-[#2B070D]/60 to-transparent pointer-events-none z-[3]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2B070D]/95 via-[#2B070D]/55 to-transparent pointer-events-none z-[3]" />

      {/* Left / Right Slide Arrows */}
      <button
        onClick={prevSlide}
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2B070D]/75 hover:bg-[#58111A] text-[#E4C58B] hover:text-white border border-[#C59B51]/50 backdrop-blur-md items-center justify-center transition-all z-20 shadow-2xl cursor-pointer"
        aria-label="Previous Residence"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#2B070D]/75 hover:bg-[#58111A] text-[#E4C58B] hover:text-white border border-[#C59B51]/50 backdrop-blur-md items-center justify-center transition-all z-20 shadow-2xl cursor-pointer"
        aria-label="Next Residence"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 flex-1 flex flex-col justify-between gap-8 text-left">
        {/* Top/Middle Hero Headline + Featured Slide CTA */}
        <div className="max-w-2xl space-y-4 my-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF7F2]/15 backdrop-blur-md text-[#E4C58B] border border-[#C59B51]/45 text-[10px] sm:text-xs font-semibold uppercase tracking-wider shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B51]" />
            <span>
              {currentSlideData.badge} · {currentSlideData.priceDisplay}
            </span>
          </div>

          <h1 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#FAF7F2] leading-[1.05] drop-shadow-md">
            Private Luxury Living, <br />
            <span className="font-italiana italic text-gold-gradient font-normal">
              Architectural Permanence.
            </span>
          </h1>

          <p className="font-sans text-[#FAF7F2]/90 text-xs sm:text-sm leading-relaxed max-w-xl drop-shadow-sm">
            Acquiring rare trophy residences across <strong>Mumbai</strong>, <strong>Delhi NCR</strong>,{' '}
            <strong>Bengaluru</strong>, <strong>Hyderabad</strong>, and <strong>Goa</strong>. RERA-audited titles with bespoke NRI & family office advisory.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => openPropertyPage(currentSlideData.propertyId)}
              className="px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C59B51] via-[#ECCF96] to-[#C59B51] hover:brightness-110 text-[#2B070D] font-bold text-xs uppercase tracking-wider shadow-2xl flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
            >
              <span>Inspect {currentSlideData.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigatePage('contact')}
              className="px-5 py-2.5 rounded-full bg-[#FAF7F2]/10 hover:bg-[#FAF7F2]/20 text-[#FAF7F2] border border-[#C59B51]/45 backdrop-blur-md font-semibold text-xs tracking-wider flex items-center gap-2 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#C59B51]" />
              <span>Book Private Viewing</span>
            </button>
          </div>
        </div>

        {/* Bottom Integrated Quick Residence Finder + Slide Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pt-2">
          {/* Interactive Quick Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="w-full lg:max-w-2xl bg-[#FAF7F2]/95 backdrop-blur-md p-2 sm:p-2.5 rounded-2xl border border-[#C59B51]/50 shadow-2xl grid grid-cols-1 sm:grid-cols-12 gap-2"
          >
            <div className="sm:col-span-4 relative flex items-center">
              <MapPin className="w-4 h-4 text-[#C59B51] absolute left-3 pointer-events-none z-10" />
              <select
                value={heroCity}
                onChange={(e) => setHeroCity(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
                className="w-full !py-2 !pr-8 rounded-xl bg-white border border-[#C59B51]/30 text-xs font-semibold text-[#58111A]"
                aria-label="Filter by City"
              >
                <option value="all">All Indian Cities</option>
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
              <Building2 className="w-4 h-4 text-[#C59B51] absolute left-3 pointer-events-none z-10" />
              <select
                value={heroType}
                onChange={(e) => setHeroType(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
                className="w-full !py-2 !pr-8 rounded-xl bg-white border border-[#C59B51]/30 text-xs font-semibold text-[#58111A]"
                aria-label="Filter by Property Type"
              >
                <option value="all">All Property Types</option>
                <option value="penthouse">Sky Penthouses</option>
                <option value="villa">Private Villas</option>
                <option value="apartment">Luxury Apartments</option>
                <option value="farmhouse">Coastal Farmhouses</option>
                <option value="rowHouse">Row Houses</option>
                <option value="commercial">Commercial Suites</option>
                <option value="land">Freehold Land / Plots</option>
              </select>
            </div>

            <button
              type="submit"
              className="sm:col-span-4 py-2.5 px-4 rounded-xl bg-[#58111A] hover:bg-[#3B0910] text-[#E4C58B] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Find Properties</span>
            </button>
          </form>

          {/* Slide Dots & Counter */}
          <div className="flex items-center justify-between lg:flex-col lg:items-end gap-2">
            <div className="flex items-center gap-1.5 text-xs text-[#FAF7F2]/85 bg-[#2B070D]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C59B51]/35">
              <span className="font-cinzel font-bold text-[#E4C58B]">0{currentSlide + 1}</span>
              <span className="text-[#C59B51]">/</span>
              <span>0{REAL_ESTATE_HERO_SLIDES.length}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {REAL_ESTATE_HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentSlide ? 'w-7 bg-[#E4C58B]' : 'w-2 bg-[#FAF7F2]/40 hover:bg-[#FAF7F2]/75'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
