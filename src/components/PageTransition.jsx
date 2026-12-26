import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { EASE_EDITORIAL } from './MotionPrimitives';

/**
 * Quiet route transition (short opacity + 8px rise, zero theatrical full-screen curtain).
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
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
