import React from 'react';

export default function BrandStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden py-24 sm:py-32 px-6 sm:px-10 border-t border-[#D4AF6A]/15 bg-[#080706]"
    >
      {/* Full-Bleed Courtyard Villa Photo Backdrop */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080706]/95 via-[#0B0907]/84 to-[#080706]/92 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Clean Unblemished Dual Photography */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-5">
          <div className="rounded-[20px] overflow-hidden aspect-[3/4] border border-[#D4AF6A]/20">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85"
              alt="Architectural Living Pavilion"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
          <div className="rounded-[20px] overflow-hidden aspect-[3/4] translate-y-8 border border-[#D4AF6A]/20">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85"
              alt="Modern Residence Facade"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
          </div>
        </div>

        {/* Calm Editorial Narrative */}
        <div className="lg:col-span-6 space-y-7 text-left lg:pl-6">
          <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF6A] font-medium block">
            Vyara Private Advisory
          </span>

          <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-[3.4rem] font-light text-[#F5EFE4] leading-[1.06]">
            Two Decades of Discretion. <br />
            <span className="font-italiana italic text-gold-shimmer font-normal">
              Uncompromised Provenance.
            </span>
          </h2>

          <p className="font-sans text-[#DCD2C2] text-sm sm:text-[15px] leading-relaxed font-light max-w-lg">
            Curated for families, architects, and collectors, Vyara Estates presents a serene, view-only index of India’s most enduring residences—paired with confidential private representation.
          </p>

          <p className="font-cormorant text-xl sm:text-2xl italic text-[#F3DEA6]/90 leading-snug max-w-md pt-2 border-t border-[#D4AF6A]/20">
            “True architecture is not measured in square feet, but in stillness, light, and permanence.”
          </p>

          <div className="grid grid-cols-3 gap-6 pt-4 max-w-md">
            <div>
              <span className="font-cormorant text-3xl text-gold-gradient block leading-none">₹18K Cr+</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#B2A591] block mt-2">Curated Value</span>
            </div>
            <div>
              <span className="font-cormorant text-3xl text-gold-gradient block leading-none">36-Pt</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#B2A591] block mt-2">Title Audit</span>
            </div>
            <div>
              <span className="font-cormorant text-3xl text-gold-gradient block leading-none">8 Cities</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#B2A591] block mt-2">Private Desks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
