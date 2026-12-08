import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, MessageCircle, Phone, ArrowUpLeft } from 'lucide-react';
import { designerInfo, menus } from '../data/menus';
import CollectionModal from '../components/CollectionModal';

export default function Home() {
  const [filter, setFilter] = useState('all');
  const [collectionOpen, setCollectionOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = `${designerInfo.wordmark} | معرض المنيو الإلكتروني`;
    const root = document.documentElement.style;
    root.setProperty('--paper', '#f6efe4');
    root.setProperty('--ink', '#1e1915');
    root.setProperty('--card', '#ffffff');
    root.setProperty('--line', '#e4d8c8');
    root.setProperty('--accent', '#59331d');
    root.setProperty('--on-accent', '#ffffff');
  }, []);

  const filteredMenus = menus.filter((m) => (filter === 'all' ? true : m.mode === filter));

  return (
    <div className="min-h-screen">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[var(--line)]/70 bg-[var(--paper)]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] font-outfit text-sm font-black text-white">
              MA
            </div>
            <div dir="ltr" className="text-left">
              <div className="font-outfit text-sm font-extrabold leading-tight">{designerInfo.name}</div>
              <div className="font-outfit text-[11px] font-semibold tracking-wider opacity-65">
                UI &amp; CODE
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCollectionOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-xs font-bold shadow-sm transition hover:bg-black/5"
            >
              <LayoutGrid className="h-4 w-4 text-[var(--accent)]" />
              <span>التصاميم</span>
            </button>
            <a
              href="#contact"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
            >
              تواصل
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-10 sm:py-16">
        {/* Hero Section */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-block rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1 text-xs font-bold text-[var(--accent)]">
              تصميم منيو إلكتروني للمطاعم والكافيهات
            </span>
            <h1 className="text-4xl font-black leading-[1.15] sm:text-6xl">
              منيو مكانك،
              <br />
              <span className="text-[var(--accent)]">على موبايل ضيفك.</span>
            </h1>
            <p className="max-w-lg text-base leading-relaxed opacity-80 sm:text-lg">
              خمسة تصاميم، من منيو للعرض بس لحد منيو يجهّز الطلب على واتساب برقم الترابيزة. افتح التصميم وجرّبه بنفسك.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#designs"
                className="rounded-2xl bg-[var(--accent)] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:opacity-95"
              >
                شوف التصاميم
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-[var(--line)] bg-[var(--card)] px-6 py-3.5 text-sm font-extrabold transition hover:bg-black/5"
              >
                تواصل مع مصطفى
              </a>
            </div>
          </div>

          {/* Phone Previews Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] border border-[var(--line)] bg-gradient-to-br from-[#ede1cf] to-[#e2d1b9] p-6 shadow-inner">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {menus.slice(0, 3).map((m, idx) => (
                  <Link
                    key={m.id}
                    to={`/menu/${m.id}`}
                    className={`group overflow-hidden rounded-[1.5rem] border-4 border-[#1e1915] bg-[var(--card)] shadow-xl transition duration-300 hover:-translate-y-2 ${
                      idx === 1 ? '-translate-y-3' : ''
                    }`}
                  >
                    <div className="relative h-28 overflow-hidden">
                      <img src={m.heroImage} alt={m.title} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <span className="absolute bottom-2 right-2 left-2 text-center text-xs font-extrabold text-white">
                        {m.title}
                      </span>
                    </div>
                    <div className="space-y-1.5 p-2.5">
                      {m.items.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-lg bg-black/[0.03] px-2 py-1 text-[10px] font-bold"
                        >
                          <span className="truncate">{item.name}</span>
                          <span className="shrink-0 opacity-70">{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-[var(--card)]/90 px-3 py-1 shadow-sm">QR للمنيو والترابيزات</span>
                <span className="rounded-full bg-[var(--card)]/90 px-3 py-1 shadow-sm">تخصيص الأصناف</span>
                <span className="rounded-full bg-[var(--card)]/90 px-3 py-1 shadow-sm">معاينة طلب واتساب</span>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="designs" className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold text-[var(--accent)]">معرض مصطفى أبو المجد</span>
              <h2 className="mt-1 text-3xl font-black sm:text-5xl">خمسة ألوان. خمس هويات.</h2>
            </div>
            <p className="max-w-md text-sm opacity-75">
              «اعرض التصميم» يفتح المنيو نفسها. «منيو فقط» للتصفّح، و«طلب عبر واتساب» فيه سلة ومعاينة للرسالة.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'order', label: 'طلب عبر واتساب' },
              { id: 'view', label: 'منيو فقط' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                  filter === tab.id
                    ? 'bg-[var(--accent)] text-white shadow'
                    : 'border border-[var(--line)] bg-[var(--card)] hover:bg-black/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <span className="mr-2 text-xs font-bold opacity-65">
              {filteredMenus.length.toLocaleString('ar-EG')} تصاميم
            </span>
          </div>

          {/* Equal-width Responsive Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMenus.map((m) => (
              <article
                key={m.id}
                className="flex flex-col overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--card)] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link to={`/menu/${m.id}`} className="relative block h-52 overflow-hidden">
                  <img
                    src={m.heroImage}
                    alt={m.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <span
                    className="absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-extrabold text-white shadow"
                    style={{ backgroundColor: m.colors.accent }}
                  >
                    {m.mode === 'view' ? 'منيو فقط' : 'طلب عبر واتساب'} · {m.items.length} أصناف
                  </span>
                  <div className="absolute bottom-4 right-4 left-4 text-white">
                    <div className="text-xs opacity-80">{m.type}</div>
                    <div className="text-2xl font-black">{m.title}</div>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <p className="text-sm leading-relaxed opacity-80">{m.copy}</p>
                  <Link
                    to={`/menu/${m.id}`}
                    style={{ backgroundColor: m.colors.accent, color: m.colors.onAccent }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-extrabold transition hover:opacity-90"
                  >
                    <span>اعرض التصميم</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Banner */}
        <section
          id="contact"
          className="rounded-[2.25rem] bg-[#211913] p-8 text-[#fcf4e9] shadow-xl sm:p-12"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#ffc378]">تواصل لتصميم منيو مكانك</span>
              <h2 className="text-3xl font-black sm:text-5xl">خلّي المنيو باسمك.</h2>
              <p className="max-w-xl text-sm opacity-80 sm:text-base">
                كلّم البشمهندس مصطفى عن التصميم اللي عجبك أو ابعت فكرة مختلفة تناسب مطعمك أو كافيهك.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${designerInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-[#25d366] px-5 py-3.5 text-sm font-extrabold text-[#112418] transition hover:opacity-95"
              >
                <MessageCircle className="h-5 w-5" />
                <span>واتساب {designerInfo.whatsappDisplay}</span>
              </a>
              <a
                href={`tel:${designerInfo.phone}`}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-extrabold transition hover:bg-white/20"
              >
                <Phone className="h-5 w-5" />
                <span>اتصال {designerInfo.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] px-4 py-6 text-xs font-bold opacity-70">
        <span dir="ltr">{designerInfo.wordmark}</span>
        <span>المنيوهات والأسعار المعروضة للتجربة.</span>
      </footer>

      <CollectionModal open={collectionOpen} onClose={() => setCollectionOpen(false)} />
    </div>
  );
}
