import { ArrowRight, Store, Smartphone, LayoutGrid, MessageCircle, ShieldCheck } from 'lucide-react';
import { useScrollReveal } from '../lib/useScrollReveal';

const trustPoints = [
  { icon: <MessageCircle className="w-5 h-5" />, label: 'Messenger-first ordering' },
  { icon: <Smartphone className="w-5 h-5" />, label: 'Installable PWA' },
  { icon: <ShieldCheck className="w-5 h-5" />, label: 'No signup required' },
  { icon: <LayoutGrid className="w-5 h-5" />, label: '4 services, one app' },
];

const services = [
  {
    name: 'Pabili',
    desc: 'Bumili ng kahit ano — grocery, palengke, sari-sari store.',
    accent: 'bg-redirection-100 text-redirection-700',
  },
  {
    name: 'Food Order',
    desc: 'Restaurant, eatery at karinderya — may special instructions.',
    accent: 'bg-amber-100 text-amber-700',
  },
  {
    name: 'Bayad-Bills',
    desc: 'Bayad ng kuryente, tubig, internet at iba pang bills.',
    accent: 'bg-emerald-100 text-emerald-700',
  },
  {
    name: 'Pahatid',
    desc: 'Ipadala ang package o dokumento — rider ang bahala.',
    accent: 'bg-corporate-100 text-corporate-700',
  },
];

/** Linya ng apat na official service names sa subhead. */
const SERVICE_LINE = 'Pabili, Food Order, Bayad-Bills at Pahatid';

export function Hero() {
  const { ref, isVisible } = useScrollReveal(0.1, 0);
  const ease = (cls: string) => (isVisible ? `reveal active ${cls}` : `reveal ${cls}`);

  return (
    <section
      id="home"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-corporate-50 via-white to-corporate-50"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="mesh-blob w-[560px] h-[560px] bg-redirection-200/70 top-[-15%] left-[-10%] rounded-full animate-float" />
        <div
          className="mesh-blob w-[640px] h-[640px] bg-redirection-300/40 bottom-[-20%] right-[-15%] rounded-full animate-float"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="mesh-blob w-[360px] h-[360px] bg-corporate-200/60 top-[35%] right-[25%] rounded-full animate-float"
          style={{ animationDelay: '4s' }}
        />
      </div>

      <div className="relative z-10 section-container py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div className="max-w-xl">
            <div className={`flex items-center gap-2 mb-6 ${ease('reveal-delay-1')}`}>
              <span className="w-2.5 h-2.5 rounded-full bg-redirection-600 animate-pulse" />
              <span className="text-sm font-semibold text-redirection-700 uppercase tracking-wider">
                Flagship service ng Redirection Innovation Inc.
              </span>
            </div>

            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-corporate-900 font-display ${ease(
                'reveal-delay-1',
              )}`}
            >
              Ang errands mo,{' '}
              <span className="text-gradient">kami na ang bahala.</span>
            </h1>

            <p
              className={`mt-6 text-lg md:text-xl leading-relaxed text-corporate-600 ${ease(
                'reveal-delay-2',
              )}`}
            >
              BillMoCo Express — ang <strong className="text-corporate-900">{SERVICE_LINE}</strong> na
              isang app lang ang kailangan. Umorder sa Messenger o sa installable PWA —{' '}
              <strong className="text-corporate-900">walang signup na kailangan</strong>.
            </p>

            <div className={`flex flex-wrap items-center gap-3 pt-8 ${ease('reveal-delay-3')}`}>
                            <a
                href="https://m.me/61597344870272"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
              >
                Umorder Ngayon <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#partner" className="btn-outline flex items-center gap-2">
                <Store className="w-4 h-4" /> Maging Partner Merchant
              </a>
            </div>

            <ul className={`mt-10 grid grid-cols-2 gap-3 ${ease('reveal-delay-4')}`}>
              {trustPoints.map((point) => (
                <li
                  key={point.label}
                  className="flex items-center gap-2.5 text-sm font-medium text-corporate-700"
                >
                  <span className="w-8 h-8 rounded-lg bg-redirection-50 text-redirection-600 flex items-center justify-center flex-shrink-0">
                    {point.icon}
                  </span>
                  {point.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: 4 service cards */}
          <div className={ease('reveal-delay-3')}>
            <div className="relative">
              <div className="absolute inset-0 bg-redirection-600/10 rounded-3xl blur-2xl" />
              <div className="relative grid grid-cols-2 gap-4">
                {services.map((service) => (
                  <div
                    key={service.name}
                    className="card-hover rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-lg p-6"
                  >
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${service.accent}`}
                    >
                      {service.name}
                    </span>
                    <p className="mt-3 text-sm text-corporate-600 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-corporate-200" />
    </section>
  );
}