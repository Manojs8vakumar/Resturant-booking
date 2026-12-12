'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X, Plus } from 'lucide-react';
import { DISHES, DishItem, RESTAURANT_INFO } from '@/data/restaurant';
import { TickerBar } from './TickerBar';

interface HeroRotatingTableProps {
  onAddDishToTable: (dish: DishItem) => void;
}

function getLiveOpenStatus() {
  const now = new Date();
  const day = now.getDay();
  if (day === RESTAURANT_INFO.closedDayIndex) {
    return { open: false, text: 'CLOSED TODAY · OPENS TOMORROW 12:00' };
  }
  const mins = now.getHours() * 60 + now.getMinutes();
  const openMins = RESTAURANT_INFO.hours.openHour * 60 + RESTAURANT_INFO.hours.openMinute;
  const closeMins = RESTAURANT_INFO.hours.closeHour * 60 + RESTAURANT_INFO.hours.closeMinute;
  if (mins >= openMins && mins <= closeMins) {
    return { open: true, text: `OPEN NOW · UNTIL ${RESTAURANT_INFO.hours.closeLabel}` };
  }
  return { open: false, text: 'OPENS AT 12:00 · UNTIL 23:30' };
}

export function HeroRotatingTable({ onAddDishToTable }: HeroRotatingTableProps) {
  const heroDishes = useMemo(() => DISHES.filter((d) => d.featuredOnHero), []);
  // Start on index 2 (Kung Pao Prawns) just like screenshot 01!
  const [activeIndex, setActiveIndex] = useState(2);
  const [rotationDeg, setRotationDeg] = useState(-2 * 45);
  const [inspectOpen, setInspectOpen] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [decodedMap, setDecodedMap] = useState<Record<string, boolean>>({});
  const [openStatus, setOpenStatus] = useState({ open: true, text: 'OPEN NOW · UNTIL 23:30' });

  const dragRef = useRef<{
    dragging: boolean;
    startAngle: number;
    startRotation: number;
  }>({ dragging: false, startAngle: 0, startRotation: -90 });
  const tableCenterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpenStatus(getLiveOpenStatus());
  }, []);

  // Auto-rotate table through dishes while keeping dish ingredients & callout visible
  useEffect(() => {
    if (!autoRotate) return;
    const timer = setInterval(() => {
      if (dragRef.current.dragging) return;
      setInspectOpen(true);
      setActiveIndex((prev) => {
        const next = (prev + 1) % heroDishes.length;
        setRotationDeg((deg) => deg - 360 / heroDishes.length);
        return next;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [autoRotate, heroDishes.length]);

  // Progressive image decode: load small thumb first, swap hi-res after decode()
  useEffect(() => {
    heroDishes.forEach((dish) => {
      const img = new window.Image();
      img.src = dish.image;
      if (img.decode) {
        img
          .decode()
          .then(() => {
            setDecodedMap((prev) => ({ ...prev, [dish.id]: true }));
          })
          .catch(() => {
            setDecodedMap((prev) => ({ ...prev, [dish.id]: true }));
          });
      } else {
        img.onload = () => setDecodedMap((prev) => ({ ...prev, [dish.id]: true }));
      }
    });
  }, [heroDishes]);

  const stepAngle = 360 / heroDishes.length; // 45deg

  const goTo = (nextIdx: number, openCallout = false) => {
    setInspectOpen(openCallout);
    const total = heroDishes.length;
    const wrapped = ((nextIdx % total) + total) % total;
    // Choose shortest angular path
    const targetMod = -wrapped * stepAngle;
    const currentMod = rotationDeg % 360;
    let delta = targetMod - currentMod;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    setRotationDeg((prev) => prev + delta);
    setActiveIndex(wrapped);
  };

  const getPointerAngle = (clientX: number, clientY: number) => {
    const el = tableCenterRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (autoRotate) setAutoRotate(false);
    if (inspectOpen) setInspectOpen(false);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      dragging: true,
      startAngle: getPointerAngle(e.clientX, e.clientY),
      startRotation: rotationDeg,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.dragging) return;
    const currentAngle = getPointerAngle(e.clientX, e.clientY);
    let delta = currentAngle - dragRef.current.startAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    setRotationDeg(dragRef.current.startRotation + delta);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.dragging) return;
    dragRef.current.dragging = false;
    // Snap to nearest dish
    const snappedSteps = Math.round(-rotationDeg / stepAngle);
    const total = heroDishes.length;
    const wrapped = ((snappedSteps % total) + total) % total;
    setRotationDeg(-snappedSteps * stepAngle);
    setActiveIndex(wrapped);
  };

  const activeDish = heroDishes[activeIndex];

  return (
    <section
      id="hero"
      className="relative min-h-[94vh] lg:min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[radial-gradient(ellipse_at_25%_45%,#6e2815_0%,#4e1b0e_46%,#2c0d07_100%)] text-white pt-24"
    >
      {/* Subtle top-left glow */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#b8122f]/25 blur-[110px]" />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-14 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 pb-8">
        {/* Left Dish Info Column */}
        <div className="lg:col-span-5 flex flex-col items-start z-20 pt-2 lg:pt-0">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-[11px] leading-tight text-[#ff6b2c] font-bold tracking-widest border-r border-white/20 pr-3">
              镬<br />气
            </span>
            <span className="text-[11px] font-bold tracking-[0.2em] text-white/80 uppercase">
              {RESTAURANT_INFO.tagline}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.18em] text-white/75 mb-2">
            <span>{activeDish.code} / 08</span>
            <span className="w-6 h-[1px] bg-white/35" />
            <span className="text-[#ffc72c] uppercase">{activeDish.category}</span>
          </div>

          <h1 className="font-poster uppercase leading-[0.94] text-[56px] sm:text-[72px] xl:text-[88px] tracking-tight mb-4">
            <span className="block text-white">{activeDish.line1}</span>
            <span className="block text-[#ffc72c]">{activeDish.line2}</span>
          </h1>

          <p className="text-sm sm:text-[15px] text-white/80 max-w-md leading-relaxed mb-6">
            {activeDish.description}
          </p>

          {/* Price + View Dish CTA */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-4 h-4 rounded-[3px] border flex items-center justify-center ${
                  activeDish.veg ? 'border-emerald-400' : 'border-rose-400'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    activeDish.veg ? 'bg-emerald-400' : 'bg-rose-400'
                  }`}
                />
              </span>
              <span className="font-poster text-3xl sm:text-4xl tracking-tight text-white">
                ₹{activeDish.price}
              </span>
            </div>

            <button
              onClick={() => setInspectOpen((v) => !v)}
              className="px-6 py-3 rounded-full bg-white text-[#2c0d07] text-[11px] font-extrabold tracking-[0.14em] uppercase flex items-center gap-2 hover:bg-[#ffc72c] transition-colors shadow-[0_8px_24px_rgba(0,0,0,0.3)] cursor-pointer"
            >
              <span>{inspectOpen ? 'CLOSE DISH' : 'VIEW THE DISH'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Arrows, 8-step indicator & small left-side floating round AUTO button */}
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => goTo(activeIndex - 1)}
              className="w-10 h-10 rounded-full border border-white/25 hover:border-[#ffc72c] hover:text-[#ffc72c] flex items-center justify-center transition cursor-pointer"
              aria-label="Previous dish"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {heroDishes.map((d, idx) => (
                <button
                  key={d.id}
                  onClick={() => goTo(idx)}
                  aria-label={`Select ${d.name}`}
                  className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-[#ffc72c]'
                      : 'w-3.5 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => goTo(activeIndex + 1)}
              className="w-10 h-10 rounded-full border border-white/25 hover:border-[#ffc72c] hover:text-[#ffc72c] flex items-center justify-center transition cursor-pointer"
              aria-label="Next dish"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setAutoRotate((prev) => {
                  const next = !prev;
                  setInspectOpen(next);
                  return next;
                });
              }}
              aria-pressed={autoRotate}
              aria-label="Toggle auto-rotate table"
              className={`ml-1 w-11 h-11 rounded-full aspect-square flex flex-col items-center justify-center text-[9px] font-extrabold tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer shadow-[0_8px_20px_rgba(0,0,0,0.42)] ${
                autoRotate
                  ? 'bg-[#ffc72c] text-[#2c0d07] ring-2 ring-white/80 scale-105'
                  : 'bg-white text-[#2c0d07] hover:bg-[#ffc72c]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full mb-0.5 ${
                  autoRotate ? 'bg-[#b8122f] animate-ping' : 'bg-[#b8122f]/60'
                }`}
              />
              <span>AUTO</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[10px] tracking-[0.18em] text-white/55 uppercase">
            <span className="w-3.5 h-3.5 rounded-full border border-white/40 inline-block" />
            <span>DRAG THE TABLE · TAP THE DISH TO SEE WHAT&apos;S INSIDE</span>
          </div>
        </div>

        {/* Right Rotating Table Stage */}
        <div className="lg:col-span-7 relative h-[430px] sm:h-[520px] lg:h-[620px] flex items-center justify-center lg:justify-end">
          {/* Circular Rotating Table — shrink-0 + aspect-square guarantees a true circle at all widths */}
          <div
            ref={tableCenterRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative shrink-0 aspect-square w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] lg:w-[880px] lg:h-[880px] lg:translate-x-[20%] lg:translate-y-[16%] rounded-full select-none touch-none cursor-grab active:cursor-grabbing shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            style={{
              backgroundImage: 'url(/images/linen.webp)',
              backgroundSize: '420px 420px',
              boxShadow:
                'inset 0 0 60px rgba(72, 34, 18, 0.28), 0 30px 90px rgba(0, 0, 0, 0.65)',
            }}
          >
            {/* Cream stitched outer rim */}
            <div className="absolute inset-3 rounded-full border border-[#8a5d3b]/20 pointer-events-none" />

            {/* Rotating inner disc */}
            <div
              className="absolute inset-0 rounded-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `rotate(${rotationDeg}deg)`,
                transitionDuration: dragRef.current.dragging ? '0ms' : '700ms',
              }}
            >
              {/* Curved watermark text on the linen tablecloth */}
              <svg
                viewBox="0 0 500 500"
                className="absolute inset-[22%] w-[56%] h-[56%] pointer-events-none opacity-45"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="tableRingPath"
                    d="M 250, 250 m -175, 0 a 175,175 0 1,1 350,0 a 175,175 0 1,1 -350,0"
                  />
                </defs>
                <circle
                  cx="250"
                  cy="250"
                  r="195"
                  fill="none"
                  stroke="#9c7a5b"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                <circle
                  cx="250"
                  cy="250"
                  r="152"
                  fill="none"
                  stroke="#9c7a5b"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <text
                  fill="#8b694a"
                  fontSize="21"
                  fontWeight="800"
                  letterSpacing="8"
                  fontFamily="var(--font-archivo), sans-serif"
                >
                  <textPath href="#tableRingPath" startOffset="0%">
                    SEA · FIRE &amp; SMOKE · THE WOK · SEA · FIRE &amp; SMOKE ·
                  </textPath>
                </text>
              </svg>

              {/* 8 Dishes arranged in a ring */}
              {heroDishes.map((dish, idx) => {
                // Place dish 0 at angle 195° (front-left toward the reader on desktop!)
                const baseAngle = idx * stepAngle + 195;
                const rad = (baseAngle * Math.PI) / 180;
                const radiusPct = 36.5;
                const leftPct = 50 + Math.cos(rad) * radiusPct;
                const topPct = 50 + Math.sin(rad) * radiusPct;
                const isActive = idx === activeIndex;
                const dishSrc = decodedMap[dish.id] ? dish.image : dish.thumb;

                return (
                  <div
                    key={dish.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isActive) {
                        setInspectOpen((v) => !v);
                      } else {
                        goTo(idx, true);
                      }
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      width: '24%',
                      height: '24%',
                      zIndex: isActive ? 25 : 10,
                    }}
                  >
                    {/* Counter-rotate plate so food always faces upright */}
                    <div
                      className="relative w-full h-full flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        transform: `rotate(${-rotationDeg}deg) scale(${
                          isActive ? (inspectOpen ? 1.24 : 1.08) : 0.92
                        })`,
                      }}
                    >
                      {/* Orange painterly brush halo on active dish */}
                      {isActive && (
                        <svg
                          viewBox="0 0 220 220"
                          className="absolute -inset-[17%] w-[134%] h-[134%] pointer-events-none animate-[spin_28s_linear_infinite]"
                          aria-hidden="true"
                        >
                          <circle
                            cx="110"
                            cy="110"
                            r="96"
                            fill="none"
                            stroke="#ea580c"
                            strokeWidth="8"
                            strokeDasharray="160 18 85 12 120 14"
                            strokeOpacity="0.65"
                          />
                          <circle
                            cx="110"
                            cy="110"
                            r="89"
                            fill="none"
                            stroke="#f97316"
                            strokeWidth="4"
                            strokeDasharray="90 14 140 20"
                            strokeOpacity="0.55"
                          />
                          <circle
                            cx="110"
                            cy="110"
                            r="103"
                            fill="none"
                            stroke="#fb923c"
                            strokeWidth="2.5"
                            strokeDasharray="45 25 70 18"
                            strokeOpacity="0.5"
                          />
                        </svg>
                      )}

                      {/* Dish Name & Flavour Type Callout with Leader Arrow right on the clicked dish */}
                      {isActive && inspectOpen && (
                        <div className="absolute -top-24 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex flex-col items-center">
                          <div className="px-3.5 py-2 rounded-2xl bg-[#240a06]/95 backdrop-blur-md border border-[#ffc72c] shadow-[0_12px_30px_rgba(0,0,0,0.6)] text-center whitespace-nowrap">
                            <div className="font-poster text-sm sm:text-base tracking-wide text-white uppercase leading-none">
                              {dish.name}
                            </div>
                            <div className="text-[10px] font-bold tracking-[0.12em] text-[#ffc72c] uppercase mt-1">
                              {dish.flavourType}
                            </div>
                          </div>
                          {/* Curved/Straight Leader Arrow pointing down onto the dish */}
                          <svg width="24" height="28" viewBox="0 0 24 28" className="-mt-0.5 drop-shadow">
                            <path
                              d="M12 0 L12 22 M7 17 L12 24 L17 17"
                              fill="none"
                              stroke="#ffc72c"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <circle cx="12" cy="25" r="2.5" fill="#ffffff" />
                          </svg>
                        </div>
                      )}

                      {/* Loose flying ingredients with pointer arrows when dish is opened */}
                      {isActive &&
                        dish.props?.map((prop, pIdx) => {
                          const pRad = (prop.angle * Math.PI) / 180;
                          const tx = inspectOpen ? Math.cos(pRad) * (prop.dist * 0.72) : 0;
                          const ty = inspectOpen ? Math.sin(pRad) * (prop.dist * 0.72) : 0;
                          const arrowAngle = prop.angle + 180;
                          return (
                            <div
                              key={pIdx}
                              className="absolute left-1/2 top-1/2 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                              style={{
                                width: `${prop.size}px`,
                                height: `${prop.size}px`,
                                opacity: inspectOpen ? 1 : 0,
                                transform: `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(${
                                  inspectOpen ? 1 : 0.25
                                })`,
                                zIndex: 30,
                              }}
                            >
                              {/* Small radial pointer arrow toward the plate */}
                              {inspectOpen && (
                                <svg
                                  width="36"
                                  height="14"
                                  viewBox="0 0 36 14"
                                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                                  style={{
                                    transform: `translate(-50%, -50%) rotate(${arrowAngle}deg) translateX(36px)`,
                                  }}
                                >
                                  <line
                                    x1="0"
                                    y1="7"
                                    x2="28"
                                    y2="7"
                                    stroke="#ffc72c"
                                    strokeWidth="1.5"
                                    strokeDasharray="3 2"
                                  />
                                  <polygon points="27,3 35,7 27,11" fill="#ffc72c" />
                                </svg>
                              )}
                              <img
                                src={prop.src}
                                alt={prop.label}
                                style={{ transform: `rotate(${inspectOpen ? pIdx * 24 - 20 : 0}deg)` }}
                                className="w-full h-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
                              />
                              {inspectOpen && (
                                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded bg-[#2c0d07]/95 border border-[#ffc72c]/40 text-[#ffc72c] text-[9px] font-bold tracking-wider uppercase shadow">
                                  {prop.label}
                                </span>
                              )}
                            </div>
                          );
                        })}

                      <img
                        src={dishSrc}
                        alt={dish.name}
                        draggable={false}
                        className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.35)] group-hover:scale-[1.03] transition-transform"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dish Quick-Inspect Floating Card when opened */}
          {inspectOpen && (
            <div className="absolute top-4 right-4 z-30 bg-[#2c0d07]/95 backdrop-blur-md border border-[#ffc72c]/50 rounded-2xl p-4 max-w-[260px] shadow-2xl">
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#ffc72c] uppercase">
                  KEY INGREDIENTS
                </span>
                <button
                  onClick={() => setInspectOpen(false)}
                  className="text-white/70 hover:text-white cursor-pointer"
                  aria-label="Close details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-white/85 mb-3">
                {activeDish.props?.map((p) => p.label).join(' · ')}
              </p>
              <button
                onClick={() => {
                  onAddDishToTable(activeDish);
                  setInspectOpen(false);
                }}
                className="w-full py-2 rounded-full bg-[#ffc72c] text-[#2c0d07] text-[11px] font-extrabold tracking-wider uppercase flex items-center justify-center gap-1.5 hover:brightness-105 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                ADD TO MY TABLE · ₹{activeDish.price}
              </button>
            </div>
          )}

          {/* Open Now live pill bottom right */}
          <div className="absolute bottom-3 right-2 sm:right-6 z-20 px-4 py-1.5 rounded-full bg-[#3a2820]/85 backdrop-blur-md border border-white/15 flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-white uppercase shadow-lg">
            <span
              className={`w-2 h-2 rounded-full ${
                openStatus.open ? 'bg-[#d4e157] animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span>{openStatus.text}</span>
          </div>
        </div>
      </div>

      {/* Bottom Ticker */}
      <TickerBar className="relative z-20" />
    </section>
  );
}
