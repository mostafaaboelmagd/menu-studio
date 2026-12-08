import { X, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { designerInfo } from '../data/menus';

export default function CartDrawer({ open, onClose, cart, onRemove, onClear, menu, table }) {
  if (!open) return null;

  const isEn = menu.lang === 'en';
  const total = cart.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);

  const buildWhatsAppUrl = () => {
    const lines = [
      isEn ? `*New Order - ${menu.title}*` : `*طلب جديد من منيو ${menu.title}*`,
      table ? (isEn ? `Table: ${table}` : `رقم الترابيزة: ${table}`) : null,
      '-------------------',
      ...cart.map((c, idx) => {
        const parts = [`${idx + 1}. ${c.item.name} (x${c.qty}) - ${c.unitPrice * c.qty} ${isEn ? 'EGP' : 'ج.م.'}`];
        if (c.variant) parts.push(`   • ${c.variant.label}`);
        if (c.sauce) parts.push(`   • ${c.sauce}`);
        if (c.addons?.length) parts.push(`   • + ${c.addons.map((a) => a.label).join(', ')}`);
        if (c.removals?.length) parts.push(`   • ${c.removals.join(', ')}`);
        if (c.note) parts.push(`   • Note: ${c.note}`);
        return parts.join('\n');
      }),
      '-------------------',
      isEn ? `*Total: EGP ${total}*` : `*الإجمالي: ${total} ج.م.*`,
    ].filter(Boolean);

    return `https://wa.me/${designerInfo.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="flex h-full w-full max-w-md flex-col bg-[var(--card)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
          <div className="flex items-center gap-2 text-lg font-extrabold">
            <ShoppingBag className="h-5 w-5 text-[var(--accent)]" />
            <span>{isEn ? 'Your Order' : 'سلة الطلب'}</span>
            {table && (
              <span className="rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 text-xs text-[var(--accent)]">
                {isEn ? `Table ${table}` : `ترابيزة ${table}`}
              </span>
            )}
          </div>
          <button type="button" onClick={onClose} className="rounded-full border border-[var(--line)] p-1.5">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="my-4 flex-1 space-y-3 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center opacity-60">
              <ShoppingBag className="mb-2 h-10 w-10" />
              <p className="text-sm font-bold">
                {isEn ? 'Your order list is empty' : 'السلة فاضية حالياً، اختار أصنافك'}
              </p>
            </div>
          ) : (
            cart.map((entry, index) => (
              <div
                key={index}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--line)] p-3.5"
              >
                <div>
                  <div className="font-bold">
                    {entry.item.name} <span className="text-xs opacity-70">× {entry.qty}</span>
                  </div>
                  <div className="mt-1 space-y-0.5 text-xs opacity-75">
                    {entry.variant && <div>{entry.variant.label}</div>}
                    {entry.sauce && <div>{entry.sauce}</div>}
                    {entry.addons?.length > 0 && <div>+ {entry.addons.map((a) => a.label).join('، ')}</div>}
                    {entry.removals?.length > 0 && <div>{entry.removals.join('، ')}</div>}
                    {entry.note && <div className="italic">"{entry.note}"</div>}
                  </div>
                  <div className="mt-1.5 text-sm font-extrabold text-[var(--accent)]">
                    {isEn ? `EGP ${entry.unitPrice * entry.qty}` : `${entry.unitPrice * entry.qty} ج.م.`}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  aria-label="حذف"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="space-y-3 border-t border-[var(--line)] pt-4">
            <div className="flex items-center justify-between text-base font-black">
              <span>{isEn ? 'Total' : 'الإجمالي'}</span>
              <span>{isEn ? `EGP ${total}` : `${total} ج.م.`}</span>
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1f8b4c] py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:opacity-95"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{isEn ? 'Send Order via WhatsApp' : 'إرسال الطلب على واتساب'}</span>
            </a>
            <button
              type="button"
              onClick={onClear}
              className="w-full text-center text-xs font-semibold opacity-60 hover:opacity-100"
            >
              {isEn ? 'Clear Order' : 'إفراغ السلة'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
