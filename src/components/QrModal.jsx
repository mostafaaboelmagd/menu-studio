import { X, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function QrModal({ open, onClose, title, table, isEn }) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const url = window.location.href;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(url)}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="font-bold">{isEn ? 'Menu QR Code' : 'كود QR للمنيو'}</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--line)] p-1.5 hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3 className="text-xl font-extrabold">{title}</h3>
        {table && (
          <span className="mt-1 inline-block rounded-full bg-[var(--accent)] px-3 py-0.5 text-xs font-bold text-[var(--on-accent)]">
            {isEn ? `Table ${table}` : `ترابيزة ${table}`}
          </span>
        )}

        <div className="my-5 flex justify-center">
          <div className="rounded-2xl border border-[var(--line)] bg-white p-3 shadow-sm">
            <img src={qrSrc} alt="Menu QR" className="h-48 w-48 rounded-lg" />
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] py-2.5 text-sm font-bold text-[var(--on-accent)] transition hover:opacity-90"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? (isEn ? 'Link Copied' : 'تم نسخ الرابط') : isEn ? 'Copy Menu Link' : 'نسخ رابط المنيو'}</span>
        </button>
      </div>
    </div>
  );
}
