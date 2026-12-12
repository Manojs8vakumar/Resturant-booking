'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MENU_CHAPTERS } from '@/data/restaurant';

export function MenuBook() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [spreadIdx, setSpreadIdx] = useState(1); // Start open at Chapter I (or scroll-driven from Cover!)
  const [turning, setTurning] = useState<'next' | 'prev' | null>(null);
  const manualLockRef = useRef<number>(0);

  // Scroll-driven spread selection when scrolling across the MenuBook section on desktop
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth < 768) return;
      if (Date.now() - manualLockRef.current < 1100) return;

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 100) return;

      const progress = Math.min(1, Math.max(0, -rect.top / totalScrollable));
      const nextIdx = Math.min(
        MENU_CHAPTERS.length - 1,
        Math.max(0, Math.round(progress * (MENU_CHAPTERS.length - 1)))
      );
      setSpreadIdx((prev) => {
        if (prev !== nextIdx) {
          setTurning(nextIdx > prev ? 'next' : 'prev');
          setTimeout(() => setTurning(null), 420);
        }
        return nextIdx;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpToSpread = (idx: number) => {
    const total = MENU_CHAPTERS.length;
    const wrapped = ((idx % total) + total) % total;
    if (wrapped === spreadIdx) return;
    manualLockRef.current = Date.now();
    setTurning(idx > spreadIdx ? 'next' : 'prev');
    setSpreadIdx(wrapped);
    setTimeout(() => setTurning(null), 460);
  };

  const chapter = MENU_CHAPTERS[spreadIdx];
  const isCover = spreadIdx === 0;

  return (
    <section
      id="menu-book"
      ref={sectionRef}
      className="relative w-full bg-white md:min-h-[155vh] py-12 md:py-16"
    >
      <div className="md:sticky md:top-16 max-w-[1320px] mx-auto px-4 md:px-10 flex flex-col items-center">
        {/* Heading */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[#b8122f] uppercase mb-1">
            <span className="w-6 h-[1px] bg-[#b8122f]/40" />
            <span>THE MENU</span>
            <span className="w-6 h-[1px] bg-[#b8122f]/40" />
          </div>
          <h2 className="font-poster text-4xl sm:text-5xl text-[#b8122f] uppercase leading-none">
            OPEN THE <span className="text-[#f4b000]">BOOK</span>
          </h2>
        </div>

        {/* Book Stage with soft architectural backdrop */}
        <div className="relative w-full max-w-[920px] flex items-center justify-center py-4">
          {/* Subtle pink-cream graphic strokes behind the book */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-45">
            <div className="w-[82%] h-[78%] grid grid-cols-4 gap-6">
              <div className="bg-[#f9eff2] rounded-xl -rotate-3" />
              <div className="bg-[#fcf4f6] rounded-xl translate-y-4" />
              <div className="bg-[#f9eff2] rounded-xl -translate-y-3" />
              <div className="bg-[#fcf4f6] rounded-xl rotate-2" />
            </div>
          </div>

          {/* Closed Leather Cover View (Spread 0) */}
          {isCover ? (
            <div
              onClick={() => jumpToSpread(1)}
              className="relative z-10 w-full max-w-[420px] h-[510px] rounded-r-[20px] rounded-l-[6px] bg-gradient-to-br from-[#6b0d1d] via-[#510915] to-[#36050d] shadow-[0_28px_70px_rgba(35,6,10,0.45)] border-l-[14px] border-[#3d060f] p-8 flex flex-col items-center justify-between text-center cursor-pointer group hover:scale-[1.015] transition-transform"
            >
              {/* Gold inner frame */}
              <div className="w-full h-full border border-[#ffc72c]/45 rounded-xl p-6 flex flex-col items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.26em] text-[#ffc72c]/80 uppercase">
                  CHINESE KITCHEN BY THE SEA
                </span>

                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full border-2 border-[#ffc72c] flex items-center justify-center mb-4 text-[#ffc72c] font-bold text-3xl shadow-inner">
                    镬气
                  </div>
                  <div className="font-poster text-6xl text-white tracking-wider">THE WOK</div>
                  <div className="text-xs text-[#ffc72c] tracking-[0.22em] uppercase mt-2">
                    SEASONAL MENU · VOL. IV
                  </div>
                </div>

                <span className="px-5 py-2 rounded-full bg-[#ffc72c] text-[#2a0c06] text-[11px] font-extrabold tracking-[0.14em] uppercase group-hover:bg-white transition-colors">
                  TAP TO OPEN COVER →
                </span>
              </div>
            </div>
          ) : (
            /* Open Two-Page Spread (Desktop) / Sharp Single-Page Spread (Mobile) */
            <div
              className="relative z-10 w-full rounded-[14px] shadow-[0_26px_70px_rgba(32,12,8,0.22)] grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-[#e5d9cb]"
              style={{ perspective: '1600px' }}
            >
              {/* Animated turning page overlay during transitions */}
              {turning && (
                <div
                  className={`pointer-events-none hidden md:block absolute inset-y-0 w-1/2 z-30 bg-[#f6efe3] shadow-2xl transition-transform duration-450 ${
                    turning === 'next'
                      ? 'right-0 origin-left -rotate-y-[165deg] opacity-0'
                      : 'left-0 origin-right rotate-y-[165deg] opacity-0'
                  }`}
                />
              )}

              {/* Left Page (Editorial + Photo + Index) — Click goes to Previous Page */}
              <div
                onClick={() => jumpToSpread(spreadIdx - 1)}
                className="hidden md:flex flex-col justify-between bg-[#f7efe3] p-8 border-r border-[#dfd2c2] relative cursor-pointer group/left select-none"
              >
                {/* Subtle spine shadow */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#3a2016]/10 to-transparent" />

                <div>
                  <div className="w-full h-36 rounded-lg overflow-hidden mb-5 shadow-sm border border-[#e5d9c8]">
                    <img
                      src={chapter.leftImage}
                      alt={chapter.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="text-2xl font-bold text-[#c7372a] leading-none mb-1">
                    {chapter.chinese}
                  </div>
                  <h3 className="font-poster text-3xl uppercase leading-none mb-3">
                    <span className="text-[#8a1222]">{chapter.leftHeading} </span>
                    <span className="text-[#e39b0b]">{chapter.leftHighlight}</span>
                  </h3>
                  <p className="text-xs text-[#4b3830] leading-relaxed mb-5">{chapter.leftBody}</p>
                </div>

                {/* Mini Table of Contents on Left Page */}
                <div>
                  <div className="space-y-1.5 text-[11px]">
                    {[
                      { ch: '点心', label: 'Dim Sum', pg: '03', idx: 1 },
                      { ch: '镬炒', label: 'From the Wok', pg: '05', idx: 2 },
                      { ch: '烧味', label: 'Roast', pg: '07', idx: 3 },
                      { ch: '面饭', label: 'Noodles & Rice', pg: '09', idx: 4 },
                      { ch: '茶酒', label: 'Bar & Tea', pg: '11', idx: 5 },
                    ].map((row) => (
                      <button
                        key={row.label}
                        onClick={(e) => {
                          e.stopPropagation();
                          jumpToSpread(row.idx);
                        }}
                        className={`w-full flex items-baseline text-left hover:text-[#b8122f] cursor-pointer ${
                          spreadIdx === row.idx ? 'font-bold text-[#b8122f]' : 'text-[#6e4b3c]'
                        }`}
                      >
                        <span className="text-[#c7372a] w-8 shrink-0">{row.ch}</span>
                        <span>{row.label}</span>
                        <span className="menu-leader" />
                        <span className="font-semibold">{row.pg}</span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[10px] font-bold tracking-widest text-[#9e8978]">
                    <span>{String(spreadIdx * 2).padStart(2, '0')}</span>
                    <span className="opacity-0 group-hover/left:opacity-100 text-[#b8122f] transition-opacity">
                      ← PREV PAGE
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Page (Dish List) — Click goes to Next Page (on mobile: left half=prev, right half=next) */}
              <div
                onClick={(e) => {
                  if (window.innerWidth < 768) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const isLeftHalf = e.clientX - rect.left < rect.width / 2;
                    jumpToSpread(isLeftHalf ? spreadIdx - 1 : spreadIdx + 1);
                  } else {
                    jumpToSpread(spreadIdx + 1);
                  }
                }}
                className="bg-[#f9f3e8] p-6 sm:p-8 flex flex-col justify-between relative cursor-pointer group/right select-none"
              >
                {/* Subtle left spine shadow on desktop */}
                <div className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-[#3a2016]/12 to-transparent" />

                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg font-bold text-[#c7372a] leading-tight">
                        {chapter.chinese.split('').map((c, i) => (
                          <span key={i} className="block">
                            {c}
                          </span>
                        ))}
                      </span>
                      <div>
                        <div className="text-[9px] font-bold tracking-[0.2em] text-[#8a6f5e] uppercase">
                          {chapter.chapterNum}
                        </div>
                        <h3 className="font-poster text-4xl text-[#8a1222] uppercase leading-none">
                          {chapter.title}
                        </h3>
                      </div>
                    </div>

                    {/* Red Stamp Seal */}
                    <div className="w-10 h-10 rounded-md bg-[#b82028] border border-[#96151c] text-white/95 flex items-center justify-center font-bold text-lg shadow-sm rotate-6 shrink-0">
                      {chapter.seal}
                    </div>
                  </div>

                  {/* Crimson brush divider */}
                  <svg viewBox="0 0 360 12" className="w-full h-3 mb-2" aria-hidden="true">
                    <path
                      d="M 2 6 Q 90 1, 180 6 T 358 6"
                      fill="none"
                      stroke="#b82028"
                      strokeWidth="1.6"
                    />
                  </svg>

                  <p className="text-xs italic font-medium text-[#5d4338] mb-5">{chapter.tagline}</p>

                  {/* Dish Rows */}
                  <div className="space-y-3.5">
                    {chapter.items.map((item) => (
                      <div key={item.name}>
                        <div className="flex items-baseline">
                          <span
                            className={`inline-flex items-center justify-center w-3 h-3 rounded-[2px] border mr-2 shrink-0 translate-y-[1px] ${
                              item.veg ? 'border-emerald-700' : 'border-[#b82028]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.veg ? 'bg-emerald-700' : 'bg-[#b82028]'
                              }`}
                            />
                          </span>
                          <span className="font-poster text-base sm:text-[17px] text-[#3a1610] tracking-wide">
                            {item.name}
                          </span>
                          <span className="menu-leader" />
                          <span className="font-bold text-xs text-[#b82028] shrink-0">
                            {item.price > 0 ? `₹${item.price}` : 'Included'}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#786156] pl-5 leading-snug">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#e5d9c8] flex items-center justify-between text-[10px] text-[#8d7668]">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-700 inline-block" /> Veg
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#b82028] inline-block" /> Non-veg
                    </span>
                    <span>· ₹, taxes extra</span>
                  </span>
                  <span className="inline-flex items-center gap-3 font-bold tracking-widest">
                    <span className="hidden md:inline opacity-0 group-hover/right:opacity-100 text-[#b8122f] transition-opacity">
                      NEXT PAGE →
                    </span>
                    <span>{String(spreadIdx * 2 + 1).padStart(2, '0')}</span>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chapter Chips Navigation Pill */}
        <div className="mt-6 flex items-center gap-2 max-w-full overflow-x-auto pb-1">
          <button
            onClick={() => jumpToSpread(spreadIdx - 1)}
            aria-label="Previous chapter"
            className="w-9 h-9 rounded-full bg-[#b8122f] hover:brightness-110 text-white flex items-center justify-center shrink-0 shadow cursor-pointer transition"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1 px-2 py-1.5 rounded-full border border-[#d69aa4] bg-white shadow-sm overflow-x-auto">
            {MENU_CHAPTERS.map((ch, idx) => {
              const active = idx === spreadIdx;
              return (
                <button
                  key={ch.id}
                  onClick={() => jumpToSpread(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-[#ffc72c] text-[#2a0c06] shadow-sm'
                      : 'text-[#5b2816] hover:text-[#b8122f]'
                  }`}
                >
                  {ch.chipLabel}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => jumpToSpread(spreadIdx + 1)}
            aria-label="Next chapter"
            className="w-9 h-9 rounded-full bg-[#b8122f] hover:brightness-110 text-white flex items-center justify-center shrink-0 shadow cursor-pointer transition"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
