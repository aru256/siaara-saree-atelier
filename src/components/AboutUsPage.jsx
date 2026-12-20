import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function AboutUsPage() {
  const { navigatePage, setSelectedPropertyType, setSelectedCity } = useStore();

  const handleExplorePortfolio = () => {
    setSelectedPropertyType('all');
    setSelectedCity('all');
    navigatePage('home');
    setTimeout(() => {
      document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    }, 240);
  };

  return (
    <div className="relative min-h-screen bg-[#080706] text-[#F5EFE4] pt-10 pb-28 text-left overflow-hidden">
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/86 via-[#0A0807]/88 to-[#080706]/97 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <button
          onClick={() => navigatePage('home')}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F3DEA6]/85 hover:text-white transition-colors mb-12 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>

        {/* Quiet Editorial Opening */}
        <div className="max-w-3xl space-y-7 pb-16 border-b border-[#D4AF6A]/18">
          <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF6A] font-medium block">
            About Vyara Estates
          </span>
          <h1 className="font-cormorant text-4xl sm:text-6xl font-light text-[#F5EFE4] leading-[1.06]">
            Architectural Permanence. <br />
            <span className="font-italiana italic text-gold-shimmer font-normal">
              Stewarded with Quiet Discretion.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#DCD2C2] font-light leading-relaxed max-w-2xl">
            Vyara Estates is an independent luxury real-estate showcase and private advisory. We curate India’s most distinctive residences—sea-facing penthouses, courtyard villas, coastal acreage, and heritage parcels—for direct, confidential review.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button onClick={handleExplorePortfolio} className="btn-editorial-gold">
              <span>Explore Residences</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => navigatePage('contact')} className="btn-editorial-ghost">
              Speak With Us
            </button>
          </div>
        </div>

        {/* Three Minimal Advisory Pillars */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              num: '01',
              title: 'Curated Provenance',
              desc: 'Every featured residence is reviewed for architectural merit, natural light, orientation, and long-term neighborhood standing.'
            },
            {
              num: '02',
              title: '36-Point Title Audit',
              desc: 'Independent verification covering RERA compliance, structural records, occupancy certificates, and uninterrupted title history.'
            },
            {
              num: '03',
              title: 'Private Representation',
              desc: 'Dedicated advisory across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, and Goa—strictly by appointment.'
            }
          ].map((pillar) => (
            <div key={pillar.num} className="obsidian-surface-subtle p-9 rounded-[24px] space-y-4">
              <span className="font-cinzel text-xs tracking-[0.26em] text-[#D4AF6A] block">
                {pillar.num}
              </span>
              <h2 className="font-cormorant text-2xl sm:text-3xl font-light text-[#F5EFE4]">
                {pillar.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#DCD2C2]/85 font-light leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Figures Row */}
        <div className="pt-12 border-t border-[#D4AF6A]/18 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { val: '₹18K Cr+', label: 'Portfolio Volume' },
            { val: '100%', label: 'RERA Audited' },
            { val: '8 Hubs', label: 'City Desks' },
            { val: '20 Yrs', label: 'Private Advisory' }
          ].map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <span className="font-cormorant text-3xl sm:text-4xl font-light text-gold-gradient block">
                {stat.val}
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
