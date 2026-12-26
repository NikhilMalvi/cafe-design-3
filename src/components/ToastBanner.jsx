import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function ToastBanner() {
  const { toast, setIsOpen } = useCart();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[85] pointer-events-none px-4 w-full max-w-sm flex justify-center"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="pointer-events-auto flex items-center gap-4 px-4 py-2.5 rounded-[10px] surface-espresso border hairline-dark shadow-[var(--shadow-lifted)]"
          >
            <span className="text-[13px] text-ink-light whitespace-nowrap">
              {toast.message}
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-[13px] font-medium text-ink-light underline underline-offset-4 hover:opacity-80 cursor-pointer whitespace-nowrap"
            >
              View bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
