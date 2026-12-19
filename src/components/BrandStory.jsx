import React from 'react';
import { Building2 } from 'lucide-react';

export default function BrandStory() {
  return (
    <section id="story" className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-[#C59B51]/20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        {/* Architectural Visual Grid */}
        <div className="lg:col-span-6 relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85"
                alt="Bespoke Living Pavilion"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-lg translate-y-8">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85"
                alt="Villa Facade & Pool"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Floating Quote */}
          <div className="absolute -bottom-6 left-6 right-6 sm:right-auto bg-[#FAF7F2]/95 backdrop-blur-md p-5 rounded-2xl border border-[#C59B51]/30 max-w-sm shadow-xl text-left">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#C59B51] font-bold block mb-1">
              Vyara Private Realty
            </span>
            <p className="font-cormorant text-base italic text-[#58111A] leading-snug">
              "True luxury real estate is not measured merely in square feet—it is measured in permanence, provenance, and uncompromised title."
            </p>
          </div>
        </div>

        {/* Narrative & Metrics */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#58111A] text-[#E4C58B] border border-[#C59B51]/30 text-xs font-semibold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-[#C59B51]" />
            <span>Sovereign Realty Advisory</span>
          </div>

          <h2 className="font-cormorant text-4xl sm:text-6xl font-normal text-[#58111A] leading-[1.05]">
            Two Decades of Discretion, <br />
            <span className="font-italiana italic text-gold-gradient font-normal">
              Institutional Legal Rigor.
            </span>
          </h2>

          <p className="font-sans text-[#7C2335] text-sm sm:text-base leading-relaxed font-normal">
            Founded to serve ultra-high-net-worth families, NRIs, and family offices, <strong>Vyara Estates</strong> pairs confidential off-market origination with forensic legal due diligence across India’s prime residential and commercial corridors.
          </p>

          <p className="font-sans text-[#7C2335] text-sm sm:text-base leading-relaxed font-normal">
            Every penthouse, coastal estate, and Lutyens parcel in our portfolio is inspected against a 36-point legal checklist—verifying RERA clearances, OC certificates, FSI margins, and encumbrance histories prior to presentation.
          </p>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#C59B51]/20">
            <div>
              <span className="block text-2xl font-cormorant font-bold text-[#C59B51]">₹18,000 Cr+</span>
              <span className="text-[10px] text-[#7C2335] uppercase tracking-wider font-semibold">Transacted Mandate Value</span>
            </div>
            <div>
              <span className="block text-2xl font-cormorant font-bold text-[#C59B51]">100%</span>
              <span className="text-[10px] text-[#7C2335] uppercase tracking-wider font-semibold">RERA & Title Audited</span>
            </div>
            <div>
              <span className="block text-2xl font-cormorant font-bold text-[#C59B51]">8 Hubs</span>
              <span className="text-[10px] text-[#7C2335] uppercase tracking-wider font-semibold">Flagship City Desks</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
