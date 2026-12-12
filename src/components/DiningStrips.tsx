'use client';

import { useEffect, useRef, useState } from 'react';
import { DINING_STRIPS } from '@/data/restaurant';
import { TickerBar } from './TickerBar';

export function DiningStrips() {
  const [activeIdx, setActiveIdx] = useState(1); // Default open: Dim Sum
  const tapLockScrollY = useRef<number | null>(null);
  const mobileRowRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mobile scroll-driven opening with tap-override lock (~1/3 screen height)
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth >= 1024) return;
      if (tapLockScrollY.current !== null) {
        if (Math.abs(window.scrollY - tapLockScrollY.current) < window.innerHeight * 0.33) {
          return;
        }
        tapLockScrollY.current = null;
      }

      const targetY = window.innerHeight * 0.55;
      for (let i = 0; i < mobileRowRefs.current.length; i++) {
        const el = mobileRowRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= targetY && rect.bottom >= targetY) {
          setActiveIdx(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileTap = (idx: number) => {
    tapLockScrollY.current = window.scrollY;
    setActiveIdx(idx);
  };

  return (
    <section id="dining-strips" className="w-full bg-white pt-16 md:pt-20">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 pb-14 md:pb-20">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[#b8122f] uppercase mb-2">
            <span className="w-6 h-[1px] bg-[#b8122f]/40" />
            <span>FOOD &amp; DRINKS</span>
            <span className="w-6 h-[1px] bg-[#b8122f]/40" />
          </div>
          <h2 className="font-poster text-5xl sm:text-6xl text-[#b8122f] uppercase leading-none mb-3">
            DINING AT THE WOK
          </h2>
          <p className="text-sm text-[#6b5a53]">
            A concise kitchen menu: honest plates built around clean ingredients and careful fire.
          </p>
        </div>

        {/* Desktop Expanding Horizontal Strips */}
        <div className="hidden lg:flex gap-2.5 h-[460px] w-full">
          {DINING_STRIPS.map((strip, idx) => {
            const isOpen = idx === activeIdx;
            return (
              <div
                key={strip.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-[20px] overflow-hidden cursor-pointer transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'flex-[5.2]' : 'flex-[0.72]'
                }`}
              >
                <img
                  src={strip.image}
                  alt={strip.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                  style={{ transform: isOpen ? 'scale(1.03)' : 'scale(1.12)' }}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isOpen
                      ? 'bg-gradient-to-t from-black/80 via-black/15 to-transparent'
                      : 'bg-black/45 hover:bg-black/25'
                  }`}
                />

                {/* Closed vertical label */}
                <div
                  className={`absolute inset-0 flex items-end justify-center pb-6 transition-opacity duration-200 ${
                    isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <span
                    className="text-[10px] font-bold tracking-[0.2em] text-white uppercase whitespace-nowrap"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {strip.title}
                  </span>
                </div>

                {/* Open caption */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-7 transition-all duration-300 ${
                    isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#ffc72c] uppercase block mb-1">
                    {strip.tag}
                  </span>
                  <h3 className="font-poster text-4xl text-white italic tracking-wide drop-shadow">
                    {strip.title}
                  </h3>
                  <p className="text-xs text-white/85 mt-1 max-w-sm">{strip.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Stacked Strips */}
        <div className="flex lg:hidden flex-col gap-2.5">
          {DINING_STRIPS.map((strip, idx) => {
            const isOpen = idx === activeIdx;
            return (
              <div
                key={strip.id}
                ref={(el) => {
                  mobileRowRefs.current[idx] = el;
                }}
                onClick={() => handleMobileTap(idx)}
                className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 ${
                  isOpen ? 'h-60' : 'h-16'
                }`}
              >
                <img
                  src={strip.image}
                  alt={strip.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className={`absolute inset-0 ${
                    isOpen
                      ? 'bg-gradient-to-t from-black/80 via-black/25 to-black/20'
                      : 'bg-black/55'
                  }`}
                />
                <div className="relative z-10 h-full p-4 flex flex-col justify-end">
                  <div className="flex items-center justify-between">
                    <h3 className="font-poster text-xl text-white uppercase tracking-wide">
                      {strip.title}
                    </h3>
                    <span className="text-[10px] font-bold tracking-widest text-[#ffc72c] uppercase">
                      {isOpen ? 'OPEN' : 'TAP'}
                    </span>
                  </div>
                  {isOpen && <p className="text-xs text-white/85 mt-1">{strip.subtitle}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TickerBar />
    </section>
  );
}
