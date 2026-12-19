import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  ShieldCheck, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Building2, Globe2, Lock
} from 'lucide-react';

export default function AboutUsPage() {
  const { navigatePage, setSelectedPropertyType } = useStore();

  const handleExplorePortfolio = () => {
    setSelectedPropertyType('all');
    navigatePage('home');
    setTimeout(() => {
      const elem = document.getElementById('properties');
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#58111A] pt-4 pb-24 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 py-3 border-b border-[#C59B51]/20 mb-8 text-xs text-[#7C2335]">
          <button
            onClick={() => navigatePage('home')}
            className="flex items-center gap-1 text-[#58111A] font-bold hover:text-[#C59B51] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>
          <span className="text-[#C59B51] font-bold">/</span>
          <span className="font-semibold text-[#58111A]">About Us</span>
          <span className="text-[#C59B51] font-bold">/</span>
          <span className="text-[#7C2335]">Private Real Estate Advisory</span>
        </div>

        {/* Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#2B070D] via-[#3B0910] to-[#1A0307] text-[#FAF7F2] p-8 sm:p-14 mb-16 shadow-2xl border border-[#C59B51]/30">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#58111A] border border-[#C59B51]/40 text-[#E4C58B] text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B51]" />
              <span>Two Decades of Institutional Luxury Realty</span>
            </div>

            <h1 className="font-cormorant text-4xl sm:text-6xl font-normal leading-tight text-[#FAF7F2] mb-4">
              Architectural Permanence. <br />
              <span className="font-italiana italic text-[#E4C58B]">Stewarded Across India’s Crown Addresses.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#FAF7F2]/80 font-light leading-relaxed mb-6 max-w-2xl">
              <strong className="text-white font-medium">Vyara Estates</strong> advises ultra-high-net-worth families, NRIs, and sovereign funds on the acquisition and divestment of flagship penthouses, Lutyens plots, coastal estates, and Grade-A commercial floors.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={handleExplorePortfolio}
                className="btn-luxury-primary !py-3 !px-7 !text-xs cursor-pointer shadow-lg hover:scale-105 transition-transform"
              >
                <span>Explore Curated Residences</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigatePage('contact')}
                className="px-6 py-3 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-[#FAF7F2] text-xs font-bold uppercase tracking-wider cursor-pointer transition-all"
              >
                Book Private Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Three Pillars */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold text-[#7C2335] uppercase tracking-[0.25em] block mb-2">
              Uncompromising Fiduciary Standard
            </span>
            <h2 className="font-cormorant text-3xl sm:text-5xl text-[#58111A]">
              The Three Advisory Pillars of Vyara Estates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#58111A] text-[#E4C58B] flex items-center justify-center mb-5 shadow-md">
                <ShieldCheck className="w-6 h-6 text-[#E4C58B]" />
              </div>
              <h3 className="font-cinzel text-base font-bold text-[#58111A] mb-2 uppercase tracking-wide">
                36-Point RERA & Title Forensic Audit
              </h3>
              <p className="text-xs text-[#7C2335] leading-relaxed">
                Every mandated asset undergoes independent legal verification covering 30-year title continuity, RERA disclosures, structural engineering certs, and mortgage encumbrance checks.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#58111A] text-[#E4C58B] flex items-center justify-center mb-5 shadow-md">
                <Lock className="w-6 h-6 text-[#E4C58B]" />
              </div>
              <h3 className="font-cinzel text-base font-bold text-[#58111A] mb-2 uppercase tracking-wide">
                Off-Market Pocket Listings
              </h3>
              <p className="text-xs text-[#7C2335] leading-relaxed">
                Nearly half of our ultra-luxury inventory in Worli, Jor Bagh, and Lavelle Road trades discreetly via private mandates without public portal exposure.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#58111A] text-[#E4C58B] flex items-center justify-center mb-5 shadow-md">
                <Globe2 className="w-6 h-6 text-[#E4C58B]" />
              </div>
              <h3 className="font-cinzel text-base font-bold text-[#58111A] mb-2 uppercase tracking-wide">
                Dedicated NRI & FEMA Desk
              </h3>
              <p className="text-xs text-[#7C2335] leading-relaxed">
                End-to-end execution across London, Singapore, Dubai, and New York—covering FEMA compliance, POA execution, banking escrow, and repatriation structuring.
              </p>
            </div>
          </div>
        </div>

        {/* Metrics Band */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-[#2B070D] text-[#FAF7F2] border border-[#C59B51]/30 text-center">
          <div>
            <span className="font-cormorant text-4xl sm:text-5xl font-bold text-[#E4C58B] block mb-1">₹18K Cr+</span>
            <span className="text-[10px] sm:text-xs text-[#FAF7F2]/80 uppercase tracking-wider">Advisor Transaction Volume</span>
          </div>
          <div>
            <span className="font-cormorant text-4xl sm:text-5xl font-bold text-[#E4C58B] block mb-1">100%</span>
            <span className="text-[10px] sm:text-xs text-[#FAF7F2]/80 uppercase tracking-wider">RERA Audited Titles</span>
          </div>
          <div>
            <span className="font-cormorant text-4xl sm:text-5xl font-bold text-[#E4C58B] block mb-1">8</span>
            <span className="text-[10px] sm:text-xs text-[#FAF7F2]/80 uppercase tracking-wider">Luxury City Desks</span>
          </div>
          <div>
            <span className="font-cormorant text-4xl sm:text-5xl font-bold text-[#E4C58B] block mb-1">24/7</span>
            <span className="text-[10px] sm:text-xs text-[#FAF7F2]/80 uppercase tracking-wider">Private Client Concierge</span>
          </div>
        </div>
      </div>
    </div>
  );
}
