'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import { TickerBar } from './TickerBar';

interface FireAndSteamProps {
  onOpen3D: () => void;
}

export function FireAndSteam({ onOpen3D }: FireAndSteamProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [autoSweep, setAutoSweep] = useState(true);
  const draggingRef = useRef(false);

  // Gentle auto-sweep until the visitor interacts with the wipe handle
  useEffect(() => {
    if (!autoSweep) return;
    let t = 0;
    let rafId = 0;
    const step = () => {
      t += 0.014;
      setSplitPct(50 + Math.sin(t) * 26);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [autoSweep]);

  const updateFromClientX = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(92, Math.max(8, pct)));
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="fire-steam" className="relative w-full bg-white overflow-hidden pt-10 pb-2">
      {/* Outlined Marquee Text Behind Top */}
      <div className="overflow-hidden pointer-events-none select-none -mb-7">
        <div className="animate-ticker-slow whitespace-nowrap font-poster text-[74px] sm:text-[108px] leading-none uppercase">
          <span className="text-[#ea580c] mr-6">FIRE &amp; STEAM</span>
          <span className="text-[#7f1323] mr-6">✦</span>
          <span className="text-outline-crimson mr-6">WOK HEI · DIM SUM · FLAME MADE TO ORDER</span>
          <span className="text-[#ea580c] mr-6">FIRE &amp; STEAM</span>
          <span className="text-outline-crimson mr-6">WOK HEI · DIM SUM · FLAME MADE TO ORDER</span>
        </div>
      </div>

      {/* Main Comparison Frame */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-10">
        <div
          ref={frameRef}
          onPointerDown={(e) => {
            setAutoSweep(false);
            draggingRef.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          className="relative w-full h-[430px] sm:h-[520px] md:h-[580px] rounded-[24px] overflow-hidden shadow-[0_28px_70px_rgba(25,10,6,0.28)] select-none touch-none cursor-ew-resize bg-[#160d09]"
        >
          {/* Base Layer: 03 STEAM (Right Side) */}
          <div className="absolute inset-0">
            <img
              src="/images/photos/dim-sum-steam.webp"
              alt="Bamboo dim sum steam station"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45" />
            <div className="absolute bottom-6 right-6 md:right-10 text-right">
              <div className="text-xs font-bold tracking-[0.2em] text-[#ffc72c]">03</div>
              <div className="font-poster text-5xl sm:text-7xl text-white italic leading-none">
                STEAM
              </div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-white/80 uppercase mt-1">
                BAMBOO, SLOW &amp; SOFT
              </div>
            </div>
          </div>

          {/* Clipped Top Layer: 02 FIRE (Left Side) */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src="/images/photos/kitchen-fire.webp"
              alt="Wok fire station at 400 degrees"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/40" />
            <div className="absolute bottom-6 left-6 md:left-10 text-left">
              <div className="text-xs font-bold tracking-[0.2em] text-[#ffc72c]">02</div>
              <div className="font-poster text-5xl sm:text-7xl text-[#ff7a2f] italic leading-none">
                FIRE
              </div>
              <div className="text-[10px] font-bold tracking-[0.18em] text-white/85 uppercase mt-1">
                WOK HEI AT 400°
              </div>
            </div>
          </div>

          {/* Center Hero Overlay */}
          <div className="pointer-events-none absolute top-7 left-0 right-0 z-20 flex flex-col items-center text-center px-4">
            <h2 className="font-poster text-3xl sm:text-4xl md:text-5xl text-white uppercase leading-[0.95] drop-shadow-lg">
              TWO STATIONS.
              <br />
              <span className="text-[#ffc72c]">ONE KITCHEN.</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-2 mb-4 drop-shadow">
              Watch both stations fire up from your table.
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                scrollToBooking();
              }}
              className="pointer-events-auto px-6 py-2.5 rounded-full bg-[#ffc72c] text-[#2a0c06] text-[11px] font-extrabold tracking-[0.12em] uppercase inline-flex items-center gap-2 shadow-xl hover:brightness-105 transition cursor-pointer"
            >
              <span>BOOK A RESERVATION</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Top-Right 3D Venue Picker Card */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              onOpen3D();
            }}
            className="hidden sm:flex flex-col items-center text-center absolute top-6 right-6 z-20 px-5 py-4 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 shadow-2xl cursor-pointer hover:bg-black/70 transition"
          >
            <span className="text-[9px] font-bold tracking-[0.2em] text-[#ffc72c] uppercase mb-1">
              TONIGHT · FROM 6 PM
            </span>
            <span className="text-sm font-bold text-white mb-3">Pick your seat in 3D</span>
            <span className="px-4 py-1.5 rounded-full bg-white text-[#1b1411] text-[10px] font-extrabold tracking-[0.1em] uppercase inline-flex items-center gap-1.5 hover:bg-[#ffc72c] transition">
              EXPLORE THE VENUE <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          {/* Vertical Divider Line & Handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-white/90 shadow-[0_0_16px_rgba(0,0,0,0.6)]"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#1b1411] shadow-[0_6px_24px_rgba(0,0,0,0.45)] flex items-center justify-center">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Outlined Marquee Text Behind Bottom */}
      <div className="overflow-hidden pointer-events-none select-none -mt-5">
        <div className="animate-ticker-slow whitespace-nowrap font-poster text-[70px] sm:text-[102px] leading-none uppercase">
          <span className="text-outline-crimson mr-6">FLAME MADE TO ORDER · WOK HEI · STEAM</span>
          <span className="text-outline-warm mr-6">FLAME MADE TO ORDER · WOK HEI · STEAM</span>
        </div>
      </div>

      <TickerBar />
    </section>
  );
}
