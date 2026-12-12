'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COCKTAILS, JELLY_RIBBON_TEXT } from '@/data/restaurant';

gsap.registerPlugin(ScrollTrigger);

const TYPED_WORDS = ['WILDLY', 'SERIOUSLY', 'DELICIOUSLY'];

export function CocktailReel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [wordIndex, setWordIndex] = useState(0);
  const [typedText, setTypedText] = useState('WILDLY');
  const [progress, setProgress] = useState(0);
  const [activeCard, setActiveCard] = useState(1);
  const [ribbonBend, setRibbonBend] = useState({ x: 50, y: 0 });

  // Typewriter cycling headline
  useEffect(() => {
    let charIdx = TYPED_WORDS[wordIndex].length;
    let deleting = true;
    let timeoutId: ReturnType<typeof setTimeout>;

    const step = () => {
      const currentWord = TYPED_WORDS[wordIndex];
      if (deleting) {
        if (charIdx > 0) {
          charIdx--;
          setTypedText(currentWord.slice(0, charIdx));
          timeoutId = setTimeout(step, 55);
        } else {
          deleting = false;
          setWordIndex((w) => (w + 1) % TYPED_WORDS.length);
        }
      } else {
        if (charIdx < currentWord.length) {
          charIdx++;
          setTypedText(currentWord.slice(0, charIdx));
          timeoutId = setTimeout(step, 85);
        } else {
          timeoutId = setTimeout(() => {
            deleting = true;
            step();
          }, 1500);
        }
      }
    };

    timeoutId = setTimeout(step, 1600);
    return () => clearTimeout(timeoutId);
  }, [wordIndex]);

  // GSAP ScrollTrigger pinned horizontal reel on desktop
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const getScrollDistance = () =>
          Math.max(300, track.scrollWidth - window.innerWidth + 120);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            end: () => `+=${getScrollDistance()}`,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                COCKTAILS.length,
                Math.max(1, Math.round(self.progress * (COCKTAILS.length - 1)) + 1)
              );
              setActiveCard(idx);

              // Subtle speed tilt wobble
              const vel = gsap.utils.clamp(-8, 8, self.getVelocity() * -0.0025);
              cardRefs.current.forEach((card, i) => {
                if (!card) return;
                const baseRot = i % 2 === 0 ? -2.5 : 2.2;
                card.style.transform = `rotate(${baseRot + vel}deg)`;
              });
            },
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Jelly ribbon pointer interaction
  const handleRibbonMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yOffset = ((e.clientY - rect.top) / rect.height - 0.5) * 32;
    setRibbonBend({ x: xPct, y: yOffset });
  };

  const nudgeMobile = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: 'smooth' });
    setActiveCard((prev) => Math.min(COCKTAILS.length, Math.max(1, prev + dir)));
  };

  // Dynamic curved SVG path for jelly ribbon
  const cpY1 = 36 + ribbonBend.y;
  const cpY2 = 36 - ribbonBend.y * 0.7;
  const ribbonPath = `M -40 36 Q ${Math.max(15, ribbonBend.x * 0.6) * 14} ${cpY1}, 720 36 T 1480 ${cpY2}`;

  return (
    <section
      id="cocktails"
      ref={sectionRef}
      className="relative w-full bg-white overflow-hidden pt-6 pb-12"
    >
      {/* Interactive Jelly SVG Ribbon */}
      <div
        onPointerMove={handleRibbonMove}
        onPointerLeave={() => setRibbonBend({ x: 50, y: 0 })}
        className="w-full overflow-hidden py-1 cursor-pointer select-none"
      >
        <svg viewBox="0 0 1440 72" className="w-full h-14 md:h-16 overflow-visible">
          <defs>
            <path id="jellyRibbonCurve" d={ribbonPath} />
          </defs>
          <path
            d={ribbonPath}
            fill="none"
            stroke="#5d0e1d"
            strokeWidth="40"
            strokeLinecap="round"
            className="transition-all duration-200 ease-out"
          />
          <text
            fill="#f7efe6"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="4.5"
            fontFamily="var(--font-anton), sans-serif"
            dy="5"
          >
            <textPath href="#jellyRibbonCurve" startOffset="0%">
              {JELLY_RIBBON_TEXT + JELLY_RIBBON_TEXT + JELLY_RIBBON_TEXT}
              <animate
                attributeName="startOffset"
                from="0%"
                to="-50%"
                dur="18s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </svg>
      </div>

      {/* Giant Typewriter Backdrop */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 mt-4">
        <div className="text-xs font-bold tracking-[0.22em] text-[#ea580c] uppercase mb-1 min-h-[18px]">
          {typedText}
          <span className="inline-block w-[2px] h-3.5 bg-[#ea580c] ml-0.5 animate-pulse align-middle" />
        </div>
        <div className="font-poster text-[68px] sm:text-[110px] md:text-[138px] leading-[0.85] text-[#b8122f] uppercase select-none pointer-events-none">
          DELICIOUS.
        </div>
      </div>

      {/* Cocktail Horizontal Track */}
      <div
        ref={trackRef}
        className="relative z-10 -mt-6 md:-mt-10 flex items-center gap-6 md:gap-9 px-6 md:px-14 overflow-x-auto md:overflow-visible no-scrollbar py-8"
      >
        {COCKTAILS.map((c, idx) => (
          <div
            key={c.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{ transform: `rotate(${idx % 2 === 0 ? -2.2 : 2.1}deg)` }}
            className="relative shrink-0 w-[250px] sm:w-[290px] md:w-[310px] h-[340px] sm:h-[380px] rounded-[22px] bg-[#160d0b] shadow-[0_22px_45px_rgba(25,8,6,0.22)] transition-transform duration-300 hover:!rotate-0 hover:-translate-y-2 group"
          >
            {/* Big Floating Orange-Red Number */}
            <span className="absolute -top-7 right-3 z-20 font-poster text-6xl sm:text-7xl text-[#ea4318] leading-none drop-shadow-[0_4px_12px_rgba(255,255,255,0.85)] select-none">
              {c.num}
            </span>

            <div className="relative w-full h-full rounded-[22px] overflow-hidden">
              <img
                src={c.image}
                alt={c.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 text-center">
                <div className="font-poster text-2xl sm:text-3xl text-white uppercase tracking-wide drop-shadow">
                  {c.name}
                </div>
                <p className="text-[11px] text-white/80 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  {c.notes} · ₹{c.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Scroll Progress Pill */}
      <div className="max-w-[1380px] mx-auto px-6 md:px-12 flex items-center justify-between md:justify-end gap-4 mt-2">
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => nudgeMobile(-1)}
            aria-label="Previous cocktail"
            className="w-8 h-8 rounded-full border border-[#dfd5cc] flex items-center justify-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => nudgeMobile(1)}
            aria-label="Next cocktail"
            className="w-8 h-8 rounded-full border border-[#dfd5cc] flex items-center justify-center"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#f5efe6] border border-[#e6ddd3] text-[10px] font-bold tracking-[0.16em] text-[#5b2816] uppercase shadow-sm">
          <span>SCROLL →</span>
          <div className="w-20 h-[2.5px] bg-[#ded3c8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#b8122f] transition-all duration-150"
              style={{ width: `${Math.max(12, progress * 100)}%` }}
            />
          </div>
          <span>
            {String(activeCard).padStart(2, '0')} / {String(COCKTAILS.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
