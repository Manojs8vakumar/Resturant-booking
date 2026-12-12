'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DishItem, SeatZone } from '@/data/restaurant';
import { Navbar } from '@/components/Navbar';
import { HeroRotatingTable } from '@/components/HeroRotatingTable';
import { SetYourOwnTable } from '@/components/SetYourOwnTable';
import { KitchenSection } from '@/components/KitchenSection';
import { DiningStrips } from '@/components/DiningStrips';
import { CocktailReel } from '@/components/CocktailReel';
import { OffersSlider } from '@/components/OffersSlider';
import { MenuBook } from '@/components/MenuBook';
import { MoodSection } from '@/components/MoodSection';
import { BookingSection } from '@/components/BookingSection';
import { Venue3DModal } from '@/components/Venue3DModal';
import { Footer } from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [orderMap, setOrderMap] = useState<Record<string, number>>({
    xlb: 3,
    kungpao: 2,
    mango: 2,
    dandan: 1,
    wontons: 1,
  });
  const [selectedZone, setSelectedZone] = useState<SeatZone['id']>('terrace');
  const [modal3DOpen, setModal3DOpen] = useState(false);
  const [selectedComboLabel, setSelectedComboLabel] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Smooth scroll with Lenis synced to GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', (e: { progress?: number }) => {
      ScrollTrigger.update();
      if (typeof e.progress === 'number') {
        setScrollProgress(e.progress);
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleAddDish = (dish: DishItem) => {
    setOrderMap((prev) => ({
      ...prev,
      [dish.id]: (prev[dish.id] || 0) + 1,
    }));
  };

  const handleRemoveDish = (dishId: string) => {
    setOrderMap((prev) => {
      const next = { ...prev };
      const count = next[dishId] || 0;
      if (count <= 1) {
        delete next[dishId];
      } else {
        next[dishId] = count - 1;
      }
      return next;
    });
  };

  const handleClearTable = () => setOrderMap({});

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen w-full bg-white">
      <Navbar onOpen3D={() => setModal3DOpen(true)} scrollProgress={scrollProgress} />

      <HeroRotatingTable
        onAddDishToTable={(dish) => {
          handleAddDish(dish);
          document.getElementById('set-table')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <SetYourOwnTable
        orderMap={orderMap}
        onAdd={handleAddDish}
        onRemove={handleRemoveDish}
        onClear={handleClearTable}
        onProceedToBooking={scrollToBooking}
      />

      {/* Ordered to match Navbar: COCKTAILS -> MENU -> KITCHEN -> BOOK A TABLE */}
      <CocktailReel />

      <MoodSection />

      <MenuBook />

      <OffersSlider />

      <KitchenSection
        onSelectCombo={(title) => {
          setSelectedComboLabel(title);
          scrollToBooking();
        }}
      />

      <DiningStrips />

      <BookingSection
        selectedZone={selectedZone}
        onSelectZone={setSelectedZone}
        onOpen3D={() => setModal3DOpen(true)}
        orderMap={orderMap}
        selectedComboLabel={selectedComboLabel}
      />

      <Footer />

      <Venue3DModal
        open={modal3DOpen}
        selectedZone={selectedZone}
        onSelectZone={setSelectedZone}
        onClose={() => setModal3DOpen(false)}
      />
    </main>
  );
}
