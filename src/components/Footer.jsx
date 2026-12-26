import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, EnvelopeSimple, WhatsappLogo } from '@phosphor-icons/react';
import BrandMark from './BrandMark';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="surface-espresso border-t hairline-dark mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b hairline-dark">
          {/* Newsletter */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-ink-light">
              <BrandMark className="w-5 h-5" />
              <span className="text-[16px] font-medium">Ochre</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[32px] leading-[1.15] text-ink-light">
              Roast dispatch
            </h2>
            <p className="text-[14px] text-[#b2aa9e] leading-relaxed max-w-sm">
              One short note every other Thursday when a new single-origin lot leaves the drum or a Friday cupping opens.
            </p>

            {subscribed ? (
              <p className="text-[14px] text-ink-light pt-1">
                You are subscribed to the roast dispatch
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2 max-w-sm pt-1">
                <div className="flex gap-2">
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
                    placeholder="Email address"
                    className="flex-1 h-10 px-3 rounded-[8px] bg-[#22201d] border hairline-dark text-ink-light placeholder:text-[#8e877d] text-[14px] focus:border-terracotta focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-[8px] bg-ink-light text-[#161513] hover:bg-white text-[14px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p role="alert" className="text-[12px] text-[#dc6868]">
                    {error}
                  </p>
                )}
              </form>
            )}

            <a
              href="https://wa.me/15035550148?text=Hello%20Ochre%20Coffee%2C%20I%20have%20a%20question%20about%20a%20table."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[13px] text-[#b2aa9e] hover:text-ink-light transition-colors duration-150 pt-1"
            >
              <WhatsappLogo size={16} weight="regular" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </div>

          {/* Directory */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[14px]">
            <div>
              <h3 className="text-[12px] font-medium text-[#8e877d] mb-4">Explore</h3>
              <ul className="space-y-2 text-[#b2aa9e]">
                {[
                  { to: '/menu', label: 'Menu' },
                  { to: '/roastery', label: 'Roastery' },
                  { to: '/gallery', label: 'Gallery' },
                  { to: '/events', label: 'Events' },
                  { to: '/story', label: 'Story' },
                  { to: '/brew-guide', label: 'Brew guide' },
                  { to: '/faq', label: 'FAQ' },
                  { to: '/visit', label: 'Visit' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hover:text-ink-light transition-colors duration-150"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium text-[#8e877d] mb-4">Hours</h3>
              <ul className="space-y-4 text-[#b2aa9e]">
                <li>
                  <span className="block text-ink-light font-medium mb-1">Mission Courtyard</span>
                  <span className="block tabular-nums">Mon–Fri, 6:45 AM–6:00 PM</span>
                  <span className="block tabular-nums">Sat–Sun, 7:30 AM–6:30 PM</span>
                </li>
                <li>
                  <span className="block text-ink-light font-medium mb-1">Harbor Roastery</span>
                  <span className="block tabular-nums">Wed–Fri, 8:00 AM–5:00 PM</span>
                  <span className="block tabular-nums">Sat–Sun, 8:30 AM–5:30 PM</span>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[12px] font-medium text-[#8e877d] mb-4">Locations</h3>
              <ul className="space-y-3 text-[#b2aa9e]">
                <li className="flex items-start gap-2.5">
                  <MapPin size={16} weight="regular" className="mt-0.5 text-[#8e877d] shrink-0" aria-hidden="true" />
                  <span>418 Valencia Passage, Portland, OR 97209</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone size={16} weight="regular" className="text-[#8e877d] shrink-0" aria-hidden="true" />
                  <a href="tel:+15035550148" className="hover:text-ink-light transition-colors duration-150 tabular-nums">
                    (503) 555-0148
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <EnvelopeSimple size={16} weight="regular" className="text-[#8e877d] shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:hello@ochreroasters.com"
                    className="hover:text-ink-light transition-colors duration-150 break-all"
                  >
                    hello@ochreroasters.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#8e877d]">
          <p>Ochre Coffee Roasters &amp; Bakery, Portland</p>
          <p className="tabular-nums">© {new Date().getFullYear()} Ochre</p>
        </div>
      </div>
    </footer>
  );
}
