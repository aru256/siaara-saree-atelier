import React, { useState } from 'react';
import { PILLAR_STAGES } from '../data/properties';
import { ArrowRight } from 'lucide-react';

export default function Craftsmanship() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const currentStage = PILLAR_STAGES[activeStageIndex];

  return (
    <section
      id="advisory-process"
      className="relative overflow-hidden py-24 sm:py-32 px-6 sm:px-10 border-t border-[#D4AF6A]/15 bg-[#080706]"
    >
      {/* Full-Bleed Glass Residence Photo Backdrop */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/95 via-[#0B0907]/86 to-[#080706]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF6A] font-medium block mb-3">
              Our Approach
            </span>
            <h2 className="font-cormorant text-4xl sm:text-6xl font-light text-[#F5EFE4] leading-tight">
              The Advisory <span className="font-italiana italic text-gold-shimmer font-normal">Protocol</span>
            </h2>
          </div>

          {/* Minimal Underline Stage Selector */}
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-1">
            {PILLAR_STAGES.map((stage, idx) => {
              const active = idx === activeStageIndex;
              return (
                <button
                  key={stage.num}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`relative py-2 text-[11px] uppercase tracking-[0.22em] whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-[#F3DEA6] font-medium' : 'text-[#B2A591] hover:text-[#F5EFE4]'
                  }`}
                >
                  0{idx + 1}
                  {active && <span className="absolute bottom-0 inset-x-0 h-[1px] bg-[#D4AF6A]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Calm Split Presentation */}
        <div className="obsidian-glass rounded-[28px] overflow-hidden p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 aspect-[16/11] rounded-[20px] overflow-hidden bg-[#110E0B] border border-[#D4AF6A]/18">
            <img
              src={currentStage.image}
              alt={currentStage.title}
              className="w-full h-full object-cover transition-all duration-700"
            />
          </div>

          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF6A] font-medium block">
              {currentStage.num}
            </span>
            <h3 className="font-cormorant text-3xl sm:text-4xl lg:text-5xl font-light text-[#F5EFE4] leading-tight">
              {currentStage.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#DCD2C2] font-light leading-relaxed">
              {currentStage.desc}
            </p>
            <div className="pt-2">
              <button
                onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-editorial-ghost"
              >
                <span>Browse Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D4AF6A]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
