import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from '@phosphor-icons/react';
import { useCart } from '../context/CartContext';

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
            initial={{ opacity: 0, y: 22, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-full surface-espresso shadow-xl border hairline-dark"
          >
            <CheckCircle size={18} weight="fill" className="text-honey shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-medium whitespace-nowrap text-ink-light">
              {toast.message}
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="text-xs font-semibold text-honey hover:text-ink-light underline underline-offset-2 ml-1 cursor-pointer whitespace-nowrap"
            >
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
