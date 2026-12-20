import React from 'react';
import { REAL_ESTATE_TESTIMONIALS } from '../data/properties';
import { Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-8 border-t border-[#D4AF6A]/25 bg-[#090807]">
      {/* FULL-BLEED ILLUMINATED INFINITY-POOL VILLA BACKGROUND */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/94 via-[#0E0B08]/80 to-[#090807]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18130F]/85 text-[#F2DB9F] border border-[#D4AF6A]/45 text-[11px] font-bold uppercase tracking-[0.2em] mb-3 backdrop-blur-md">
            <Star className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>Client Patronage</span>
          </div>
          <h2 className="font-cormorant text-4xl sm:text-6xl font-normal text-[#F6F1E7] drop-shadow">
            Trusted by Principals, <br />
            <span className="font-italiana italic text-gold-shimmer font-normal">
              Family Offices & NRIs.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {REAL_ESTATE_TESTIMONIALS.map((rev, i) => (
            <div
              key={i}
              className="obsidian-card p-8 rounded-3xl flex flex-col justify-between text-left"
            >
              <div className="space-y-4">
                <div className="flex text-[#F2DB9F] gap-1">
                  {[...Array(rev.stars)].map((_, si) => (
                    <Star key={si} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-cormorant text-2xl italic text-[#F6F1E7] leading-snug">
                  "{rev.quote}"
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#D4AF6A]/20">
                <h4 className="font-sans text-xs font-bold text-[#F2DB9F] uppercase tracking-widest">
                  {rev.name}
                </h4>
                <span className="text-[11px] text-[#B9AE9C]">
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
