import { motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { EASE_EDITORIAL } from '../utils/motion';
import BrandMark from './BrandMark';

/**
 * Signature Espresso Curtain Wipe on route transitions.
 * Scroll reset is handled cleanly by SmoothScroll (Lenis).
 */
export default function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();
  const { pathname } = useLocation();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <>
      <motion.div
        key={`curtain-${pathname}`}
        aria-hidden="true"
        style={{ willChange: 'transform' }}
        className="fixed inset-0 z-[80] surface-espresso pointer-events-none flex items-center justify-center"
        initial={{ y: '0%' }}
        animate={{ y: '-100%' }}
        transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
      >
        <div className="flex items-center gap-3 text-ink-light">
          <BrandMark className="w-8 h-8" color="#f2b441" />
          <span className="font-display font-bold text-2xl tracking-tight">Ochre</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </>
  );
}
