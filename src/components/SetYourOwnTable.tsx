'use client';

import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { DISHES, DishItem, TABLE_TABS } from '@/data/restaurant';
import { TickerBar } from './TickerBar';

export interface TableOrderItem {
  dish: DishItem;
  qty: number;
}

interface SetYourOwnTableProps {
  orderMap: Record<string, number>;
  onAdd: (dish: DishItem) => void;
  onRemove: (dishId: string) => void;
  onClear: () => void;
  onProceedToBooking: () => void;
}

const TABLE_SLOTS = [
  { left: '50%', top: '21%' },
  { left: '78%', top: '43%' },
  { left: '68%', top: '76%' },
  { left: '32%', top: '76%' },
  { left: '22%', top: '43%' },
  { left: '50%', top: '50%' },
  { left: '66%', top: '28%' },
  { left: '34%', top: '28%' },
];

export function SetYourOwnTable({
  orderMap,
  onAdd,
  onRemove,
  onClear,
  onProceedToBooking,
}: SetYourOwnTableProps) {
  const [activeTab, setActiveTab] = useState<DishItem['category']>('To start');
  const [selectedTableDishId, setSelectedTableDishId] = useState<string | null>(null);

  const orderedEntries: TableOrderItem[] = Object.entries(orderMap)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({
      dish: DISHES.find((d) => d.id === id)!,
      qty,
    }))
    .filter((item) => Boolean(item.dish));

  const totalItems = orderedEntries.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = orderedEntries.reduce((acc, item) => acc + item.dish.price * item.qty, 0);

  const visibleDishes = DISHES.filter((d) => d.category === activeTab);

  return (
    <section id="set-table" className="w-full bg-white pt-14 md:pt-20">
      <div className="max-w-[1380px] mx-auto px-5 md:px-10 pb-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left: Big Round Wooden-Rimmed Linen Table */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              onClick={() => setSelectedTableDishId(null)}
              className="relative shrink-0 w-full max-w-[460px] aspect-square rounded-full border-[14px] border-[#5b2816] shadow-[0_24px_60px_rgba(35,14,8,0.22)]"
              style={{
                backgroundImage: 'url(/images/linen.webp)',
                backgroundSize: '360px 360px',
                boxShadow:
                  'inset 0 0 38px rgba(72, 34, 18, 0.25), 0 24px 60px rgba(35, 14, 8, 0.22)',
              }}
            >
              {orderedEntries.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pointer-events-none">
                  <span className="font-poster text-2xl text-[#5b2816]/45 uppercase tracking-wide">
                    YOUR TABLE IS EMPTY
                  </span>
                  <span className="text-xs text-[#5b2816]/55 mt-1">
                    Tap + on any dish to set your table
                  </span>
                </div>
              )}

              {orderedEntries.slice(0, TABLE_SLOTS.length).map((entry, idx) => {
                const pos = TABLE_SLOTS[idx];
                const isSelected = selectedTableDishId === entry.dish.id;
                return (
                  <div
                    key={entry.dish.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTableDishId((prev) =>
                        prev === entry.dish.id ? null : entry.dish.id
                      );
                    }}
                    title={`Click to inspect ${entry.dish.name}`}
                    className={`animate-dish-drop absolute w-[32%] aspect-square rounded-full cursor-pointer group ${
                      isSelected ? 'z-30' : 'z-10'
                    }`}
                    style={{ left: pos.left, top: pos.top }}
                  >
                    {/* Floating Arrow Callout showing Dish Name & Flavour Type */}
                    {isSelected && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute -top-24 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center"
                      >
                        <div className="px-3.5 py-2 rounded-2xl bg-[#1f0a07]/95 backdrop-blur-md border border-[#ffc72c] shadow-2xl text-center whitespace-nowrap">
                          <div className="font-poster text-sm text-white uppercase tracking-wide leading-none">
                            {entry.dish.name}
                          </div>
                          <div className="text-[10px] font-bold tracking-[0.1em] text-[#ffc72c] uppercase mt-1">
                            {entry.dish.flavourType}
                          </div>
                          <div className="mt-1.5 flex items-center justify-center gap-2">
                            <button
                              onClick={() => onRemove(entry.dish.id)}
                              className="px-2 py-0.5 rounded-full bg-white/15 hover:bg-[#b8122f] text-white text-[10px] font-bold cursor-pointer"
                            >
                              −1
                            </button>
                            <span className="text-[10px] text-white/80 font-bold">
                              ₹{entry.dish.price}
                            </span>
                            <button
                              onClick={() => onAdd(entry.dish)}
                              className="px-2 py-0.5 rounded-full bg-[#ffc72c] text-[#2a0c06] text-[10px] font-bold cursor-pointer"
                            >
                              +1
                            </button>
                          </div>
                        </div>
                        <svg width="22" height="22" viewBox="0 0 24 24" className="-mt-0.5 drop-shadow">
                          <path
                            d="M12 0 L12 18 M7 13 L12 20 L17 13"
                            fill="none"
                            stroke="#ffc72c"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <circle cx="12" cy="21" r="2.2" fill="#ffffff" />
                        </svg>
                      </div>
                    )}

                    <img
                      src={entry.dish.image}
                      alt={entry.dish.name}
                      className={`w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)] transition-transform ${
                        isSelected ? 'scale-110' : 'group-hover:scale-105'
                      }`}
                    />
                    {entry.qty > 1 && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#1a120f] text-white text-[10px] font-extrabold shadow-md">
                        × {entry.qty}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center: Heading, Category Tabs & One-Column Dish List */}
          <div className="lg:col-span-4 flex flex-col">
            <h2 className="font-poster text-5xl sm:text-6xl leading-[0.94] text-[#b8122f] uppercase mb-4">
              SET YOUR OWN
              <br />
              TABLE
            </h2>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {TABLE_TABS.map((tab) => {
                const active = tab === activeTab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-[0.1em] uppercase transition cursor-pointer ${
                      active
                        ? 'bg-[#b8122f] text-white shadow-sm'
                        : 'bg-[#f8f5f2] text-[#4b3832] border border-[#e8dfd8] hover:border-[#b8122f]/40'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Dish List */}
            <div className="divide-y divide-[#efe8e1] max-h-[420px] overflow-y-auto pr-1 custom-scrollbar">
              {visibleDishes.map((dish) => {
                const qty = orderMap[dish.id] || 0;
                return (
                  <div key={dish.id} className="py-3.5 flex items-center gap-3.5">
                    <div className="relative w-14 h-14 shrink-0">
                      <img
                        src={dish.thumb}
                        alt={dish.name}
                        className="w-full h-full object-contain drop-shadow"
                      />
                      {qty > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#b8122f] text-white text-[10px] font-extrabold flex items-center justify-center shadow">
                          {qty}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-poster text-lg text-[#b8122f] uppercase truncate">
                          {dish.name}
                        </h3>
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            dish.veg ? 'bg-emerald-600' : 'bg-[#b8122f]'
                          }`}
                        />
                      </div>
                      <p className="text-xs text-[#6f5d56] line-clamp-2 leading-snug">
                        {dish.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-poster text-lg text-[#1b1411]">₹{dish.price}</span>
                      <button
                        onClick={() => onAdd(dish)}
                        aria-label={`Add ${dish.name}`}
                        className="w-8 h-8 rounded-full border border-[#dfd5cc] text-[#4b3832] hover:bg-[#b8122f] hover:text-white hover:border-[#b8122f] flex items-center justify-center transition cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Your Table Paper Ticket */}
          <div className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="rounded-t-2xl overflow-hidden shadow-[0_20px_50px_rgba(30,10,8,0.14)] border border-[#ede4db] bg-[#fdfaf5]">
              {/* Crimson Diagonal-Striped Header */}
              <div
                className="px-5 py-4 text-white border-b-4 border-[#ffc72c]"
                style={{
                  background:
                    'repeating-linear-gradient(-45deg, #981026, #981026 8px, #ab142d 8px, #ab142d 16px)',
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.16em] text-[#ffc72c] uppercase mb-1">
                  <span>— {totalItems} ITEMS</span>
                  <button
                    onClick={onClear}
                    className="text-white/80 hover:text-white underline-offset-2 hover:underline cursor-pointer"
                  >
                    CLEAR TABLE
                  </button>
                </div>
                <div className="font-poster text-3xl tracking-wide uppercase">YOUR TABLE</div>
              </div>

              {/* Ticket Lines */}
              <div className="px-5 py-3 divide-y divide-[#eee5dc] max-h-[250px] overflow-y-auto custom-scrollbar">
                {orderedEntries.length === 0 ? (
                  <p className="text-xs text-[#8b776e] py-6 text-center">
                    Add signature dishes from the list to build your table pre-order.
                  </p>
                ) : (
                  orderedEntries.map((entry) => (
                    <div
                      key={entry.dish.id}
                      className="py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-medium text-[#2d211d] truncate">
                        {entry.qty > 1 ? (
                          <strong className="text-[#b8122f] mr-1">{entry.qty} ×</strong>
                        ) : null}
                        {entry.dish.name.charAt(0) + entry.dish.name.slice(1).toLowerCase()}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-[#1b1411]">
                          ₹{(entry.dish.price * entry.qty).toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => onRemove(entry.dish.id)}
                          aria-label={`Remove one ${entry.dish.name}`}
                          className="w-5 h-5 rounded-full border border-[#dfd5cc] text-[#6f5d56] hover:border-[#b8122f] hover:text-[#b8122f] flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Perforated Total & CTA */}
              <div className="border-t border-dashed border-[#d9cdc2] bg-[#f8f2ea] px-5 pt-4 pb-6 ticket-scallop">
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[#7c6960] uppercase">
                    TOTAL
                  </span>
                  <span className="font-poster text-4xl text-[#b8122f]">
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={onProceedToBooking}
                  className="w-full py-2.5 pl-4 pr-2 rounded-full bg-gradient-to-b from-[#ffd54f] to-[#f4b000] text-[#2a0c06] text-[11px] font-extrabold tracking-[0.08em] uppercase flex items-center justify-between shadow-[0_6px_18px_rgba(244,176,0,0.38)] hover:brightness-105 transition cursor-pointer"
                >
                  <span>ORDER WITH MY BOOKING</span>
                  <span className="w-7 h-7 rounded-full bg-[#b8122f] text-white flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TickerBar />
    </section>
  );
}
