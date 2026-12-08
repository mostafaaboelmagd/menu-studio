import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';

export default function InteractiveWheel({ items, onAddToCart }) {
  const wheelItems = items.slice(0, 7);
  const [activeIndex, setActiveIndex] = useState(Math.min(1, wheelItems.length - 1));

  const currentItem = wheelItems[activeIndex];
  const [variantIdx, setVariantIdx] = useState(0);
  const [sauce, setSauce] = useState('');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [selectedRemovals, setSelectedRemovals] = useState([]);
  const [note, setNote] = useState('');

  const selectIndex = (idx) => {
    const normalized = (idx + wheelItems.length) % wheelItems.length;
    setActiveIndex(normalized);
    setVariantIdx(0);
    setSauce(wheelItems[normalized]?.sauces?.[0] || '');
    setSelectedAddons([]);
    setSelectedRemovals([]);
    setNote('');
  };

  if (!currentItem) return null;

  const activeSauce = sauce || currentItem.sauces?.[0] || '';
  const variant = currentItem.variants?.[variantIdx] || null;
  const addonsTotal = selectedAddons.reduce((acc, a) => acc + a.price, 0);
  const unitPrice = currentItem.price + (variant?.extra || 0) + addonsTotal;

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((x) => x.label === addon.label)
        ? prev.filter((x) => x.label !== addon.label)
        : [...prev, addon]
    );
  };

  const toggleRemoval = (rem) => {
    setSelectedRemovals((prev) =>
      prev.includes(rem) ? prev.filter((x) => x !== rem) : [...prev, rem]
    );
  };

  const handleAdd = () => {
    onAddToCart({
      item: currentItem,
      variant,
      sauce: activeSauce,
      addons: selectedAddons,
      removals: selectedRemovals,
      note,
      unitPrice,
    });
  };

  const prevIdx = (activeIndex - 1 + wheelItems.length) % wheelItems.length;
  const nextIdx = (activeIndex + 1) % wheelItems.length;

  return (
    <div className="space-y-8">
      {/* Interactive Carousel Stage */}
      <div className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-gradient-to-b from-[#ede2d2] to-[#e4d5c0] px-4 py-10 shadow-inner">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="select-none font-outfit text-5xl font-black tracking-widest text-black/[0.06] sm:text-8xl">
            SMASH HOUSE
          </span>
        </div>

        <div className="relative z-10 mx-auto flex max-w-4xl items-center justify-between gap-2 sm:gap-6">
          <button
            type="button"
            onClick={() => selectIndex(activeIndex - 1)}
            aria-label="السابق"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] shadow transition hover:scale-105"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Left / Center / Right items */}
          <div className="flex flex-1 items-center justify-center gap-4 sm:gap-10">
            <button
              type="button"
              onClick={() => selectIndex(prevIdx)}
              className="hidden flex-col items-center opacity-75 transition hover:scale-105 hover:opacity-100 sm:flex"
            >
              <img
                src={wheelItems[prevIdx].image}
                alt={wheelItems[prevIdx].name}
                className="h-28 w-28 rounded-full object-cover shadow-lg ring-4 ring-white/60"
              />
              <span className="mt-2 text-xs font-bold">{wheelItems[prevIdx].name}</span>
            </button>

            <div className="flex flex-col items-center text-center transition-all">
              <img
                src={currentItem.image}
                alt={currentItem.name}
                className="h-44 w-44 rounded-full object-cover shadow-2xl ring-8 ring-white/80 sm:h-56 sm:w-56"
              />
            </div>

            <button
              type="button"
              onClick={() => selectIndex(nextIdx)}
              className="hidden flex-col items-center opacity-75 transition hover:scale-105 hover:opacity-100 sm:flex"
            >
              <img
                src={wheelItems[nextIdx].image}
                alt={wheelItems[nextIdx].name}
                className="h-28 w-28 rounded-full object-cover shadow-lg ring-4 ring-white/60"
              />
              <span className="mt-2 text-xs font-bold">{wheelItems[nextIdx].name}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => selectIndex(activeIndex + 1)}
            aria-label="التالي"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--card)] shadow transition hover:scale-105"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>

        {/* Indicator Pill */}
        <div className="relative z-10 mt-6 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--card)]/90 px-4 py-1.5 text-xs font-bold shadow-sm">
            <span>لفّ الدايرة بالأسهم</span>
            <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-[var(--on-accent)]">
              {activeIndex + 1} من {wheelItems.length}
            </span>
          </div>
        </div>
      </div>

      {/* Customizer Box */}
      <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
          <div>
            <span className="text-xs font-bold opacity-65">اختار تفاصيل الساندوتش</span>
            <h2 className="mt-1 text-3xl font-black">{currentItem.name}</h2>
            <p className="mt-1 text-sm opacity-80">{currentItem.desc}</p>
          </div>
          <div className="text-2xl font-black text-[var(--accent)]">
            {unitPrice.toLocaleString('ar-EG')} ج.م.
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Variants */}
          {currentItem.variants && (
            <div>
              <h3 className="mb-2.5 text-sm font-extrabold">الحجم</h3>
              <div className="flex flex-wrap gap-2">
                {currentItem.variants.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setVariantIdx(i)}
                    className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
                      variantIdx === i
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                        : 'border-[var(--line)] hover:bg-black/5'
                    }`}
                  >
                    {v.label} {v.extra > 0 ? `(+${v.extra} ج.م.)` : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sauces */}
          {currentItem.sauces && (
            <div>
              <h3 className="mb-2.5 text-sm font-extrabold">الصوص</h3>
              <div className="flex flex-wrap gap-2">
                {currentItem.sauces.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSauce(s)}
                    className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
                      activeSauce === s
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                        : 'border-[var(--line)] hover:bg-black/5'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Paid Addons */}
          {currentItem.addons && (
            <div>
              <h3 className="mb-2.5 text-sm font-extrabold">إضافات</h3>
              <div className="flex flex-wrap gap-2">
                {currentItem.addons.map((addon) => {
                  const active = selectedAddons.some((x) => x.label === addon.label);
                  return (
                    <button
                      key={addon.label}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      className={`rounded-xl border px-3.5 py-2 text-sm font-bold transition ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                          : 'border-[var(--line)] hover:bg-black/5'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}
                      {addon.label} (+{addon.price} ج.م.)
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Removals */}
          {currentItem.removals && (
            <div>
              <h3 className="mb-2.5 text-sm font-extrabold">تعديلات على الصنف</h3>
              <div className="flex flex-wrap gap-2">
                {currentItem.removals.map((rem) => {
                  const active = selectedRemovals.includes(rem);
                  return (
                    <button
                      key={rem}
                      type="button"
                      onClick={() => toggleRemoval(rem)}
                      className={`rounded-xl border px-3.5 py-2 text-sm font-bold transition ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                          : 'border-[var(--line)] hover:bg-black/5'
                      }`}
                    >
                      {active ? '✓ ' : ''}
                      {rem}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Notes & Add button */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="ملاحظة للمطعم (اختياري): مثلاً الصوص على جنب..."
            className="flex-1 rounded-2xl border border-[var(--line)] bg-[var(--paper)]/60 px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
          />
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3 text-sm font-extrabold text-[var(--on-accent)] shadow transition hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            <span>أضف للطلب ({unitPrice} ج.م.)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
