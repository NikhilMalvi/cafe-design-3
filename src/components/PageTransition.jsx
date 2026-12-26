import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { EASE_EDITORIAL } from '../utils/motion';
import BrandMark from './BrandMark';

/**
 * Signature Espresso Curtain Wipe on route transitions (compositor yPercent sweep).
 */
export default function PageTransition({ children }) {
  const prefersReduced = useReducedMotion();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <>
      <motion.div
        key={`curtain-${pathname}`}
        aria-hidden="true"
        className="fixed inset-0 z-[80] surface-espresso pointer-events-none flex items-center justify-center"
        initial={{ y: '0%' }}
        animate={{ y: '-100%' }}
        transition={{ duration: 0.56, ease: EASE_EDITORIAL }}
      >
        <div className="flex items-center gap-3 text-ink-light">
          <BrandMark className="w-8 h-8" color="#f2b441" />
          <span className="font-display font-bold text-2xl tracking-tight">Ochre</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </>
  );
}
