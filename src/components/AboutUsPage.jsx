import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, Sparkles, ArrowRight, ArrowLeft, Globe2, Lock } from 'lucide-react';

export default function AboutUsPage() {
  const { navigatePage, setSelectedPropertyType } = useStore();

  const handleExplorePortfolio = () => {
    setSelectedPropertyType('all');
    navigatePage('home');
    setTimeout(() => {
      document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    }, 240);
  };

  return (
    <div className="relative min-h-screen bg-[#090807] text-[#F6F1E7] pt-4 pb-24 text-left overflow-hidden">
      <div
        className="section-photo-layer"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=85')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/88 via-[#0C0A08]/86 to-[#090807]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center gap-2 py-3 border-b border-[#D4AF6A]/20 mb-8 text-xs text-[#B9AE9C]">
          <button onClick={() => navigatePage('home')} className="flex items-center gap-1 text-[#F2DB9F] font-bold hover:text-white cursor-pointer">
            <ArrowLeft className="w-4 h-4" /><span>Home</span>
          </button>
          <span className="text-[#D4AF6A] font-bold">/</span>
          <span className="font-semibold text-[#F6F1E7]">About Advisory</span>
        </div>

        <div className="obsidian-glass rounded-3xl p-8 sm:p-14 mb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/45 text-[#F2DB9F] text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>Two Decades of Institutional Luxury Realty</span>
            </div>
            <h1 className="font-cormorant text-4xl sm:text-6xl font-normal leading-tight text-[#F6F1E7] mb-4">
              Architectural Permanence. <br />
              <span className="font-italiana italic text-gold-shimmer">Stewarded Across India’s Crown Addresses.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#DFD6C7] font-light leading-relaxed mb-7 max-w-2xl">
              <strong className="text-[#F2DB9F]">Vyara Estates</strong> advises ultra-high-net-worth families, NRIs, and sovereign funds on acquiring and divesting flagship penthouses, Lutyens plots, coastal estates, and Grade-A commercial floors.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={handleExplorePortfolio} className="btn-luxury-primary !py-3 !px-7 !text-xs">
                <span>Explore Curated Residences</span><ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => navigatePage('contact')} className="btn-luxury-outline !py-3 !px-7 !text-xs">
                Book Private Consultation
              </button>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold text-[#D4AF6A] uppercase tracking-[0.25em] block mb-2">Fiduciary Standard</span>
            <h2 className="font-cormorant text-4xl sm:text-5xl text-[#F6F1E7]">The Three Advisory Pillars</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              { icon: ShieldCheck, title: '36-Point RERA & Title Audit', desc: 'Independent legal verification covering 30-year title continuity, RERA disclosures, structural certs, and encumbrance histories.' },
              { icon: Lock, title: 'Off-Market Pocket Listings', desc: 'Nearly half of our ultra-luxury inventory in Worli, Jor Bagh, and Lavelle Road trades discreetly via private mandates.' },
              { icon: Globe2, title: 'Dedicated NRI & FEMA Desk', desc: 'End-to-end execution across London, Singapore, Dubai, and New York covering FEMA, POA, escrow, and repatriation.' }
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="obsidian-card p-8 rounded-3xl">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F0D69A] to-[#A67C33] text-[#090807] flex items-center justify-center mb-5 shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-cinzel text-sm font-bold text-[#F2DB9F] mb-2 uppercase tracking-wider">{title}</h3>
                <p className="text-xs text-[#DFD6C7] leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl obsidian-glass text-center">
          <div><span className="font-cormorant text-4xl sm:text-5xl font-bold text-gold-gradient block mb-1">₹18K Cr+</span><span className="text-[10px] sm:text-xs text-[#B9AE9C] uppercase tracking-wider">Transaction Volume</span></div>
          <div><span className="font-cormorant text-4xl sm:text-5xl font-bold text-gold-gradient block mb-1">100%</span><span className="text-[10px] sm:text-xs text-[#B9AE9C] uppercase tracking-wider">RERA Audited Titles</span></div>
          <div><span className="font-cormorant text-4xl sm:text-5xl font-bold text-gold-gradient block mb-1">8</span><span className="text-[10px] sm:text-xs text-[#B9AE9C] uppercase tracking-wider">Luxury City Desks</span></div>
          <div><span className="font-cormorant text-4xl sm:text-5xl font-bold text-gold-gradient block mb-1">24/7</span><span className="text-[10px] sm:text-xs text-[#B9AE9C] uppercase tracking-wider">Private Concierge</span></div>
        </div>
      </div>
    </div>
  );
}
