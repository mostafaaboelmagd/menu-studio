import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { QrCode, LayoutGrid, Search, ShoppingBag, Plus, ArrowRight, ArrowLeft } from 'lucide-react';
import { menus } from '../data/menus';
import CollectionModal from '../components/CollectionModal';
import QrModal from '../components/QrModal';
import InteractiveWheel from '../components/InteractiveWheel';
import CartDrawer from '../components/CartDrawer';

export default function MenuPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const table = searchParams.get('table');

  const menu = menus.find((m) => m.id === id) || menus[0];
  const isEn = menu.lang === 'en';

  const [activeCategory, setActiveCategory] = useState('ALL');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    setActiveCategory('ALL');
    setQuery('');
    setCart([]);

    document.documentElement.lang = menu.lang;
    document.documentElement.dir = menu.dir;
    document.title = `${menu.title} | ${isEn ? 'Menu' : 'المنيو'}`;

    const root = document.documentElement.style;
    root.setProperty('--paper', menu.colors.paper);
    root.setProperty('--ink', menu.colors.ink);
    root.setProperty('--card', menu.colors.card);
    root.setProperty('--line', menu.colors.line);
    root.setProperty('--accent', menu.colors.accent);
    root.setProperty('--on-accent', menu.colors.onAccent);
  }, [menu, isEn]);

  const normalize = (str) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/[\u064b-\u065f]/g, '')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي');

  const filteredItems = menu.items.filter((item) => {
    const matchCat = activeCategory === 'ALL' || item.category === activeCategory;
    const matchQuery = normalize(`${item.name} ${item.desc}`).includes(normalize(query));
    return matchCat && matchQuery;
  });

  const handleAddToCart = (entry) => {
    setCart((prev) => [...prev, { ...entry, qty: 1 }]);
  };

  const quickAdd = (item) => {
    handleAddToCart({
      item,
      variant: null,
      sauce: '',
      addons: [],
      removals: [],
      note: '',
      unitPrice: item.price,
    });
  };

  const totalCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <div className="min-h-screen pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--line)]/80 bg-[var(--paper)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold opacity-80 hover:opacity-100"
          >
            {isEn ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            <span>{isEn ? 'Menu Collection' : 'معرض التصاميم'}</span>
          </Link>

          <div className="flex items-center gap-2">
            {table && (
              <span className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 text-xs font-extrabold">
                {isEn ? `Table ${table}` : `ترابيزة ${table}`}
              </span>
            )}
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-bold shadow-sm hover:bg-black/5"
            >
              <QrCode className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{isEn ? 'Menu QR' : 'QR المنيو'}</span>
            </button>
            <button
              type="button"
              onClick={() => setCollectionOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-bold shadow-sm hover:bg-black/5"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{isEn ? 'Collection' : 'التصاميم'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-10 px-4 pt-6">
        {/* Hero Cover */}
        <section className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] shadow-md">
          <img src={menu.heroImage} alt={menu.title} className="h-60 w-full object-cover sm:h-72" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
          <div className="absolute bottom-6 right-6 left-6 text-white">
            <span className="text-xs font-bold tracking-widest opacity-80">{menu.enTitle}</span>
            <h1 className="mt-1 text-3xl font-black sm:text-5xl">{menu.title}</h1>
            <p className="mt-1 text-sm opacity-90">{menu.tagline}</p>
          </div>
        </section>

        {/* Interactive Wheel for Street / Burger Layout */}
        {menu.layout === 'wheel' && (
          <InteractiveWheel items={menu.items} onAddToCart={handleAddToCart} />
        )}

        {/* Search & Category Tabs */}
        <section className="space-y-6">
          <div className="relative">
            <Search
              className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 opacity-50 ${
                isEn ? 'left-4' : 'right-4'
              }`}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isEn ? 'Search the menu...' : 'ابحث عن صنف في المنيو...'}
              className={`w-full rounded-2xl border border-[var(--line)] bg-[var(--card)] py-3.5 text-sm font-semibold outline-none focus:border-[var(--accent)] ${
                isEn ? 'pl-11 pr-4' : 'pr-11 pl-4'
              }`}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                activeCategory === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow'
                  : 'border border-[var(--line)] bg-[var(--card)] hover:bg-black/5'
              }`}
            >
              {isEn ? 'All' : 'الكل'} ({menu.items.length})
            </button>
            {menu.categories.map((cat) => {
              const count = menu.items.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                    activeCategory === cat
                      ? 'bg-[var(--accent)] text-[var(--on-accent)] shadow'
                      : 'border border-[var(--line)] bg-[var(--card)] hover:bg-black/5'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          {/* Menu Items Grid */}
          {filteredItems.length === 0 ? (
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-10 text-center text-sm font-bold opacity-70">
              {isEn ? 'No matching items found.' : 'مفيش أصناف مطابقة لبحثك.'}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-3.5 shadow-sm transition hover:shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between self-stretch">
                    <div>
                      <h3 className="font-extrabold text-base">{item.name}</h3>
                      <p className="mt-0.5 line-clamp-2 text-xs opacity-75">{item.desc}</p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-black text-[var(--accent)]">
                        {isEn ? `EGP ${item.price}` : `${item.price.toLocaleString('ar-EG')} ج.م.`}
                      </span>
                      {menu.mode === 'order' && (
                        <button
                          type="button"
                          onClick={() => quickAdd(item)}
                          className="inline-flex items-center gap-1 rounded-xl bg-[var(--accent)] px-3 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:opacity-90"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{isEn ? 'Add' : 'أضف'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Floating Cart Button */}
      {menu.mode === 'order' && (
        <div className="fixed bottom-5 right-5 left-5 z-30 mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--accent)] px-5 py-3.5 text-sm font-extrabold text-[var(--on-accent)] shadow-2xl transition hover:scale-[1.01]"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              <span>{isEn ? 'View Order' : 'عرض الطلب'}</span>
            </span>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs">
              {totalCount}
            </span>
          </button>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemove={(idx) => setCart((prev) => prev.filter((_, i) => i !== idx))}
        onClear={() => setCart([])}
        menu={menu}
        table={table}
      />
      <CollectionModal open={collectionOpen} onClose={() => setCollectionOpen(false)} isEn={isEn} />
      <QrModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        title={menu.title}
        table={table}
        isEn={isEn}
      />
    </div>
  );
}
