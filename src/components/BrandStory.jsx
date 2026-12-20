import React from 'react';
import { Building2 } from 'lucide-react';

export default function BrandStory() {
  return (
    <section id="story" className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-8 border-t border-[#D4AF6A]/25 bg-[#090807]">
      {/* FULL-BLEED VILLA COURTYARD NIGHT PHOTO BACKGROUND */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090807]/94 via-[#0E0B09]/84 to-[#090807]/92 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Masonry Showcase */}
        <div className="lg:col-span-6 relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-2xl border border-[#D4AF6A]/30">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85"
                alt="Bespoke Living Pavilion"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-2xl translate-y-8 border border-[#D4AF6A]/30">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85"
                alt="Villa Facade & Pool"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Floating Glass Quote */}
          <div className="absolute -bottom-6 left-4 right-4 sm:right-auto obsidian-glass p-5 rounded-2xl max-w-sm text-left">
            <span className="text-[9px] uppercase tracking-[0.26em] text-[#F2DB9F] font-bold block mb-1">
              Vyara Private Realty
            </span>
            <p className="font-cormorant text-base italic text-[#F6F1E7] leading-snug">
              "True luxury real estate is not measured merely in square feet—it is measured in permanence, provenance, and uncompromised title."
            </p>
          </div>
        </div>

        {/* Narrative Card */}
        <div className="lg:col-span-6 obsidian-glass rounded-3xl p-8 sm:p-10 flex flex-col gap-5 text-left">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#D4AF6A]/15 text-[#F2DB9F] border border-[#D4AF6A]/45 text-[11px] font-bold uppercase tracking-[0.18em]">
            <Building2 className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>Sovereign Realty Advisory</span>
          </div>

          <h2 className="font-cormorant text-4xl sm:text-5xl font-normal text-[#F6F1E7] leading-[1.06]">
            Two Decades of Discretion, <br />
            <span className="font-italiana italic text-gold-shimmer font-normal">
              Institutional Legal Rigor.
            </span>
          </h2>

          <p className="font-sans text-[#DFD6C7] text-xs sm:text-sm leading-relaxed font-light">
            Founded to serve ultra-high-net-worth families, NRIs, and family offices, <strong className="text-[#F2DB9F]">Vyara Estates</strong> pairs confidential off-market origination with forensic legal due diligence across India’s prime residential and commercial corridors.
          </p>

          <p className="font-sans text-[#DFD6C7] text-xs sm:text-sm leading-relaxed font-light">
            Every penthouse, coastal estate, and Lutyens parcel in our portfolio passes a 36-point legal checklist—verifying RERA clearances, OC certificates, FSI margins, and encumbrance histories before presentation.
          </p>

          <div className="grid grid-cols-3 gap-5 pt-5 border-t border-[#D4AF6A]/25">
            <div>
              <span className="block text-2xl sm:text-3xl font-cormorant font-bold text-gold-gradient">₹18K Cr+</span>
              <span className="text-[10px] text-[#B9AE9C] uppercase tracking-wider font-semibold">Mandate Value</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-cormorant font-bold text-gold-gradient">100%</span>
              <span className="text-[10px] text-[#B9AE9C] uppercase tracking-wider font-semibold">RERA Audited</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-cormorant font-bold text-gold-gradient">8 Hubs</span>
              <span className="text-[10px] text-[#B9AE9C] uppercase tracking-wider font-semibold">City Desks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
