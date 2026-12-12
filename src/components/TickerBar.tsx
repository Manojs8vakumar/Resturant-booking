'use client';

import { RESTAURANT_INFO } from '@/data/restaurant';

export function TickerBar({ className = '' }: { className?: string }) {
  const items = [...RESTAURANT_INFO.tickerItems, ...RESTAURANT_INFO.tickerItems];

  return (
    <div
      className={`w-full overflow-hidden bg-gradient-to-r from-[#c81533] via-[#df1b3b] to-[#c81533] py-2 border-y border-white/10 ${className}`}
    >
      <div className="animate-ticker items-center gap-6 text-[11px] font-bold tracking-[0.16em] text-white uppercase whitespace-nowrap">
        {items.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-6">
            <span>{text}</span>
            <span className="text-[#ffc72c] text-xs">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
