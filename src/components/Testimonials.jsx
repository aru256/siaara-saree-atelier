import React from 'react';
import { REAL_ESTATE_TESTIMONIALS } from '../data/properties';

export default function Testimonials() {
  return (
    <section className="w-full py-16 sm:py-24 bg-[#EFE9DF] border-t border-[#E2D9C9]">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center max-w-lg mx-auto mb-10 sm:mb-14">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block mb-2">
            Client Perspectives
          </span>
          <h2 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#191613] leading-tight">
            Trusted in <span className="italic">Quiet Confidence</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REAL_ESTATE_TESTIMONIALS.map((rev, i) => (
            <div
              key={i}
              className="bg-[#FFFDFA] border border-[#E2D9C9] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 text-left"
            >
              <p className="font-cormorant text-xl sm:text-[1.45rem] italic text-[#191613] leading-snug">
                “{rev.quote}”
              </p>
              <div className="pt-4 border-t border-[#EFE9DF] space-y-0.5">
                <h3 className="text-xs font-semibold text-[#191613] uppercase tracking-[0.16em]">
                  {rev.name}
                </h3>
                <span className="text-xs text-[#6E6458] block">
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
