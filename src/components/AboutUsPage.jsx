import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function AboutUsPage() {
  const { navigatePage, setSelectedPropertyType, setSelectedCity } = useStore();

  const handleExplore = () => {
    setSelectedPropertyType('all');
    setSelectedCity('all');
    navigatePage('home');
    setTimeout(() => {
      document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    }, 180);
  };

  return (
    <div className="w-full bg-[#F7F3EC] text-[#191613] pt-24 sm:pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-10 text-left">
        <button
          type="button"
          onClick={() => navigatePage('home')}
          className="inline-flex items-center gap-2 min-h-[44px] pr-4 text-xs font-medium uppercase tracking-[0.18em] text-[#4B433B] hover:text-[#9A7840] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </button>

        <div className="max-w-3xl space-y-5 pb-12 border-b border-[#E2D9C9]">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block">
            About Vyara Estates
          </span>
          <h1 className="font-cormorant text-4xl sm:text-6xl font-normal text-[#191613] leading-[1.06]">
            Architectural Permanence.{' '}
            <span className="italic">Stewarded with Discretion.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4B433B] leading-relaxed max-w-2xl">
            Vyara Estates is an independent luxury real-estate showcase and private advisory. We curate India’s most distinctive residences—sea-facing penthouses, courtyard villas, coastal acreage, and heritage parcels—for quiet, direct review.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={handleExplore} className="btn-primary-dark">
              <span>Explore Residences</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button type="button" onClick={() => navigatePage('contact')} className="btn-outline-dark">
              Contact Us
            </button>
          </div>
        </div>

        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: '01',
              title: 'Curated Provenance',
              desc: 'Every featured residence is reviewed for architectural merit, natural light, orientation, and long-term standing.'
            },
            {
              num: '02',
              title: '36-Point Title Audit',
              desc: 'Independent verification covering RERA compliance, structural records, occupancy certificates, and clean title history.'
            },
            {
              num: '03',
              title: 'Private Representation',
              desc: 'Dedicated advisory across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, and Goa.'
            }
          ].map((item) => (
            <div key={item.num} className="bg-[#FFFDFA] border border-[#E2D9C9] rounded-2xl p-6 sm:p-8 space-y-3">
              <span className="font-cinzel text-xs tracking-[0.2em] text-[#9A7840] block">{item.num}</span>
              <h2 className="font-cormorant text-2xl sm:text-3xl text-[#191613]">{item.title}</h2>
              <p className="text-sm text-[#4B433B] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-[#E2D9C9] grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { val: '₹18K Cr+', label: 'Portfolio Volume' },
            { val: '100%', label: 'RERA Audited' },
            { val: '8 Hubs', label: 'City Desks' },
            { val: '20 Yrs', label: 'Advisory' }
          ].map((stat) => (
            <div key={stat.label}>
              <span className="font-cormorant text-3xl sm:text-4xl font-medium text-[#191613] block">{stat.val}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#6E6458]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
