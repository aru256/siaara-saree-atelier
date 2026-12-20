import React, { useState } from 'react';
import { PILLAR_STAGES } from '../data/properties';
import { ShieldCheck, ArrowRight, Compass } from 'lucide-react';

export default function Craftsmanship() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const currentStage = PILLAR_STAGES[activeStageIndex];

  const scrollToProperties = () => {
    const elem = document.getElementById('properties');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="advisory-process" className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-8 border-t border-[#D4AF6A]/25 bg-[#090807]">
      {/* FULL-BLEED GLASS PENTHOUSE PANORAMA BACKGROUND */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/92 via-[#0C0A08]/84 to-[#090807]/95 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18130F]/85 text-[#F2DB9F] border border-[#D4AF6A]/45 text-[11px] font-bold uppercase tracking-[0.2em] mb-3 backdrop-blur-md">
            <Compass className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>The Acquisition Protocol</span>
          </div>
          <h2 className="font-cormorant text-4xl sm:text-6xl font-normal text-[#F6F1E7] drop-shadow">
            How Every Trophy Residence Is <span className="font-italiana italic text-gold-shimmer font-normal">Cleared</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#D8CEC0] mt-3 font-light">
            Walk through our 4-stage private advisory protocol from off-market origination to sub-registrar closing.
          </p>
        </div>

        {/* Obsidian Glass Interactive Stage Deck */}
        <div className="obsidian-glass rounded-[32px] overflow-hidden p-6 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF6A]/20 pb-6 mb-8">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#F2DB9F] animate-pulse shadow-[0_0_10px_#D4AF6A]" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#F2DB9F]">
                Acquisition Stages
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase font-bold tracking-wider">
              {PILLAR_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <button
                    key={stage.num}
                    onClick={() => setActiveStageIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-[#F0D69A] to-[#C89E4F] text-[#090807] shadow-md'
                        : 'border border-[#D4AF6A]/30 text-[#EDE5D6] hover:border-[#F2DB9F] bg-white/[0.04]'
                    }`}
                  >
                    {`0${idx + 1} ${stage.title.split(' ').slice(0, 2).join(' ')}`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-[5/4] rounded-[24px] overflow-hidden shadow-2xl border border-[#D4AF6A]/30 bg-[#0E0B09]">
              <img
                src={currentStage.image}
                alt={currentStage.title}
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#0D0A08]/88 backdrop-blur-xl py-3 px-5 rounded-2xl border border-[#D4AF6A]/40 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF6A]" />
                  <span className="text-[11px] font-bold text-[#F6F1E7] uppercase tracking-wider">
                    {currentStage.hallmark}
                  </span>
                </div>
                <span className="text-xs font-cinzel font-bold text-[#F2DB9F]">{currentStage.counter}</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-left">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF6A] font-bold">
                  {currentStage.num}
                </span>
                <h3 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#F6F1E7] leading-tight">
                  {currentStage.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#DFD6C7] leading-relaxed font-light">
                  {currentStage.desc}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-black/35 border border-[#D4AF6A]/25">
                <div>
                  <span className="block text-[10px] text-[#B9AE9C] uppercase tracking-wider font-semibold">
                    Advisory Benchmark
                  </span>
                  <span className="font-cormorant text-2xl font-bold text-[#F6F1E7]">{currentStage.metric1}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-[#B9AE9C] uppercase tracking-wider font-semibold">
                    Assurance Standard
                  </span>
                  <span className="font-cormorant text-2xl font-bold text-gold-gradient">{currentStage.metric2}</span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-[#B9AE9C] font-semibold">
                  <span>Due Diligence Depth</span>
                  <span className="text-[#F2DB9F]">{currentStage.progress}</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#9A7432] via-[#F2DB9F] to-[#D4AF6A] h-full rounded-full transition-all duration-300 shadow-[0_0_12px_#D4AF6A]"
                    style={{ width: currentStage.progress }}
                  />
                </div>
              </div>

              <div className="pt-2">
                <button onClick={scrollToProperties} className="btn-luxury-primary !py-2.5 !px-6 !text-xs">
                  <span>Browse Audited Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
