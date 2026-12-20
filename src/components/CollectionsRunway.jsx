import React, { useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { REAL_ESTATE_CATEGORIES } from '../data/properties';
import { optImg } from '../utils/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function CollectionsRunway() {
  const { setSelectedPropertyType, setSelectedCity } = useStore();
  const trackRef = useRef(null);

  const handleSelectCategory = (filterKey) => {
    setSelectedCity('all');
    setSelectedPropertyType(filterKey);
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollTrack = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="categories"
      className="w-full py-16 sm:py-24 bg-[#EFE9DF] border-b border-[#E2D9C9] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        {/* Clean Header */}
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="text-left">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block mb-2">
              Collections
            </span>
            <h2 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#191613] leading-tight">
              Browse by <span className="italic">Category</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll categories left"
              className="w-11 h-11 rounded-full bg-[#FFFDFA] border border-[#D4C7B2] text-[#191613] hover:bg-[#191613] hover:text-[#FFFDFA] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll categories right"
              className="w-11 h-11 rounded-full bg-[#FFFDFA] border border-[#D4C7B2] text-[#191613] hover:bg-[#191613] hover:text-[#FFFDFA] active:scale-95 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Native Smooth Scroll-Snap Track (Zero Overflow Bugs, Instant Touch & Click) */}
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {REAL_ESTATE_CATEGORIES.map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => handleSelectCategory(cat.filterKey)}
              className="group snap-start shrink-0 w-[80vw] max-w-[300px] sm:w-[300px] lg:w-[320px] rounded-2xl overflow-hidden bg-[#FFFDFA] border border-[#E2D9C9] hover:border-[#C2AD88] active:scale-[0.985] transition-all text-left cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5DDD0]">
                <img
                  src={optImg(cat.image, 700, 74)}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="p-5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7840] font-medium block truncate">
                    {cat.locationTag}
                  </span>
                  <h3 className="font-cormorant text-2xl font-medium text-[#191613] mt-0.5 truncate">
                    {cat.title}
                  </h3>
                </div>

                <span className="w-9 h-9 rounded-full border border-[#DDD3C1] text-[#191613] group-hover:bg-[#191613] group-hover:text-[#FFFDFA] group-hover:border-[#191613] flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
