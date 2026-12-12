'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { OFFERS } from '@/data/restaurant';

export function OffersSlider() {
  const [index, setIndex] = useState(0);
  const current = OFFERS[index];

  const prev = () => setIndex((i) => (i - 1 + OFFERS.length) % OFFERS.length);
  const next = () => setIndex((i) => (i + 1) % OFFERS.length);

  const goToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="w-full bg-white py-10 md:py-16 px-4 md:px-10">
      <div className="max-w-5xl mx-auto relative">
        {/* Promo Card */}
        <div
          className="relative rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(74,9,24,0.28)] px-7 sm:px-12 md:px-16 py-9 md:py-12 grid grid-cols-1 md:grid-cols-12 items-center gap-6"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 68% 50%, #7d0c24 0deg 9deg, #910f2b 9deg 18deg)',
          }}
        >
          {/* Left Copy */}
          <div className="md:col-span-6 relative z-10 text-white">
            <div className="mb-4">
              <div className="text-[11px] font-bold tracking-[0.18em] uppercase">THE WOK</div>
              <div className="text-[8px] font-bold tracking-[0.2em] text-[#ffc72c] uppercase">
                CHINESE KITCHEN
              </div>
            </div>

            <div className="font-script text-3xl sm:text-4xl text-[#ffc72c] -rotate-2 mb-0.5">
              {current.eyebrow}
            </div>

            <h2 className="font-poster text-5xl sm:text-6xl leading-[0.9] uppercase">
              <span className="block text-white">{current.headlineTop}</span>
              <span className="block text-[#ffc72c]">{current.headlineGold}</span>
            </h2>

            <div className="mt-3 inline-block">
              <span className="font-script text-2xl sm:text-3xl text-white -rotate-1 inline-block">
                {current.schedule}
              </span>
              <div className="h-[3px] w-full bg-[#ffc72c] rounded-full -mt-1" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                onClick={goToBooking}
                className="px-6 py-2.5 rounded-full bg-gradient-to-b from-[#ffd54f] to-[#f4b000] text-[#2a0c06] text-xs font-extrabold tracking-[0.1em] uppercase shadow-[0_6px_20px_rgba(255,199,44,0.4)] hover:brightness-105 transition cursor-pointer"
              >
                {current.cta}
              </button>

              <div className="leading-tight">
                <div className="font-poster text-lg text-[#ffc72c]">{current.deliveryNote.split(' ')[0]}</div>
                <div className="font-script text-base text-white/90">
                  {current.deliveryNote.split(' ').slice(1).join(' ')}
                </div>
              </div>
            </div>
          </div>

          {/* Right Dish Visual + Dashed Stamp */}
          <div className="md:col-span-6 relative flex items-center justify-center">
            {/* Dashed concentric ring */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-dashed border-white/25 animate-[spin_40s_linear_infinite]" />

              {/* Floating accent ingredients */}
              <img
                src="/images/props/ginger.png"
                alt=""
                aria-hidden="true"
                className="absolute -top-2 left-2 w-12 h-12 object-contain drop-shadow-lg -rotate-12"
              />
              <img
                src="/images/props/bok-choy.png"
                alt=""
                aria-hidden="true"
                className="absolute -bottom-3 left-10 w-12 h-12 object-contain drop-shadow-lg rotate-12"
              />
              <img
                src="/images/props/spring-onion.png"
                alt=""
                aria-hidden="true"
                className="absolute bottom-6 -right-2 w-12 h-12 object-contain drop-shadow-lg"
              />

              <img
                src={current.image}
                alt={current.headlineTop}
                className="w-[84%] h-[84%] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)] transition-all duration-500"
              />
            </div>

            {/* Circular SAVE 30% OFF badge */}
            <div className="absolute top-0 right-0 sm:right-2 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#4e0716]/90 border-2 border-[#ffc72c]/70 flex flex-col items-center justify-center text-center shadow-xl rotate-12">
              <div className="inset-1.5 absolute rounded-full border border-dashed border-white/40 pointer-events-none" />
              <span className="text-[9px] font-bold tracking-widest text-white uppercase">
                {current.badgeLabel}
              </span>
              <span className="font-poster text-3xl text-[#ffc72c] leading-none">
                {current.badgePercent}
              </span>
              <span className="text-[9px] font-bold tracking-widest text-white uppercase">OFF</span>
            </div>
          </div>
        </div>

        {/* Floating Left/Right Arrows */}
        <button
          onClick={prev}
          aria-label="Previous offer"
          className="absolute left-0 md:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#f4efe9] text-[#2a0c06] shadow-lg hover:bg-[#ffc72c] flex items-center justify-center transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={next}
          aria-label="Next offer"
          className="absolute right-0 md:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#f4efe9] text-[#2a0c06] shadow-lg hover:bg-[#ffc72c] flex items-center justify-center transition cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-5">
          {OFFERS.map((offer, i) => (
            <button
              key={offer.id}
              onClick={() => setIndex(i)}
              aria-label={`Offer ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? 'w-9 bg-[#b8122f]' : 'w-2.5 bg-[#e6cbd1] hover:bg-[#b8122f]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
