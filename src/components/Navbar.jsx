import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, List, X, Sun, Moon } from '@phosphor-icons/react';
import BrandMark from './BrandMark';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { EASE_EDITORIAL } from './MotionPrimitives';

const NAV_LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/roastery', label: 'Roastery' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/events', label: 'Events' },
  { to: '/story', label: 'Story' },
  { to: '/brew-guide', label: 'Brew guide' },
  { to: '/faq', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalCount, setIsOpen, bagButtonRef } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const isHomeHero = pathname === '/' && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
        className={`fixed top-0 inset-x-0 z-50 h-16 transition-[background-color,border-color] duration-200 ${
          scrolled || menuOpen
            ? 'nav-scrolled border-b hairline'
            : isHomeHero
              ? 'bg-gradient-to-b from-[#161513]/65 to-transparent border-b border-transparent'
              : 'nav-scrolled border-b hairline'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-8 flex items-center justify-between gap-6">
          {/* Logo — flat geometric mark + clean Instrument Sans wordmark */}
          <Link
            to="/"
            className={`flex items-center gap-2 shrink-0 whitespace-nowrap transition-colors duration-150 ${
              isHomeHero ? 'text-ink-light' : 'text-espresso'
            }`}
            aria-label="Ochre Coffee Roasters home"
          >
            <BrandMark className="w-5 h-5" />
            <span className="font-sans text-[17px] font-medium tracking-[-0.01em] leading-none">
              Ochre
            </span>
          </Link>

          {/* Desktop Navigation — calm unboxed row with hairline active underline */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 text-[14px] font-normal whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? isHomeHero
                        ? 'text-ink-light font-medium'
                        : 'text-espresso font-medium'
                      : isHomeHero
                        ? 'text-ink-light/75 hover:text-ink-light'
                        : 'text-secondary hover:text-espresso'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className={`absolute left-0 right-0 -bottom-[2px] h-[1.5px] ${
                        isHomeHero ? 'bg-ink-light' : 'bg-terracotta'
                      }`}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Compact desktop/tablet navigation */}
          <nav
            aria-label="Compact navigation"
            className="hidden lg:flex xl:hidden items-center gap-5"
          >
            {NAV_LINKS.slice(0, 5).map((link) => {
              const isActive = pathname === link.to;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`text-[14px] whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? isHomeHero
                        ? 'text-ink-light font-medium'
                        : 'text-espresso font-medium'
                      : isHomeHero
                        ? 'text-ink-light/75 hover:text-ink-light'
                        : 'text-secondary hover:text-espresso'
                  }`}
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Controls — one quiet text link, one primary button, plain theme icon */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/visit"
              className={`hidden sm:inline-flex items-center text-[14px] whitespace-nowrap transition-colors duration-150 ${
                isHomeHero
                  ? 'text-ink-light/85 hover:text-ink-light'
                  : 'text-secondary hover:text-espresso'
              }`}
            >
              Book a table
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className={`w-8 h-8 rounded-[8px] flex items-center justify-center transition-colors duration-150 cursor-pointer ${
                isHomeHero
                  ? 'text-ink-light/80 hover:text-ink-light hover:bg-white/10'
                  : 'text-muted hover:text-espresso hover:bg-cream-elevated'
              }`}
            >
              {theme === 'dark' ? <Sun size={16} weight="regular" /> : <Moon size={16} weight="regular" />}
            </button>

            <button
              ref={bagButtonRef}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={`Open bag (${totalCount} items)`}
              className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-[8px] text-[13px] font-medium whitespace-nowrap transition-colors duration-150 active:scale-[0.98] cursor-pointer ${
                isHomeHero
                  ? 'bg-ink-light text-[#1f1b16] hover:bg-white'
                  : 'bg-espresso text-cream hover:bg-terracotta hover:text-on-accent'
              }`}
            >
              <ShoppingBag size={16} weight="regular" aria-hidden="true" />
              <span>Bag</span>
              <span className="font-mono text-[12px] tabular-nums opacity-80">
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[8px] border transition-colors duration-150 cursor-pointer ${
                isHomeHero
                  ? 'border-white/25 text-ink-light hover:bg-white/10'
                  : 'hairline text-espresso hover:bg-cream-elevated'
              }`}
            >
              {menuOpen ? <X size={18} /> : <List size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-40 surface-espresso pt-20 pb-8 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {[{ to: '/', label: 'Home' }, ...NAV_LINKS, { to: '/visit', label: 'Visit and book' }].map(
                (link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `py-3 border-b hairline-dark text-[18px] transition-colors ${
                        isActive ? 'text-ink-light font-medium' : 'text-[#b2aa9e] hover:text-ink-light'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="pt-8 space-y-1 text-[13px] text-[#a8a095]">
              <p className="text-ink-light font-medium">Mission Courtyard</p>
              <p>418 Valencia Passage, Portland, OR</p>
              <p>Daily, 6:45 AM to 6:00 PM</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
