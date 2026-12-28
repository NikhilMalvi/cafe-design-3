import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  MapPin,
  Phone,
  EnvelopeSimple,
  WhatsappLogo,
} from '@phosphor-icons/react';
import BrandMark from './BrandMark';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(footerRef.current);
    return () => obs.disconnect();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      ref={footerRef}
      className={`surface-espresso relative overflow-hidden mt-12 ${visible ? '' : 'ambient-paused'}`}
    >
      {/* Slowly moving SVG wave crest on top edge */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-10 sm:h-14 overflow-hidden bg-cream pointer-events-none"
      >
        <div className="wave-scroll-slow flex w-[200%] h-full">
          {[0, 1].map((k) => (
            <svg
              key={k}
              viewBox="0 0 1200 80"
              preserveAspectRatio="none"
              className="w-1/2 h-full block shrink-0"
            >
              <path
                d="M0 40 C200 80 400 0 600 40 C800 80 1000 0 1200 40 L1200 80 L0 80 Z"
                fill="var(--fixed-dark)"
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Pure radial gradient warm glow (zero Gaussian blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(242,180,65,0.18) 0%, rgba(242,180,65,0) 68%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 sm:pt-28 pb-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b hairline-dark">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5 text-honey">
              <BrandMark className="w-6 h-6" color="#f2b441" />
              <span className="font-mono text-xs uppercase tracking-[0.18em]">
                Roast Dispatch
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.1] tracking-tight text-ink-light">
              Fresh harvest drops &amp; quiet morning notes.
            </h2>
            <p className="text-sm text-[#d4c0b0] leading-relaxed max-w-md">
              One short letter every other Thursday when a new lot leaves the copper drum or a Friday cupping opens up.
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-sage/35 border border-sage text-ink-light text-sm"
                >
                  <CheckCircle size={20} weight="fill" className="text-emerald-300 shrink-0" />
                  <span>You’re on the list. Expect our next roast note soon.</span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubscribe}
                  noValidate
                  className="space-y-2 max-w-md"
                >
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="footer-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="you@domain.com"
                      className="flex-1 px-4 py-3 rounded-full bg-white/10 border hairline-dark text-ink-light placeholder:text-[#d4c0b0]/70 text-sm focus:border-honey focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-terracotta hover:bg-honey text-ink-light hover:text-[#2b1b12] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Join</span>
                      <ArrowRight size={16} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                  {error && (
                    <p role="alert" className="text-xs text-honey pl-4">
                      {error}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>

            <a
              href="https://wa.me/15035550148?text=Hello%20Ochre%20Coffee%2C%20I%27d%20love%20to%20ask%20about%20a%20table."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2f5a45] hover:bg-[#3f755b] text-ink-light text-xs font-semibold transition-colors"
            >
              <WhatsappLogo size={17} weight="fill" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-honey mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#d4c0b0]">
                {[
                  { to: '/menu', label: 'Seasonal Menu' },
                  { to: '/roastery', label: 'Single Origins' },
                  { to: '/gallery', label: 'Photo Gallery' },
                  { to: '/events', label: 'Events & Parties' },
                  { to: '/story', label: 'Our Story' },
                  { to: '/brew-guide', label: 'Brew Lab' },
                  { to: '/faq', label: 'Common Questions' },
                  { to: '/visit', label: 'Visit & Reserve' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hover:text-ink-light transition-colors inline-block py-0.5"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-honey mb-4">
                Hours
              </h3>
              <ul className="space-y-3 text-sm text-[#d4c0b0]">
                <li>
                  <span className="block text-ink-light font-medium">Mission Courtyard</span>
                  <span>Mon–Fri: 6:45 AM – 6 PM</span>
                  <span className="block">Sat–Sun: 7:30 AM – 6:30 PM</span>
                </li>
                <li>
                  <span className="block text-ink-light font-medium">Harbor Roastery</span>
                  <span>Wed–Fri: 8 AM – 5 PM</span>
                  <span className="block">Sat–Sun: 8:30 AM – 5:30 PM</span>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-honey mb-4">
                Find Us
              </h3>
              <ul className="space-y-3 text-sm text-[#d4c0b0]">
                <li className="flex items-start gap-2">
                  <motion.span
                    initial={{ y: -24, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 14 }}
                    className="mt-0.5 text-honey shrink-0 inline-block"
                  >
                    <MapPin size={17} weight="fill" aria-hidden="true" />
                  </motion.span>
                  <span>418 Valencia Passage, Portland, OR</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={16} className="text-honey shrink-0" aria-hidden="true" />
                  <a href="tel:+15035550148" className="hover:text-ink-light transition-colors">
                    (503) 555-0148
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <EnvelopeSimple size={16} className="text-honey shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:hello@ochreroasters.com"
                    className="hover:text-ink-light transition-colors break-all"
                  >
                    hello@ochreroasters.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="py-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div
            aria-hidden="true"
            className="font-display font-bold text-[clamp(3.6rem,11vw,8.8rem)] leading-[0.82] tracking-tighter text-ink-light/92 select-none"
          >
            Ochre<span className="text-honey">.</span>
          </div>
          <div className="text-xs text-[#d4c0b0] space-y-1 md:text-right">
            <p>Small-batch coffee roasted in Portland with direct-trade partners.</p>
            <p>© {new Date().getFullYear()} Ochre Coffee Roasters &amp; Bakery.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
