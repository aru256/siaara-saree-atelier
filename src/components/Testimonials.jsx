import React from 'react';
import { REAL_ESTATE_TESTIMONIALS } from '../data/properties';

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 px-6 sm:px-10 border-t border-[#D4AF6A]/15 bg-[#080706]">
      {/* Full-Bleed Infinity-Pool Villa Backdrop */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/95 via-[#0B0907]/84 to-[#080706]/97 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF6A] font-medium block mb-3">
            Client Perspectives
          </span>
          <h2 className="font-cormorant text-4xl sm:text-5xl font-light text-[#F5EFE4] leading-tight">
            Trusted in <span className="font-italiana italic text-gold-shimmer font-normal">Quiet Confidence</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REAL_ESTATE_TESTIMONIALS.map((rev, i) => (
            <div
              key={i}
              className="obsidian-surface-subtle p-9 rounded-[24px] flex flex-col justify-between gap-8 text-left"
            >
              <p className="font-cormorant text-2xl italic font-light text-[#F5EFE4] leading-snug">
                “{rev.quote}”
              </p>
              <div className="pt-5 border-t border-[#D4AF6A]/16 space-y-1">
                <h4 className="font-sans text-xs font-medium text-[#F3DEA6] uppercase tracking-[0.2em]">
                  {rev.name}
                </h4>
                <span className="text-xs text-[#B2A591] font-light block">
                  {rev.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
