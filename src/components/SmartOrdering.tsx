import {
  ClipboardPaste,
  ScanLine,
  MapPin,
  Receipt,
  Coins,
  SplitSquareHorizontal,
} from 'lucide-react';
import { useScrollReveal } from '../lib/useScrollReveal';

const features = [
  {
    icon: <ClipboardPaste className="w-6 h-6" />,
    title: 'Smart Paste — Chat-to-Form',
    desc: 'I-paste lang ang Tagalog/Taglish na chat mula sa Messenger at awtomatikong ma-fill ang order. Nakikilala nito ang service type, items, quantity (kahit number-words tulad ng "dalawa"), tindahan, pangalan, phone, address, at amount.',
    tag: 'Messenger-ready',
  },
  {
    icon: <ScanLine className="w-6 h-6" />,
    title: 'Camera AI — List Scanning',
    desc: 'Kuhanan ng litrato o i-scan ang handwritten na listahan at ikaw mismo ang mapupuno ng order form — walang manual na pag-type.',
    tag: 'OCR',
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'GPS Distance-Based Fee',
    desc: 'I-pin ang drop-off, makikita agad ang distansya at ang transparent na service fee. May quote bago ka mag-submit — walang sorpresa.',
    tag: 'Transparent',
  },
  {
    icon: <Receipt className="w-6 h-6" />,
    title: 'Shareable Receipts',
    desc: 'Digital at shareable receipt page (secure read-only lookup) — i-share sa Messenger o i-print bilang 58mm thermal receipt.',
    tag: 'Digital + Thermal',
  },
];

export function SmartOrdering() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1, 0);

  return (
    <section
      id="order"
      className="py-16 lg:py-24 bg-gradient-to-b from-corporate-50 via-white to-corporate-50"
    >
      <div className="section-container">
        <div className="text-center mb-12 lg:mb-16">
          <span className="section-label">
            <span className="w-2 h-2 rounded-full bg-redirection-600" />
            Mabilis at Malinaw
          </span>
          <h2 className="section-title">Smart Ordering at Transparency</h2>
          <p className="section-subtitle">
            Teknolohiyang tumutulong sa'yo mag-order nang mabilis — at mga bayad na kita mismo ang
            nakikita.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-6 ${isVisible ? 'reveal active' : 'reveal'}`}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-hover rounded-2xl bg-white border border-corporate-200 p-7 shadow-sm hover:border-redirection-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-redirection-50 text-redirection-600 flex items-center justify-center">
                  {feature.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-wide text-redirection-700 bg-redirection-50 px-3 py-1 rounded-full">
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-lg font-bold text-corporate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-corporate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing clarity panel */}
        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-corporate-950 text-corporate-100 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-redirection-600/20 rounded-full blur-3xl -mt-10 -mr-10" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <SplitSquareHorizontal className="w-6 h-6 text-redirection-400" />
                <h3 className="text-lg font-bold text-white">Hiwalay ang Feel sa Items</h3>
              </div>
              <p className="text-sm text-corporate-300 leading-relaxed">
                Tuwing may binibili (Pabili, Food Order, o bills sa Bayad-Bills),{' '}
                <strong className="text-white">
                  hiwalay na hiwalay ang pass-through na gastos sa items o bill
                </strong>{' '}
                mula sa service fee. Ang commission ng platform ay nakabase lamang sa service fee —
                hindi sa halaga ng binili o binayaran.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-redirection-50 border border-redirection-200 p-8">
            <div className="flex items-center gap-3 mb-4">
              <Coins className="w-6 h-6 text-redirection-600" />
              <h3 className="text-lg font-bold text-corporate-900">Walang Abono sa Pahatid</h3>
            </div>
            <p className="text-sm text-corporate-700 leading-relaxed">
              Sa <strong>Pahatid</strong>, walang binibili at walang abono —{' '}
              <strong>service fee lang ang babayaran mo</strong>. Para sa package o dokumento na
              ipapadala, malinaw kung magkano ang babayaran bago pa mag-confirm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
