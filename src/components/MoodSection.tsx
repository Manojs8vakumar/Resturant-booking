'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MOOD_NIGHTS } from '@/data/restaurant';

export function MoodSection() {
  const [openId, setOpenId] = useState<string | null>('sichuan-rita');
  const doubled = [...MOOD_NIGHTS, ...MOOD_NIGHTS];

  return (
    <section id="moods" className="w-full bg-white py-10 md:py-16 px-3 md:px-8">
      <div className="max-w-[1380px] mx-auto rounded-[32px] bg-[#b8122f] py-12 md:py-16 overflow-hidden shadow-[0_24px_60px_rgba(120,10,30,0.22)]">
        {/* Header */}
        <div className="px-6 md:px-14 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-10">
          <span className="text-xs font-extrabold tracking-[0.2em] text-[#ffc72c] uppercase shrink-0">
            AT THE BAR THIS WEEK
          </span>
          <h2 className="font-wide font-black text-3xl sm:text-5xl md:text-[54px] text-white uppercase leading-none">
            EVERY NIGHT HAS A MOOD.
          </h2>
        </div>

        {/* Auto-scrolling Strip */}
        <div className="w-full overflow-hidden py-4">
          <div
            className={`animate-mood-strip items-start gap-6 px-4 ${
              openId ? 'mood-strip-paused' : ''
            }`}
          >
            {doubled.map((night, idx) => {
              const isOpen = openId === night.id;
              const tilt = idx % 2 === 0 ? '-2deg' : '1.8deg';
              return (
                <div
                  key={`${night.id}-${idx}`}
                  onMouseEnter={() => setOpenId(night.id)}
                  onMouseLeave={() => setOpenId(null)}
                  onClick={() => setOpenId((prev) => (prev === night.id ? null : night.id))}
                  style={{
                    transform: isOpen ? 'rotate(0deg) translateY(-10px)' : `rotate(${tilt})`,
                  }}
                  className="shrink-0 w-[260px] sm:w-[290px] rounded-[20px] bg-white overflow-hidden shadow-[0_18px_40px_rgba(32,4,10,0.35)] transition-all duration-300 cursor-pointer"
                >
                  {/* Photo Area */}
                  <div className="relative h-[230px] overflow-hidden bg-[#1a0b0e]">
                    <img
                      src={night.image}
                      alt={night.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#ffc72c] text-[#2a0c06] text-[10px] font-extrabold tracking-wider uppercase shadow">
                      {night.pill}
                    </span>
                  </div>

                  {/* White Title Bar */}
                  <div className="px-4 py-3.5 flex items-center justify-between gap-2 bg-white">
                    <h3 className="font-poster text-2xl text-[#b8122f] uppercase leading-none">
                      {night.title}
                    </h3>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                        isOpen
                          ? 'bg-[#b8122f] text-white'
                          : 'bg-[#fdeef1] text-[#b8122f]'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Expandable Details Drawer */}
                  <div
                    className={`overflow-hidden transition-all duration-300 px-4 ${
                      isOpen ? 'max-h-32 pb-4 opacity-100' : 'max-h-0 pb-0 opacity-0'
                    }`}
                  >
                    <div className="pt-2.5 border-t border-[#f2e8eb] flex items-center justify-between text-[11px] mb-1.5">
                      <span className="text-[#8a7278]">When</span>
                      <span className="font-extrabold tracking-wider text-[#1b1411] uppercase">
                        {night.whenLabel}
                      </span>
                    </div>
                    <p className="text-xs text-[#544046] leading-snug">{night.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
