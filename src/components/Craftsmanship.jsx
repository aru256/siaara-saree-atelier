import React, { useState } from 'react';
import { PILLAR_STAGES } from '../data/properties';
import { optImg } from '../utils/image';
import { ArrowRight } from 'lucide-react';

export default function Craftsmanship() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = PILLAR_STAGES[activeIndex];

  return (
    <section id="advisory-process" className="w-full py-16 sm:py-24 bg-[#F7F3EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10 text-left">
          <div>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block mb-2">
              Our Approach
            </span>
            <h2 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#191613] leading-tight">
              The Advisory <span className="italic">Protocol</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {PILLAR_STAGES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[42px] px-4 rounded-full text-xs font-medium whitespace-nowrap transition-colors active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-[#191613] text-[#FFFDFA]'
                      : 'bg-[#FFFDFA] text-[#4B433B] border border-[#E2D9C9] hover:border-[#9A7840]'
                  }`}
                >
                  Step 0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#FFFDFA] border border-[#E2D9C9] rounded-2xl p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] rounded-xl overflow-hidden bg-[#E7DFD2]">
            <img
              src={optImg(stage.image, 900, 75)}
              alt={stage.title}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="lg:col-span-6 space-y-4 text-left">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block">
              {stage.num}
            </span>
            <h3 className="font-cormorant text-3xl sm:text-4xl font-normal text-[#191613] leading-tight">
              {stage.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#4B433B] leading-relaxed">
              {stage.desc}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline-dark"
              >
                <span>Browse Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
