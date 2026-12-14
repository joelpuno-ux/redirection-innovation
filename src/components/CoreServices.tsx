import {
  ShoppingBasket,
  UtensilsCrossed,
  ReceiptText,
  Package,
  Upload,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { useScrollReveal } from '../lib/useScrollReveal';

const services = [
  {
    name: 'Pabili',
    icon: <ShoppingBasket className="w-7 h-7" />,
    tagline: 'Buy-for-me',
    desc: 'Bumili ng kahit ano — grocery, palengke, sari-sari store, o kahit anong tindahan. Sabihin lang ang listahan at kami ang pupunta.',
    bullets: ['Grocery at palengke', 'Sari-sari at convenience', 'Custom listahan'],
    accent: 'from-redirection-500 to-redirection-600',
    soft: 'bg-redirection-50 text-redirection-700',
  },
  {
    name: 'Food Order',
    icon: <UtensilsCrossed className="w-7 h-7" />,
    tagline: 'Kain na!',
    desc: 'Order sa restaurant, eatery, o karinderya — may special instructions para sure na tama ang order mo.',
    bullets: ['Lutuing bahay at karinderya', 'Special instructions', 'Partner storefronts'],
    accent: 'from-amber-400 to-amber-600',
    soft: 'bg-amber-50 text-amber-700',
  },
  {
    name: 'Bayad-Bills',
    icon: <ReceiptText className="w-7 h-7" />,
    tagline: 'Bayad agad',
    desc: 'Magbayad ng kuryente, tubig, internet, telco, SSS, Pag-IBIG, PhilHealth, at iba pa — may bill photo upload para walang mali.',
    bullets: ['Kuryente at tubig', 'Internet at telco', 'Bill photo upload'],
    accent: 'from-emerald-400 to-emerald-600',
    soft: 'bg-emerald-50 text-emerald-700',
  },
  {
    name: 'Pahatid',
    icon: <Package className="w-7 h-7" />,
    tagline: 'Ipadala',
    desc: 'Ipadala ang package o dokumento — rider ang maghahatid, walang binibili. May optional heavy-load add-on para sa mabibigat.',
    bullets: ['Package at dokumento', 'Walang binibili', 'Optional heavy-load +₱20'],
    accent: 'from-corporate-500 to-corporate-700',
    soft: 'bg-corporate-50 text-corporate-700',
  },
];

export function CoreServices() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1, 0);

  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="section-container">
        <div className="text-center mb-12 lg:mb-16">
          <span className="section-label">
            <span className="w-2 h-2 rounded-full bg-redirection-600" />
            Apat na Serbisyo, Isang App
          </span>
          <h2 className="section-title">Ang 4 Core Services ng BillMoCo</h2>
          <p className="section-subtitle">
            Bawat kailangan mo, may dedicated na serbisyo. Isang app, walang signup, at transparent
            ang bayad.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${
            isVisible ? 'reveal active' : 'reveal'
          }`}
        >
          {services.map((service) => (
            <div
              key={service.name}
              className="card-hover group relative rounded-2xl border border-corporate-200 bg-white p-7 shadow-sm hover:border-redirection-300 flex flex-col"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.accent} text-white flex items-center justify-center mb-6 shadow-md`}
              >
                {service.icon}
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                <h3 className="text-xl font-bold text-corporate-900 group-hover:text-redirection-600 transition-colors">
                  {service.name}
                </h3>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${service.soft}`}>
                  {service.tagline}
                </span>
              </div>
              <p className="text-sm text-corporate-600 leading-relaxed mb-5">{service.desc}</p>
              <ul className="mt-auto space-y-2">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2 text-sm text-corporate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-redirection-500 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 rounded-2xl bg-corporate-50 border border-corporate-200 p-6 lg:p-8">
          <div className="flex items-center gap-3 text-corporate-700">
            <Upload className="w-5 h-5 text-redirection-600" />
            <p className="text-sm">
              <strong className="text-corporate-900">Bayad-Bills</strong> — i-upload lang ang bill
              photo, kami na ang mag-process ng detalye.
            </p>
          </div>
          <div className="flex items-center gap-3 text-corporate-700">
            <Truck className="w-5 h-5 text-redirection-600" />
            <p className="text-sm">
              <strong className="text-corporate-900">Pahatid</strong> — package o dokumento lang,
              service fee lang ang bayad.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://m.me/61597344870272"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Umorder Ngayon <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
