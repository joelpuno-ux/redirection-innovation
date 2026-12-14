import {
  MessageSquarePlus,
  MapPin,
  ClipboardCheck,
  PackageCheck,
  Store,
  Bike,
  ShieldAlert,
  QrCode,
  ReceiptText,
  ArrowRight,
} from 'lucide-react';
import { useScrollReveal } from '../lib/useScrollReveal';

const steps = [
  {
    icon: <MessageSquarePlus className="w-6 h-6" />,
    title: '1. Umorder',
    desc: 'Pumili ng service at i-type, i-paste (Smart Paste), o i-scan (Camera AI) ang order mo. O kaya mag-order sa Messenger — walang signup.',
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: '2. I-pin at I-quote',
    desc: 'I-pin ang drop-off at makita agad ang transparent na distansya at service fee bago ka mag-submit.',
  },
  {
    icon: <ClipboardCheck className="w-6 h-6" />,
    title: '3. First-Accept Dispatch',
    desc: 'Kukunin ng unang available na rider sa parehong bayan (atomic claim, walang double-booking). Susubaybayan mo ang status.',
  },
  {
    icon: <PackageCheck className="w-6 h-6" />,
    title: '4. Delivered + Receipt',
    desc: 'Matatanggap mo ang order at ang shareable na digital receipt (may proof-of-delivery). Sa Bayad-Bills, may bill photo upload.',
  },
];

const merchantPoints = [
  'Sariling mini-storefront sa /m/:slug na may Mini-POS basket',
  'QR + share link para madaling i-share sa customers',
  'Digital at 58mm thermal receipts',
  'GCash direct payment — number/QR display + manual confirmation',
];

const riderPoints = [
  'Whitelist-only access — Owner ang nag-a-authorize sa bawat rider',
  'Same-town first-accept dispatch — walang double-booking',
  'SOS safety button na may GPS (live sa Owner dashboard)',
  'Status progression mula assigned hanggang completed',
];

export function HowItWorks() {
  const stepsRef = useScrollReveal<HTMLDivElement>(0.1, 0);
  const ctaRef = useScrollReveal<HTMLDivElement>(0.1, 100);

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-corporate-50">
      <div className="section-container">
        {/* Steps */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="section-label">
            <span className="w-2 h-2 rounded-full bg-redirection-600" />
            Paano Ito Gumagana
          </span>
          <h2 className="section-title">Order in 4 Simple Steps</h2>
          <p className="section-subtitle">
            Mula sa chat hanggang delivery — mabilis at malinaw ang bawat hakbang.
          </p>
        </div>

        <div
          ref={stepsRef.ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${
            stepsRef.isVisible ? 'reveal active' : 'reveal'
          }`}
        >
          {steps.map((step) => (
            <div
              key={step.title}
              className="relative rounded-2xl bg-white border border-corporate-200 p-7 shadow-sm hover:border-redirection-300 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-redirection-600 text-white flex items-center justify-center mb-5">
                {step.icon}
              </div>
              <h3 className="text-base font-bold text-corporate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-corporate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Partner CTAs */}
        <div
          id="partner"
          ref={ctaRef.ref}
          className={`mt-16 lg:mt-20 grid lg:grid-cols-2 gap-6 ${
            ctaRef.isVisible ? 'reveal active' : 'reveal'
          }`}
        >
          {/* Merchant */}
          <div className="rounded-2xl bg-white border border-corporate-200 p-8 lg:p-10 shadow-sm flex flex-col">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-corporate-900">Maging Partner Merchant</h3>
                <p className="text-sm text-corporate-600">Karagdagang benta, sariling storefront</p>
              </div>
            </div>
            <ul className="space-y-3 mb-7">
              {merchantPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-corporate-700">
                  <QrCode className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href="https://m.me/61597344870272?text=Mag-aapply%20po%20ako%20bilang%20Partner%20Merchant%20sa%20BillMoCo%20Express"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-auto inline-flex items-center justify-center gap-2"
            >
              Mag-apply Bilang Merchant <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Rider */}
          <div className="rounded-2xl bg-white border border-corporate-200 p-8 lg:p-10 shadow-sm flex flex-col">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-corporate-100 text-corporate-700 flex items-center justify-center">
                <Bike className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-corporate-900">Maging Rider</h3>
                <p className="text-sm text-corporate-600">Whitelisted, same-town dispatch</p>
              </div>
            </div>
            <ul className="space-y-3 mb-7">
              {riderPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-corporate-700">
                  <ShieldAlert className="w-4 h-4 text-corporate-600 mt-0.5 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href="https://m.me/61597344870272?text=Mag-aapply%20po%20ako%20bilang%20Rider%20sa%20BillMoCo%20Express"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-auto inline-flex items-center justify-center gap-2"
            >
              <ReceiptText className="w-4 h-4" /> Mag-apply Bilang Rider
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
