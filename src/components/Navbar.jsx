import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, List, X, Sun, Moon, ArrowUpRight } from '@phosphor-icons/react';
import BrandMark from './BrandMark';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { EASE_EDITORIAL } from '../utils/motion';

const NAV_LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/roastery', label: 'Roastery' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/events', label: 'Events' },
  { to: '/story', label: 'Story' },
  { to: '/brew-guide', label: 'Brew Lab' },
  { to: '/faq', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount, setIsOpen, bagButtonRef, bagPulseKey } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const isHomeHero = pathname === '/' && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-300 ${
          scrolled || menuOpen
            ? 'nav-scrolled border-b hairline py-2.5 shadow-[0_8px_28px_-18px_rgba(43,27,18,0.28)]'
            : isHomeHero
              ? 'bg-gradient-to-b from-[#2b1b12]/65 via-[#2b1b12]/24 to-transparent py-5'
              : 'nav-scrolled py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-3">
          <Link
            to="/"
            className={`group flex items-center gap-2 shrink-0 whitespace-nowrap transition-colors ${
              isHomeHero ? 'text-ink-light' : 'text-espresso'
            }`}
            aria-label="Ochre Coffee Roasters Home"
          >
            <BrandMark
              className="w-7 h-7 transition-transform duration-500 group-hover:rotate-45"
              color={isHomeHero ? '#f2b441' : '#b4471f'}
            />
            <span className="font-display text-2xl font-bold tracking-tight leading-none">
              Ochre
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className={`hidden xl:flex items-center gap-1 px-2 py-1 rounded-full border isolate transition-colors ${
              isHomeHero
                ? 'bg-[#2b1b12]/35 backdrop-blur-md border-white/20'
                : 'bg-card/85 border-espresso/12'
            }`}
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`relative px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? isHomeHero
                        ? 'text-honey font-semibold'
                        : 'text-terracotta font-semibold'
                      : isHomeHero
                        ? 'text-ink-light/90 hover:text-ink-light'
                        : 'text-muted hover:text-espresso'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={`absolute left-3 right-3 bottom-0.5 h-[2.5px] rounded-full ${
                        isHomeHero ? 'bg-honey' : 'bg-terracotta'
                      }`}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <nav
            aria-label="Compact navigation"
            className={`hidden lg:flex xl:hidden items-center gap-1 px-2 py-1 rounded-full border isolate transition-colors ${
              isHomeHero
                ? 'bg-[#2b1b12]/35 backdrop-blur-md border-white/20'
                : 'bg-card/85 border-espresso/12'
            }`}
          >
            {NAV_LINKS.slice(0, 5).map((link) => {
              const isActive = pathname === link.to;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`relative px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? isHomeHero
                        ? 'text-honey font-semibold'
                        : 'text-terracotta font-semibold'
                      : isHomeHero
                        ? 'text-ink-light/90 hover:text-ink-light'
                        : 'text-muted hover:text-espresso'
                  }`}
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light cream theme' : 'Dark espresso theme'}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isHomeHero
                  ? 'border-white/30 text-ink-light hover:bg-white/15'
                  : 'border-espresso/15 text-espresso hover:bg-cream-elevated'
              }`}
            >
              {theme === 'dark' ? (
                <Sun size={17} weight="fill" className="text-honey" />
              ) : (
                <Moon size={16} weight="duotone" />
              )}
            </button>

            <Link
              to="/visit"
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap transition-colors border ${
                isHomeHero
                  ? 'border-white/35 text-ink-light hover:bg-ink-light hover:text-[#2b1b12]'
                  : 'border-espresso/20 text-espresso hover:bg-espresso hover:text-cream'
              }`}
            >
              <span>Book a table</span>
              <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </Link>

            <motion.button
              ref={bagButtonRef}
              key={bagPulseKey}
              initial={bagPulseKey > 0 ? { scale: 1.22 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 15 }}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={`Open order bag (${totalCount} items)`}
              className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isHomeHero
                  ? 'bg-honey text-[#2b1b12] hover:bg-ink-light'
                  : 'bg-terracotta text-ink-light hover:bg-espresso hover:text-cream'
              }`}
            >
              <ShoppingBag size={17} weight="bold" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold tabular-nums ${
                  isHomeHero ? 'bg-[#2b1b12] text-ink-light' : 'bg-ink-light text-[#2b1b12]'
                }`}
              >
                {totalCount}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                isHomeHero
                  ? 'border-white/35 text-ink-light hover:bg-white/15'
                  : 'border-espresso/15 text-espresso hover:bg-cream-elevated'
              }`}
            >
              {menuOpen ? <X size={19} /> : <List size={19} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.44, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-40 surface-espresso pt-24 pb-10 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[{ to: '/', label: 'Home' }, ...NAV_LINKS, { to: '/visit', label: 'Visit & Book' }].map(
                (link, idx) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04, duration: 0.4, ease: EASE_EDITORIAL }}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `flex items-baseline justify-between py-2.5 border-b hairline-dark font-display text-3xl font-bold tracking-tight transition-colors ${
                          isActive ? 'text-honey' : 'text-ink-light hover:text-honey'
                        }`
                      }
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-[#d4c0b0]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </NavLink>
                  </motion.div>
                )
              )}
            </nav>

            <div className="pt-8 space-y-2 text-sm text-[#d4c0b0]">
              <p className="font-mono text-xs uppercase tracking-widest text-honey">
                Mission Courtyard
              </p>
              <p>418 Valencia Passage, Portland, OR</p>
              <p>Open daily · 6:45 AM – 6:00 PM</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
