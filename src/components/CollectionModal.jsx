import { Link } from 'react-router-dom';
import { X, LayoutGrid } from 'lucide-react';
import { menus } from '../data/menus';

export default function CollectionModal({ open, onClose, isEn = false }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <LayoutGrid className="h-5 w-5 text-[var(--accent)]" />
            <span>{isEn ? 'Choose a Menu Design' : 'اختار التصميم'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--line)] px-3 py-1 text-sm font-semibold hover:bg-black/5"
          >
            <X className="inline h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-3">
          {menus.map((m) => (
            <Link
              key={m.id}
              to={`/menu/${m.id}`}
              onClick={onClose}
              className="flex items-center justify-between rounded-2xl border border-[var(--line)] p-3.5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-10 w-10 rounded-xl shadow-inner"
                  style={{ backgroundColor: m.colors.accent }}
                />
                <div>
                  <div className="font-bold text-base">{isEn ? m.enTitle : m.title}</div>
                  <div className="text-xs opacity-70">{m.type}</div>
                </div>
              </div>
              <span className="rounded-full bg-black/5 px-3 py-1 text-xs font-bold">
                {m.mode === 'view'
                  ? isEn
                    ? 'Browse only'
                    : 'عرض فقط'
                  : isEn
                  ? 'WhatsApp order'
                  : 'طلب واتساب'}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
