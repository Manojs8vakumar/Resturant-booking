'use client';

import { RESTAURANT_INFO } from '@/data/restaurant';

export function Footer() {
  return (
    <footer className="w-full bg-[#210a08] text-white/85 pt-14 pb-10 px-6 md:px-14 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-poster text-4xl text-white tracking-wide">THE WOK</span>
            <span className="text-xs font-bold text-[#ffc72c] tracking-widest border border-[#ffc72c]/40 px-2 py-0.5 rounded">
              {RESTAURANT_INFO.chineseMark}
            </span>
          </div>
          <p className="text-sm text-white/65 max-w-sm leading-relaxed">
            Chinese kitchen &amp; coastal cocktail bar by the sea. Fierce wok hei, hand-folded dim
            sum, and sunset pours every evening.
          </p>
        </div>

        <div className="md:col-span-4 space-y-2 text-xs">
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#ffc72c] uppercase mb-2">
            VISIT &amp; HOURS
          </div>
          <p>{RESTAURANT_INFO.address}</p>
          <p>Wed – Mon · 12:00 PM – 11:30 PM (Closed Tuesdays)</p>
          <p className="text-white">{RESTAURANT_INFO.phone}</p>
        </div>

        <div className="md:col-span-3 space-y-2 text-xs">
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#ffc72c] uppercase mb-2">
            CONNECT
          </div>
          <p>{RESTAURANT_INFO.email}</p>
          <p>{RESTAURANT_INFO.instagram}</p>
        </div>
      </div>

      <div className="max-w-[1320px] mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/45">
        <span>© {new Date().getFullYear()} The Wok — Chinese Kitchen by the Sea</span>
        <span>Crafted with Next.js · Lenis · GSAP · Three.js</span>
      </div>
    </footer>
  );
}
