import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useCart } from '../context/CartContext';

/**
 * Curved Bezier flying coffee bean animation from any Add button straight into the Bag button.
 */
export default function FlyingBeanLayer() {
  const { beanFlights } = useCart();
  const prefersReduced = useReducedMotion();

  if (prefersReduced || beanFlights.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[110] overflow-hidden"
    >
      <AnimatePresence>
        {beanFlights.map((f) => {
          const midX = (f.sx + f.ex) / 2;
          const midY = Math.min(f.sy, f.ey) - 120;

          return (
            <motion.div
              key={f.id}
              initial={{ x: f.sx - 11, y: f.sy - 11, scale: 1.2, rotate: -20, opacity: 1 }}
              animate={{
                x: [f.sx - 11, midX - 11, f.ex - 11],
                y: [f.sy - 11, midY - 11, f.ey - 11],
                scale: [1.2, 1.4, 0.55],
                rotate: [-20, 190, 410],
                opacity: [1, 1, 0.3],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.62, ease: [0.35, 0.05, 0.25, 1] }}
              className="fixed top-0 left-0 w-[22px] h-[22px]"
            >
              <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md">
                <ellipse
                  cx="12"
                  cy="12"
                  rx="7.5"
                  ry="10"
                  fill="#2b1b12"
                  stroke="#f2b441"
                  strokeWidth="1.4"
                />
                <path
                  d="M12 3C9.6 8 14.4 16 12 21"
                  stroke="#f2b441"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
