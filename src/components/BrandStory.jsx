import React from 'react';
import { optImg } from '../utils/image';

export default function BrandStory() {
  return (
    <section id="story" className="w-full py-16 sm:py-24 bg-[#EFE9DF] border-y border-[#E2D9C9] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Clean Aligned Dual Photos (Zero Mobile Overlap) */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-5">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#E2D9C9]">
            <img
              src={optImg('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c', 700, 75)}
              alt="Architectural living pavilion"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#E2D9C9]">
            <img
              src={optImg('https://images.unsplash.com/photo-1600585154340-be6161a56a0c', 700, 75)}
              alt="Contemporary residence facade"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Calm Editorial Story */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block">
            Philosophy
          </span>

          <h2 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#191613] leading-[1.08]">
            Discretion, Light &amp; <span className="italic">Lasting Provenance.</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#4B433B] leading-relaxed max-w-lg">
            Vyara Estates is a calm, view-only index of India’s most enduring private residences—paired with confidential representation when you are ready to step inside.
          </p>

          <p className="font-cormorant text-xl sm:text-2xl italic text-[#191613] leading-snug pt-2 border-t border-[#D8CEBC] max-w-md">
            “True architecture is measured not in square feet, but in stillness and permanence.”
          </p>

          <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-2 max-w-md">
            <div>
              <span className="font-cormorant text-2xl sm:text-3xl font-medium text-[#191613] block">₹18K Cr+</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#6E6458]">Portfolio</span>
            </div>
            <div>
              <span className="font-cormorant text-2xl sm:text-3xl font-medium text-[#191613] block">36-Pt</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#6E6458]">Title Audit</span>
            </div>
            <div>
              <span className="font-cormorant text-2xl sm:text-3xl font-medium text-[#191613] block">8 Cities</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#6E6458]">India Desks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
