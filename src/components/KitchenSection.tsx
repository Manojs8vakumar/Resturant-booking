'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { COMBO_DEALS } from '@/data/restaurant';

interface KitchenSectionProps {
  onSelectCombo: (title: string) => void;
}

export function KitchenSection({ onSelectCombo }: KitchenSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Performant ember particle overlay using a single pre-blurred glow sprite
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-render one glowing ember sprite (no per-frame shadowBlur!)
    const sprite = document.createElement('canvas');
    sprite.width = 48;
    sprite.height = 48;
    const sctx = sprite.getContext('2d');
    if (sctx) {
      const grad = sctx.createRadialGradient(24, 24, 1, 24, 24, 24);
      grad.addColorStop(0, 'rgba(255, 245, 200, 1)');
      grad.addColorStop(0.25, 'rgba(255, 170, 45, 0.85)');
      grad.addColorStop(0.6, 'rgba(234, 88, 12, 0.25)');
      grad.addColorStop(1, 'rgba(234, 88, 12, 0)');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 48, 48);
    }

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const embers = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: height * (0.4 + Math.random() * 0.6),
      vy: 0.5 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.6,
      size: 10 + Math.random() * 20,
      alpha: 0.3 + Math.random() * 0.6,
    }));

    let rafId = 0;
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    const tick = () => {
      if (visible) {
        ctx.clearRect(0, 0, width, height);
        for (const e of embers) {
          e.y -= e.vy;
          e.x += e.vx + Math.sin(e.y * 0.02) * 0.35;
          if (e.y < -30) {
            e.y = height + 20;
            e.x = Math.random() * width;
          }
          ctx.globalAlpha = e.alpha;
          ctx.drawImage(sprite, e.x, e.y, e.size, e.size);
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const scrollToMenu = () => {
    document.getElementById('menu-book')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="kitchen" className="relative w-full bg-[#f4f1ee] pb-16">
      {/* Full-width Kitchen Banner */}
      <div className="relative mx-0 md:mx-4 rounded-b-[28px] overflow-hidden bg-[#120c0a] min-h-[440px] md:min-h-[500px] flex items-center">
        <img
          src="/images/photos/kitchen-fire.webp"
          alt="Wok station live fire"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120b08]/92 via-[#120b08]/65 to-[#120b08]/25" />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
        />

        <div className="relative z-10 max-w-[1320px] w-full mx-auto px-6 md:px-14 py-14 pb-28">
          <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-white/75 uppercase mb-3">
            <span className="w-6 h-[1px] bg-white/40" />
            <span>THE KITCHEN</span>
          </div>

          <h2 className="font-poster uppercase text-white text-4xl sm:text-5xl md:text-6xl leading-[0.96] max-w-xl mb-4">
            CLEAN FLAVOURS, FIERCE FIRE,
            <br />
            <span className="text-[#ffc72c]">HONEST</span> INGREDIENTS
          </h2>

          <p className="text-sm text-white/80 max-w-md leading-relaxed mb-6">
            No clutter, no shortcuts. A seasoned wok, a hot flame, and ingredients that speak for
            themselves — filmed live on our line.
          </p>

          <button
            onClick={scrollToMenu}
            className="px-5 py-2.5 rounded-full bg-white/15 hover:bg-[#ffc72c] text-white hover:text-[#2a0c06] border border-white/25 text-[11px] font-bold tracking-[0.14em] uppercase inline-flex items-center gap-2 backdrop-blur-sm transition cursor-pointer"
          >
            <span>SEE THE MENU</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="mt-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-white/65 uppercase">
            <span className="text-[#ffc72c]">01</span>
            <span>FULL FLAME · LIVE FROM THE LINE</span>
          </div>
        </div>
      </div>

      {/* Overlapping 4 Combo Cards */}
      <div className="relative z-20 max-w-[1320px] mx-auto px-5 md:px-10 -mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMBO_DEALS.map((combo) => (
            <article
              key={combo.id}
              onClick={() => onSelectCombo(combo.title)}
              className="group rounded-[22px] bg-white overflow-hidden shadow-[0_14px_34px_rgba(24,10,6,0.12)] hover:-translate-y-1.5 transition-all duration-300 border border-[#ebe3dc] cursor-pointer flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-[#1e120e]">
                <img
                  src={combo.image}
                  alt={combo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />

                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#ffc72c] text-[#2a0c06] text-[10px] font-extrabold tracking-wider uppercase shadow">
                  {combo.badge}
                </span>

                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm text-white text-[10px] font-bold tracking-[0.14em] uppercase">
                  {combo.station}
                </span>

                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white text-[#1b1411] text-[10px] font-bold flex items-center gap-1 shadow">
                  <span>{combo.rating}</span>
                  <Star className="w-3 h-3 fill-[#1b1411] text-[#1b1411]" />
                  <span className="text-black/30">|</span>
                  <span className="text-black/60">{combo.reviews}</span>
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-poster text-xl text-[#1b1411] uppercase tracking-tight">
                    {combo.title}
                  </h3>
                  <p className="text-xs font-medium text-[#b8122f] mt-0.5">{combo.subtitle}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#f0e9e2] flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-[#9c8c84] line-through">
                      ₹{combo.oldPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="font-poster text-xl text-[#1b1411]">
                      ₹{combo.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-md border border-emerald-600/35 bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                    Save ₹{combo.saving.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
