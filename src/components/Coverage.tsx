import { MapPinned, MapPin, Users, Navigation } from 'lucide-react';
import { useScrollReveal } from '../lib/useScrollReveal';

const towns = [
  { name: 'Cabiao', barangays: 23 },
  { name: 'San Antonio', barangays: 16 },
  { name: 'San Isidro', barangays: 9 },
  { name: 'Jaen', barangays: 27 },
  { name: 'Gapan', barangays: 23 },
];

export function Coverage() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1, 0);

  return (
    <section id="coverage" className="py-16 lg:py-24 bg-white">
      <div className="section-container">
        <div className="text-center mb-12 lg:mb-16">
          <span className="section-label">
            <span className="w-2 h-2 rounded-full bg-redirection-600" />
            Sakop ng Serbisyo
          </span>
          <h2 className="section-title">District 4, Nueva Ecija Coverage</h2>
          <p className="section-subtitle">
            Limang munisipyo, <strong className="text-corporate-900">98 barangays</strong>, at
            dedicated na rider sa bawat bayan — kada bayan may sariling taga-handa.
          </p>
        </div>

        <div ref={ref} className={`${isVisible ? 'reveal active' : 'reveal'}`}>
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <Stat icon={<MapPinned className="w-5 h-5" />} value="5" label="Municipalities" />
            <Stat icon={<MapPin className="w-5 h-5" />} value="98" label="Barangays" />
            <Stat icon={<Users className="w-5 h-5" />} value="Same-Town" label="Rider Dispatch" />
            <Stat icon={<Navigation className="w-5 h-5" />} value="Live" label="Rider Map (Owner)" />
          </div>

          {/* Town cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {towns.map((town) => (
              <div
                key={town.name}
                className="card-hover group rounded-2xl border border-corporate-200 bg-corporate-50/50 p-6 text-center hover:border-redirection-300 hover:bg-white"
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-redirection-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-corporate-900 mb-1">{town.name}</h3>
                <p className="text-sm text-corporate-600">{town.barangays} barangays</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-corporate-600 max-w-2xl mx-auto">
            Bawat rider ay may assigned na home town, at ang dispatch ay{' '}
            <strong className="text-corporate-900">
              same-town first-accept
            </strong>{' '}
            — ang unang available na rider sa parehong bayan na tumanggap ng job ang siyang
            makakuha nito.
          </p>
        </div>
      </div>
    </section>
  );
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-corporate-950 text-white p-5">
      <div className="w-9 h-9 rounded-lg bg-redirection-600/20 text-redirection-400 flex items-center justify-center mb-3">
        {icon}
      </div>
      <p className="text-2xl font-bold font-display">{value}</p>
      <p className="text-xs text-corporate-300 mt-1">{label}</p>
    </div>
  );
}
