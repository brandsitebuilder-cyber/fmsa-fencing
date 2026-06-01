import { useState } from 'react';
import { Phone, MessageCircle, Shield, Package, ChevronRight, MapPin, Mail, ArrowRight } from 'lucide-react';

type FormMode = 'quote' | 'contact';

function App() {
  const [formMode, setFormMode] = useState<FormMode>('quote');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#08090A] text-slate-100">
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/27765626175"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-3 rounded-full shadow-lg shadow-red-600/25 transition-all duration-300 hover:scale-105"
      >
        <MessageCircle size={20} />
        <span className="font-medium text-sm">WhatsApp</span>
      </a>

      {/* Hero */}
      <header className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.08),transparent_50%)]" />
        <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-32 flex flex-col items-center text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white">
              FMSA<span className="text-red-500"> Fencing</span>
            </h1>
            <div className="h-1 w-24 bg-red-600 mx-auto mt-4 rounded-full" />
          </div>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
            National & International suppliers and installers of quality fencing
            and related products. Serving the Agricultural, Industrial, Commercial and Recreational markets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a
              href="#contact"
              onClick={() => setFormMode('quote')}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-3.5 rounded-lg font-semibold transition-all duration-200"
            >
              Request a Quote <ArrowRight size={18} />
            </a>
            <a
              href="tel:+27765626175"
              className="inline-flex items-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-200 px-8 py-3.5 rounded-lg font-semibold transition-all duration-200"
            >
              <Phone size={18} /> Call Now
            </a>
          </div>
        </div>
      </header>

      {/* Trust Bar */}
      <div className="bg-[#0C0D0F] border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
          <span className="flex items-center gap-2">
            <Shield size={16} className="text-red-500" /> Quality Guaranteed
          </span>
          <span className="hidden sm:block text-slate-700">|</span>
          <span className="flex items-center gap-2">
          <Package size={16} className="text-red-500" /> Supply & Installation
          </span>
          <span className="hidden sm:block text-slate-700">|</span>
          <span className="flex items-center gap-2">
            <MapPin size={16} className="text-red-500" /> Cape Town, South Africa
          </span>
        </div>
      </div>

      {/* Products */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Products
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Quality fencing — supplied and installed across South Africa and beyond
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Clear Fence',
              desc: 'Supply & install 25x76x2 Galvanised & Epoxy Coated steel fencing. Clean finish, built for agricultural and industrial use.',
            },
            {
              title: 'Slider Gates',
              desc: 'Supply & install heavy-duty slider gates. 3m standard, custom sizes for commercial and residential entrances.',
            },
            {
              title: 'Pedestrian Gates',
              desc: 'Supply & install 1m pedestrian gates with matching finish. Ideal for side access and walkways.',
            },
            {
              title: 'Spikes & Security',
              desc: 'Supply & install wall spikes and security toppings. Galvanised for long life in all conditions.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group bg-[#0C0D0F] border border-slate-800 hover:border-red-800/50 rounded-xl p-6 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-red-950/50 flex items-center justify-center mb-4">
                <ChevronRight size={20} className="text-red-500 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Markets Served */}
      <section className="bg-[#0C0D0F] border-y border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Markets We Serve
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              From farm fencing to industrial perimeters — we supply it all
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Agricultural', desc: 'Farm fencing, game fencing, livestock enclosures' },
              { label: 'Industrial', desc: 'Perimeter security, warehouse compounds, factory fencing' },
              { label: 'Commercial', desc: 'Business parks, retail centres, office perimeters' },
              { label: 'Recreational', desc: 'Sports fields, schools, parks, estate boundaries' },
            ].map((m) => (
              <div key={m.label} className="text-center p-6 rounded-xl border border-slate-800 bg-[#08090A]">
                <div className="text-red-500 font-bold text-lg mb-2">{m.label}</div>
                <p className="text-slate-400 text-sm">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              About FMSA (Pty) Ltd
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              FMSA (Pty) Ltd is a trusted supplier and installer of premium
              fencing products. Based in Eversdal, Cape Town, we serve clients across
              South Africa and internationally — handling both supply and professional installation.
            </p>
            <p className="text-slate-400 leading-relaxed">
              With years of industry experience, we provide quality fencing solutions
              for agricultural, industrial, commercial and recreational applications.
              Our products are built to last — galvanised, epoxy coated, and engineered
              for African conditions. We install what we supply — no middlemen, no compromise.
            </p>
          </div>
          <div className="bg-[#0C0D0F] border border-slate-800 rounded-xl p-8">
            <h3 className="text-white font-semibold mb-6 text-lg">Why Choose FMSA</h3>
            <ul className="space-y-4">
              {[
                'Supply & professional installation',
                'National & international coverage',
                'Galvanised & epoxy coated for durability',
                'Custom sizes and specifications available',
                'Reliable supply — trusted across industries',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-400 text-sm">
                  <span className="text-red-500 mt-0.5 flex-shrink-0">▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact / Quote Form */}
      <section id="contact" className="bg-[#0C0D0F] border-y border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get in Touch
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Need a quote or have a question? Reach out and we'll get back to you.
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            {/* Mode Toggle */}
            <div className="flex bg-[#08090A] border border-slate-800 rounded-lg p-1 mb-8">
              <button
                onClick={() => { setFormMode('quote'); setSubmitted(false); }}
                className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${
                  formMode === 'quote'
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Request a Quote
              </button>
              <button
                onClick={() => { setFormMode('contact'); setSubmitted(false); }}
                className={`flex-1 py-2.5 rounded-md text-sm font-medium transition-all ${
                  formMode === 'contact'
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                General Enquiry
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-12 bg-[#08090A] border border-slate-800 rounded-xl">
                <div className="w-16 h-16 rounded-full bg-green-950/50 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {formMode === 'quote' ? 'Quote Request Received!' : 'Message Sent!'}
                </h3>
                <p className="text-slate-400 text-sm">
                  We'll get back to you shortly. For urgent enquiries, call{' '}
                  <a href="tel:+27765626175" className="text-red-400 hover:text-red-300">076 562 6175</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#08090A] border border-slate-800 rounded-xl p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1.5">Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-[#0C0D0F] border border-slate-700 focus:border-red-600 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      required
                      className="w-full bg-[#0C0D0F] border border-slate-700 focus:border-red-600 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none transition-colors"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full bg-[#0C0D0F] border border-slate-700 focus:border-red-600 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                {formMode === 'quote' && (
                  <div>
                    <label className="block text-sm text-slate-400 mb-1.5">Product Interested In</label>
                    <select className="w-full bg-[#0C0D0F] border border-slate-700 focus:border-red-600 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none transition-colors">
                      <option value="">Select a product</option>
                      <option>Clear Fence (25x76x2)</option>
                      <option>Slider Gates</option>
                      <option>Pedestrian Gates</option>
                      <option>Spikes & Security</option>
                      <option>Other / Multiple Products</option>
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-sm text-slate-400 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full bg-[#0C0D0F] border border-slate-700 focus:border-red-600 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none transition-colors resize-none"
                    placeholder={
                      formMode === 'quote'
                        ? 'Tell us what you need — quantities, sizes, delivery location...'
                        : 'How can we help you?'
                    }
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-500 text-white font-semibold py-3.5 rounded-lg transition-all duration-200"
                >
                  {formMode === 'quote' ? 'Request Quote' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">FMSA Fencing</span>
            <span className="text-slate-700">—</span>
            <span>© {new Date().getFullYear()} FMSA (Pty) Ltd</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:+27765626175" className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
              <Phone size={14} /> 076 562 6175
            </a>
            <a href="https://wa.me/27765626175" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
              <MessageCircle size={14} /> WhatsApp
            </a>
            <a href="mailto:info@fmsafencing.co.za" className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
              <Mail size={14} /> Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
