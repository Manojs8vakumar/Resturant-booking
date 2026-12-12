'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Box, CheckCircle2, Minus, Plus, Utensils } from 'lucide-react';
import { DISHES, RESTAURANT_INFO, SEAT_ZONES, SeatZone, TIME_SLOTS } from '@/data/restaurant';

interface BookingSectionProps {
  selectedZone: SeatZone['id'];
  onSelectZone: (zone: SeatZone['id']) => void;
  onOpen3D: () => void;
  orderMap: Record<string, number>;
  selectedComboLabel: string | null;
}

interface DayChip {
  key: string;
  dayName: string;
  dateNum: string;
  label: string;
  closed: boolean;
}

function buildUpcomingDays(): DayChip[] {
  const days: DayChip[] = [];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const weekdayIdx = d.getDay();
    const closed = weekdayIdx === RESTAURANT_INFO.closedDayIndex;
    const dayName =
      i === 0 ? 'Today' : i === 1 ? 'Tmrw' : d.toLocaleDateString('en-US', { weekday: 'short' });
    const dateNum = d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    days.push({
      key: d.toISOString().slice(0, 10),
      dayName,
      dateNum,
      label: `${dayName}, ${dateNum}`,
      closed,
    });
  }
  return days;
}

const ROTATING_PHOTOS = [
  '/images/photos/terrace.webp',
  '/images/photos/interior-1.webp',
  '/images/photos/cocktail-1.webp',
  '/images/photos/interior-2.webp',
];

export function BookingSection({
  selectedZone,
  onSelectZone,
  onOpen3D,
  orderMap,
  selectedComboLabel,
}: BookingSectionProps) {
  const dayChips = useMemo(() => buildUpcomingDays(), []);
  const firstOpenDay = useMemo(() => dayChips.find((d) => !d.closed) || dayChips[0], [dayChips]);

  const [selectedDayKey, setSelectedDayKey] = useState(firstOpenDay.key);
  const [selectedTime, setSelectedTime] = useState('7:30 PM');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [photoIdx, setPhotoIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhotoIdx((i) => (i + 1) % ROTATING_PHOTOS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const activeDay = dayChips.find((d) => d.key === selectedDayKey) || firstOpenDay;
  const activeZone = SEAT_ZONES.find((z) => z.id === selectedZone) || SEAT_ZONES[1];

  const preOrderItems = Object.entries(orderMap)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const dish = DISHES.find((d) => d.id === id);
      return dish ? { name: dish.name, qty, price: dish.price } : null;
    })
    .filter(Boolean) as { name: string; qty: number; price: number }[];

  const preOrderCount = preOrderItems.reduce((s, i) => s + i.qty, 0);
  const preOrderTotal = preOrderItems.reduce((s, i) => s + i.qty * i.price, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dateLabel: activeDay.label,
          time: selectedTime,
          zone: activeZone.name,
          guests,
          name,
          phone,
          preOrderTotal,
          preOrderItems,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Please check your details.');
      } else {
        setConfirmedId(data.booking?.id || 'WOK-2026');
      }
    } catch {
      setErrorMsg('Network error submitting your booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="w-full bg-white py-10 md:py-16 px-4 md:px-10">
      <div className="max-w-[1280px] mx-auto rounded-[28px] overflow-hidden border border-[#eae1d8] bg-[#fcf9f5] shadow-[0_24px_64px_rgba(30,10,6,0.12)] grid grid-cols-1 lg:grid-cols-12">
        {/* Mobile Cover Photo Header */}
        <div className="lg:hidden relative h-44 overflow-hidden">
          <img
            src={ROTATING_PHOTOS[photoIdx]}
            alt="The Wok oceanfront seating"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f0c09]/90 via-[#1f0c09]/40 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="text-[10px] font-bold tracking-[0.18em] text-[#ffc72c] uppercase">
              RESERVATIONS
            </span>
            <h2 className="font-poster text-4xl uppercase leading-none">BOOK A TABLE.</h2>
          </div>
        </div>

        {/* Left Form Controls */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 p-6 sm:p-8 md:p-10 space-y-5">
          <div className="hidden lg:block">
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#b8122f] uppercase mb-1">
              RESERVATIONS · BY THE SEA
            </div>
            <h2 className="font-poster text-5xl text-[#1b1411] uppercase leading-none">
              BOOK A <span className="text-[#b8122f]">TABLE.</span>
            </h2>
          </div>

          {/* Carried-over Pre-order or Combo Pill */}
          {(preOrderCount > 0 || selectedComboLabel) && (
            <div className="px-4 py-2.5 rounded-xl bg-[#fff7dc] border border-[#f5b400]/50 flex items-center justify-between gap-3 text-xs text-[#3f1e0e]">
              <div className="flex items-center gap-2 font-semibold">
                <Utensils className="w-4 h-4 text-[#b8122f] shrink-0" />
                {preOrderCount > 0 ? (
                  <span>
                    Pre-order · <strong>₹{preOrderTotal.toLocaleString('en-IN')}</strong> ·{' '}
                    {preOrderCount} {preOrderCount === 1 ? 'dish' : 'dishes'} attached
                  </span>
                ) : (
                  <span>
                    Selected feast: <strong>{selectedComboLabel}</strong>
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#b8122f]">
                CARRIED TO TICKET
              </span>
            </div>
          )}

          {/* Date Chips */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.18em] text-[#7c665d] uppercase mb-2">
              1. PICK A DAY
            </label>
            <div className="flex flex-wrap gap-2">
              {dayChips.map((day) => {
                const selected = day.key === selectedDayKey;
                return (
                  <button
                    key={day.key}
                    type="button"
                    disabled={day.closed}
                    onClick={() => setSelectedDayKey(day.key)}
                    className={`px-3.5 py-2 rounded-xl text-left border transition ${
                      day.closed
                        ? 'bg-neutral-100 border-neutral-200 text-neutral-400 cursor-not-allowed line-through'
                        : selected
                        ? 'bg-[#b8122f] border-[#b8122f] text-white shadow cursor-pointer'
                        : 'bg-white border-[#e5dbd1] text-[#2a1c17] hover:border-[#b8122f]/50 cursor-pointer'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                      {day.closed ? 'Closed' : day.dayName}
                    </div>
                    <div className="text-xs font-extrabold">{day.dateNum}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Chips */}
          <div>
            <label className="block text-[10px] font-bold tracking-[0.18em] text-[#7c665d] uppercase mb-2">
              2. SEATING TIME
            </label>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => {
                const selected = slot === selectedTime;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                      selected
                        ? 'bg-[#1b1411] border-[#1b1411] text-[#ffc72c]'
                        : 'bg-white border-[#e5dbd1] text-[#3a2a24] hover:border-[#1b1411]/40'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Seat Zones with Photos */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[10px] font-bold tracking-[0.18em] text-[#7c665d] uppercase">
                3. SEAT ZONE
              </label>
              <button
                type="button"
                onClick={onOpen3D}
                className="text-[11px] font-extrabold text-[#b8122f] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Box className="w-3.5 h-3.5" />
                Pick in 3D view
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SEAT_ZONES.map((zone) => {
                const selected = zone.id === selectedZone;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => onSelectZone(zone.id)}
                    className={`relative rounded-xl overflow-hidden text-left border-2 transition cursor-pointer ${
                      selected
                        ? 'border-[#b8122f] shadow-md'
                        : 'border-transparent hover:border-[#d8ccc0]'
                    }`}
                  >
                    <div className="h-20 relative">
                      <img
                        src={zone.image}
                        alt={zone.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <div className="absolute bottom-1.5 left-2 right-2 text-white">
                        <div className="text-xs font-extrabold leading-tight">{zone.name}</div>
                        <div className="text-[9px] text-white/75">{zone.capacity}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guests + Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-4">
              <label className="block text-[10px] font-bold tracking-[0.18em] text-[#7c665d] uppercase mb-1.5">
                GUESTS
              </label>
              <div className="h-11 rounded-xl bg-white border border-[#e5dbd1] px-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-8 h-8 rounded-lg hover:bg-[#f5efe6] flex items-center justify-center cursor-pointer"
                  aria-label="Decrease guests"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-poster text-xl text-[#1b1411]">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                  className="w-8 h-8 rounded-lg hover:bg-[#f5efe6] flex items-center justify-center cursor-pointer"
                  aria-label="Increase guests"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="booking-name"
                className="block text-[10px] font-bold tracking-[0.18em] text-[#7c665d] uppercase mb-1.5"
              >
                YOUR NAME
              </label>
              <input
                id="booking-name"
                type="text"
                required
                placeholder="Aarav Mehta"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 rounded-xl bg-white border border-[#e5dbd1] px-3.5 text-sm focus:outline-none focus:border-[#b8122f]"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="booking-phone"
                className="block text-[10px] font-bold tracking-[0.18em] text-[#7c665d] uppercase mb-1.5"
              >
                PHONE
              </label>
              <input
                id="booking-phone"
                type="tel"
                required
                placeholder="+91 98204 51190"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-11 rounded-xl bg-white border border-[#e5dbd1] px-3.5 text-sm focus:outline-none focus:border-[#b8122f]"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="text-xs font-semibold text-[#b8122f] bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg">
              {errorMsg}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="px-7 py-3 rounded-full bg-gradient-to-b from-[#ffd54f] to-[#f4b000] text-[#2a0c06] text-xs font-extrabold tracking-[0.12em] uppercase inline-flex items-center gap-2.5 shadow-[0_8px_22px_rgba(244,176,0,0.4)] hover:brightness-105 disabled:opacity-60 transition cursor-pointer"
            >
              <span>{submitting ? 'REQUESTING...' : 'REQUEST MY TABLE'}</span>
              <span className="w-6 h-6 rounded-full bg-[#b8122f] text-white flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpen3D}
              className="px-5 py-3 rounded-full border border-[#d6c9bd] bg-white text-[#2a1c17] text-xs font-bold tracking-[0.1em] uppercase hover:border-[#b8122f] hover:text-[#b8122f] transition cursor-pointer"
            >
              BOOK IN 3D VIEW
            </button>
          </div>
        </form>

        {/* Right Rotating Photo Panel + Live Ticket */}
        <div className="lg:col-span-5 relative min-h-[380px] bg-[#1a0b0d] flex flex-col justify-between p-6 sm:p-8 overflow-hidden">
          <img
            src={ROTATING_PHOTOS[photoIdx]}
            alt="The Wok venue"
            className="hidden lg:block absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#120709]/92 via-[#120709]/50 to-[#120709]/35" />

          <div className="relative z-10 hidden lg:flex items-center justify-between text-white/80 text-[10px] font-bold tracking-[0.18em] uppercase">
            <span>{RESTAURANT_INFO.address}</span>
            <span className="text-[#ffc72c]">OPEN UNTIL 23:30</span>
          </div>

          {/* Live Paper Reservation Ticket */}
          <div className="relative z-10 mt-auto rounded-2xl bg-[#fdfaf5] text-[#1b1411] p-5 shadow-2xl border border-[#e7ddd2]">
            {confirmedId && (
              <div className="absolute top-4 right-4 px-3 py-1 border-2 border-[#b8122f] text-[#b8122f] font-poster text-lg tracking-wider uppercase -rotate-12 rounded bg-white/95 shadow">
                REQUESTED
              </div>
            )}

            <div className="text-[10px] font-bold tracking-[0.18em] text-[#b8122f] uppercase mb-0.5">
              {confirmedId ? `CONFIRMED REF · ${confirmedId}` : 'LIVE RESERVATION TICKET'}
            </div>
            <div className="font-poster text-2xl uppercase mb-3">THE WOK · TABLE PASS</div>

            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs border-y border-dashed border-[#d9cdc2] py-3">
              <div>
                <div className="text-[9px] font-bold tracking-widest text-[#88746a] uppercase">
                  DATE
                </div>
                <div className="font-bold">{activeDay.label}</div>
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-widest text-[#88746a] uppercase">
                  TIME
                </div>
                <div className="font-bold">{selectedTime}</div>
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-widest text-[#88746a] uppercase">
                  SEAT ZONE
                </div>
                <div className="font-bold">{activeZone.name}</div>
              </div>
              <div>
                <div className="text-[9px] font-bold tracking-widest text-[#88746a] uppercase">
                  PARTY SIZE
                </div>
                <div className="font-bold">
                  {guests} {guests === 1 ? 'Guest' : 'Guests'}
                </div>
              </div>
            </div>

            {preOrderCount > 0 && (
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-[#6f5d56]">Pre-order ({preOrderCount} dishes)</span>
                <span className="font-poster text-lg text-[#b8122f]">
                  ₹{preOrderTotal.toLocaleString('en-IN')}
                </span>
              </div>
            )}

            {confirmedId ? (
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Table requested for {name || 'you'}! Our host desk will confirm via SMS.
                </span>
              </div>
            ) : (
              <div className="mt-3 text-[11px] text-[#7c665d]">
                Guest: <strong className="text-[#1b1411]">{name || 'Pending name'}</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
