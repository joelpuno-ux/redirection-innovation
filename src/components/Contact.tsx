import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-16 lg:py-24 relative overflow-hidden">
      <div className="section-container">
        <div className="text-center mb-10 lg:mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-redirection-100 text-redirection-700 text-sm font-medium mb-6">
                        <span className="w-2 h-2 rounded-full bg-redirection-600" />
            Get In Touch
          </span>
          <h2 className="section-title">Partner With Us</h2>
          <p className="section-subtitle">
            Local merchants and whitelisted riders — join BillMoCo Express and grow your business
            with transparent service fees and dedicated local support across District 4, Nueva Ecija.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-premium border border-gray-100">
            <h3 className="text-2xl font-bold text-corporate-900 mb-2">Join BillMoCo Express</h3>
            <p className="text-sm text-corporate-600 mb-6">
              Merchants and whitelisted riders — send us your details and our partner team will
              reach out. You can also email{' '}
              <a
                href="mailto:support@redirectioninnovation.com"
                className="text-redirection-600 hover:text-redirection-700 font-medium underline underline-offset-2"
              >
                support@redirectioninnovation.com
              </a>{' '}
              directly.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you for your interest! We will get in touch with you shortly.');
              }}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-redirection-600 focus:border-redirection-600 outline-none transition-colors"
                  placeholder="Juan Dela Cruz"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-redirection-600 focus:border-redirection-600 outline-none transition-colors"
                  placeholder="juan@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-redirection-600 focus:border-redirection-600 outline-none transition-colors"
                  placeholder="+63 9xx xxx xxxx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">I am interested in</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-redirection-600 focus:border-redirection-600 outline-none transition-colors bg-white"
                                >
                  <option>Merchant Partner — Food Order</option>
                  <option>Merchant Partner — Bayad-Bills</option>
                  <option>Merchant Partner — Pabili</option>
                  <option>Rider Partner — Pahatid / Delivery (whitelisted)</option>
                  <option>Both Merchant &amp; Rider</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 mb-1">Location / City</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-redirection-600 focus:border-redirection-600 outline-none transition-colors"
                  placeholder="Cabiao, San Antonio, San Isidro, Jaen, Gapan"
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full flex justify-center"
              >
                <Send className="w-4 h-4 mr-2" /> Submit Application
              </button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            <InfoCard
              icon={<MapPin className="w-5 h-5" />}
              title="Head Office"
              description="Redirection Innovation Inc.<br />Purok 4, San Carlos, Cabiao, Nueva Ecija"
            />
            <InfoCard
              icon={<Phone className="w-5 h-5" />}
              title="Partner Hotline"
              description="09613497061<br />Merchant & Rider Support"
            />
            <InfoCard
              icon={<Mail className="w-5 h-5" />}
              title="Email"
              description="support@redirectioninnovation.com"
            />
          </div>
        </div>

        {/* Partnership Highlights */}
        <div className="mt-12 lg:mt-16 rounded-2xl bg-redirection-600 p-8 lg:p-12 text-white shadow-premium-red overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-redirection-400/20 via-redirection-900/0 to-redirection-900/0" />
          <div className="relative z-10 text-center">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Ready to grow your business?</h3>
            <p className="text-redirection-100/90 mb-8 max-w-xl mx-auto">
              Join BillMoCo Express as a merchant or a whitelisted rider. Transparent service fees,
              dedicated local support, and a growing customer base across District 4, Nueva Ecija —
              Cabiao, San Antonio, San Isidro, Jaen, and Gapan.
            </p>
            <a
              href="mailto:support@redirectioninnovation.com"
              className="inline-flex items-center gap-2 bg-white text-redirection-600 hover:bg-redirection-50 font-semibold px-8 py-3 rounded-xl transition-colors"
            >
              <Send className="w-4 h-4" />
              Email Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
      <div className="w-12 h-12 bg-redirection-50 rounded-lg flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-dark-900">{title}</h4>
        <p className="text-dark-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: description }} />
      </div>
    </div>
  );
}