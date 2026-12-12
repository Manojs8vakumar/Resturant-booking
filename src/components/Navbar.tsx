'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpen3D: () => void;
  scrollProgress: number;
}

const NAV_LINKS = [
  { id: 'hero', label: 'HOME' },
  { id: 'cocktails', label: 'COCKTAILS' },
  { id: 'menu-book', label: 'MENU' },
  { id: 'kitchen', label: 'KITCHEN' },
];

export function Navbar({ onOpen3D, scrollProgress }: NavbarProps) {
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [runnerX, setRunnerX] = useState(14);
  const [runnerDir, setRunnerDir] = useState<1 | -1>(1);
  const [isRunning, setIsRunning] = useState(false);
  const hasMountedRef = useRef(false);
  const prevXRef = useRef(14);
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Move animals onto the active section and stop when they arrive
  useEffect(() => {
    const btn = navBtnRefs.current[activeId];
    if (!btn) return;
    const targetX = Math.max(0, btn.offsetLeft + btn.offsetWidth / 2 - 28);

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      prevXRef.current = targetX;
      setRunnerX(targetX);
      return;
    }

    if (Math.abs(targetX - prevXRef.current) < 4) return;
    setRunnerDir(targetX >= prevXRef.current ? 1 : -1);
    prevXRef.current = targetX;
    setRunnerX(targetX);
    setIsRunning(true);

    if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
    stopTimerRef.current = setTimeout(() => {
      setIsRunning(false);
    }, 700);

    return () => {
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
    };
  }, [activeId]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    if (NAV_LINKS.some((l) => l.id === id)) {
      setActiveId(id);
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-3 right-3 md:right-6 left-3 md:left-auto z-50 pointer-events-none flex flex-col items-end">
      <div className="w-full md:w-fit ml-auto pointer-events-auto relative rounded-full bg-gradient-to-r from-[#7f1323]/95 via-[#9b152a]/95 to-[#7a1120]/95 backdrop-blur-md border border-[#ffc72c]/55 shadow-[0_12px_36px_rgba(32,6,8,0.45)] px-3.5 md:px-4 py-2 flex items-center justify-between md:justify-end gap-3 lg:gap-4 overflow-hidden">
        {/* Subtle scroll progress bar at bottom of pill */}
        <div
          className="absolute bottom-0 left-0 h-[2.5px] bg-[#ffc72c] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(4, scrollProgress * 100))}%` }}
        />

        {/* Brand mark */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-1.5 text-left group cursor-pointer"
          aria-label="The Wok Home"
        >
          <div className="relative flex items-center">
            <svg width="86" height="34" viewBox="0 0 112 44" fill="none" aria-hidden="true">
              <text x="6" y="13" fill="#FFFFFF" fontFamily="var(--font-archivo), sans-serif" fontSize="10" fontWeight="800" letterSpacing="1.5">
                THE
              </text>
              <text x="4" y="38" fill="#FFFFFF" fontFamily="var(--font-anton), sans-serif" fontSize="29" letterSpacing="0.5">
                W
              </text>
              {/* Wok bowl + flame O */}
              <path d="M29 29 C29 36, 46 36, 46 29 Z" fill="#FFFFFF" />
              <path d="M46 29 L62 12" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              <path
                d="M37.5 11 C34 17, 31 21, 35 27 C36 22, 39 21, 38.5 27 C42 23, 43 17, 37.5 11 Z"
                fill="#FF6B2C"
              />
              <path d="M37.5 17 C36 20, 35.5 23, 37.5 26 C39 23, 39 20, 37.5 17 Z" fill="#FFC72C" />
              <text x="53" y="38" fill="#FFFFFF" fontFamily="var(--font-anton), sans-serif" fontSize="29" letterSpacing="0.5">
                K
              </text>
            </svg>
          </div>
        </button>

        {/* Desktop Nav with bigger animals that run to the clicked section and stop */}
        <nav className="hidden md:flex relative items-center gap-2 lg:gap-4 pt-3.5">
          {/* Runway above nav pills: animals dash to active section then pause */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 left-0 right-0 h-5 overflow-visible z-20"
          >
            <div
              className="absolute top-0 flex items-end gap-1.5 transition-[left] duration-700 ease-in-out"
              style={{
                left: `${runnerX}px`,
                transform: `scaleX(${runnerDir})`,
              }}
            >
              {/* Hopping Cream Bunny */}
              <svg
                width="20"
                height="17"
                viewBox="0 0 24 20"
                className={`drop-shadow ${isRunning ? 'animate-animal-bounce' : ''}`}
                style={{ animationDelay: '0.1s' }}
              >
                <ellipse cx="10" cy="13" rx="6" ry="4" fill="#fff7eb" />
                <circle cx="15.5" cy="9.5" r="3.2" fill="#fff7eb" />
                <ellipse cx="14.5" cy="4.5" rx="1.2" ry="3.5" fill="#fff7eb" transform="rotate(-10 14.5 4.5)" />
                <ellipse cx="16.5" cy="4.8" rx="1.1" ry="3.2" fill="#ffd6dc" transform="rotate(8 16.5 4.8)" />
                <circle cx="3.8" cy="12" r="1.8" fill="#ffffff" />
                <circle cx="17" cy="9" r="0.7" fill="#2a0c06" />
                <rect
                  x="7"
                  y="15.5"
                  width="2"
                  height="3.5"
                  rx="1"
                  fill="#f5e6d3"
                  className={isRunning ? 'animate-animal-leg-a' : ''}
                />
                <rect
                  x="13"
                  y="15.5"
                  width="2"
                  height="3.5"
                  rx="1"
                  fill="#fff7eb"
                  className={isRunning ? 'animate-animal-leg-b' : ''}
                />
              </svg>

              {/* Running Golden Fox / Tiger Cub */}
              <svg
                width="28"
                height="19"
                viewBox="0 0 32 20"
                className={`drop-shadow ${isRunning ? 'animate-animal-bounce' : ''}`}
              >
                {/* Bushy Tail */}
                <path d="M5 10 Q0 6 2 13 Q4 15 8 12 Z" fill="#ff7a2f" />
                <circle cx="2" cy="11" r="1.5" fill="#fff4d6" />
                {/* Body & Head */}
                <ellipse cx="14" cy="12" rx="7.5" ry="4.2" fill="#ffb703" />
                <circle cx="22.5" cy="9" r="3.8" fill="#ffb703" />
                {/* Ears */}
                <polygon points="19.5,6.5 21,2.5 22.8,6" fill="#ff7a2f" />
                <polygon points="22.5,6 24.5,2.5 25.5,6.8" fill="#ff7a2f" />
                {/* Eye & Nose */}
                <circle cx="24" cy="8.5" r="0.8" fill="#2a0c06" />
                <circle cx="26.2" cy="9.6" r="0.8" fill="#2a0c06" />
                {/* Running Legs */}
                <rect
                  x="9"
                  y="14.5"
                  width="2.2"
                  height="4.5"
                  rx="1"
                  fill="#e88d00"
                  className={isRunning ? 'animate-animal-leg-b' : ''}
                />
                <rect
                  x="12"
                  y="14.5"
                  width="2.2"
                  height="4.5"
                  rx="1"
                  fill="#ffc72c"
                  className={isRunning ? 'animate-animal-leg-a' : ''}
                />
                <rect
                  x="17"
                  y="14.5"
                  width="2.2"
                  height="4.5"
                  rx="1"
                  fill="#e88d00"
                  className={isRunning ? 'animate-animal-leg-a' : ''}
                />
                <rect
                  x="19.5"
                  y="14.5"
                  width="2.2"
                  height="4.5"
                  rx="1"
                  fill="#ffc72c"
                  className={isRunning ? 'animate-animal-leg-b' : ''}
                />
              </svg>
            </div>
          </div>

          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  navBtnRefs.current[item.id] = el;
                }}
                onClick={() => scrollTo(item.id)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.14em] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-[#ffd54f] to-[#f4b000] text-[#3a120a] shadow-[0_2px_10px_rgba(255,199,44,0.45)]'
                    : 'text-white/90 hover:text-[#ffc72c]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="#menu-book"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('menu-book');
            }}
            className="px-4 py-1.5 rounded-full border border-[#ffc72c]/70 text-white text-[11px] font-bold tracking-[0.1em] hover:bg-[#ffc72c]/15 transition cursor-pointer"
          >
            MENU CARD
          </a>
          <button
            onClick={() => scrollTo('booking')}
            className="pl-4 pr-1.5 py-1 rounded-full bg-gradient-to-b from-[#ffd54f] to-[#f4b000] text-[#2a0c06] text-[11px] font-extrabold tracking-[0.08em] flex items-center gap-2.5 hover:brightness-105 transition shadow-[0_3px_14px_rgba(255,199,44,0.4)] cursor-pointer"
          >
            <span>BOOK A TABLE</span>
            <span className="w-6 h-6 rounded-full bg-[#b8122f] text-white flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => scrollTo('booking')}
            className="px-3 py-1.5 rounded-full bg-[#ffc72c] text-[#2a0c06] text-[10px] font-extrabold tracking-wider"
          >
            BOOK
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 w-64 ml-auto pointer-events-auto rounded-2xl bg-[#6b111b]/98 border border-[#ffc72c]/40 p-4 flex flex-col gap-2 shadow-2xl">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold tracking-[0.14em] text-white hover:bg-white/10"
            >
              {item.label}
            </button>
          ))}
          <a
            href="#menu-book"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('menu-book');
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold tracking-[0.14em] text-[#ffc72c] bg-white/5 block"
          >
            MENU CARD
          </a>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpen3D();
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold tracking-[0.14em] text-white/85 hover:bg-white/10"
          >
            BOOK IN 3D VIEW
          </button>
        </div>
      )}
    </header>
  );
}
