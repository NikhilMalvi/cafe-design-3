import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus } from '@phosphor-icons/react';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL } from './MotionPrimitives';

const SIZES = [
  { label: '8 oz', delta: 0 },
  { label: '12 oz', delta: 0.75 },
  { label: '16 oz', delta: 1.5 },
];

const MILKS = [
  { label: 'Whole milk', delta: 0 },
  { label: 'Barista oat', delta: 0.8 },
  { label: 'Almond', delta: 0.8 },
  { label: 'No milk', delta: 0 },
];

const TEMPS = ['Hot', 'Over ice'];
const WARMTH = ['Warmed', 'Room temperature'];

export default function ProductModal({ product, onClose }) {
  const { addItem } = useCart();
  const [sizeIdx, setSizeIdx] = useState(1);
  const [milkIdx, setMilkIdx] = useState(0);
  const [temp, setTemp] = useState('Hot');
  const [warmth, setWarmth] = useState(WARMTH[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSizeIdx(1);
    setMilkIdx(product?.tags?.includes('Vegan') ? 1 : 0);
    setTemp(product?.category === 'Cold Craft' ? 'Over ice' : 'Hot');
    setWarmth(WARMTH[0]);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const isDrink = product?.customizable === 'drink';
  const isPour = product?.customizable === 'pour';
  const isBakery = product?.customizable === 'bakery';

  const unitPrice = product
    ? product.price +
      (isDrink || isPour ? SIZES[sizeIdx].delta : 0) +
      (isDrink ? MILKS[milkIdx].delta : 0)
    : 0;

  const handleAdd = () => {
    if (!product) return;
    let optionsLabel = '';
    if (isDrink) optionsLabel = `${SIZES[sizeIdx].label}, ${temp}, ${MILKS[milkIdx].label}`;
    else if (isPour) optionsLabel = `${SIZES[sizeIdx].label}, ${temp}`;
    else if (isBakery) optionsLabel = warmth;

    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      price: unitPrice,
      optionsLabel,
      quantity,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Customize ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161513]/60"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[16px] bg-card border hairline text-espresso shadow-[var(--shadow-lifted)] grid grid-cols-1 md:grid-cols-12"
          >
            <div className="md:col-span-5 relative min-h-[240px] bg-cream-elevated">
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="md:hidden absolute top-3 right-3 w-8 h-8 rounded-[8px] bg-card/95 border hairline text-espresso flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="md:col-span-7 p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-mono text-muted">
                      {product.origin}
                    </p>
                    <h2 className="font-display text-[28px] leading-[1.15] mt-1">
                      {product.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="hidden md:flex w-8 h-8 rounded-[8px] border hairline items-center justify-center text-muted hover:text-espresso hover:bg-cream-elevated transition-colors duration-150 shrink-0 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <p className="text-[14px] text-secondary leading-relaxed">{product.description}</p>

                <p className="text-[12px] text-muted">
                  Tasting notes: {product.notes.join(', ')}
                </p>

                {(isDrink || isPour) && (
                  <div className="space-y-2 pt-2 border-t hairline">
                    <span className="block text-[12px] text-muted">Size</span>
                    <div className="grid grid-cols-3 gap-2">
                      {SIZES.map((s, idx) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => setSizeIdx(idx)}
                          className={`h-9 rounded-[8px] text-[13px] font-medium border transition-colors duration-150 cursor-pointer tabular-nums ${
                            sizeIdx === idx
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream text-secondary hairline hover:text-espresso'
                          }`}
                        >
                          {s.label}
                          {s.delta > 0 ? ` +$${s.delta.toFixed(2)}` : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(isDrink || isPour) && (
                  <div className="space-y-2">
                    <span className="block text-[12px] text-muted">Temperature</span>
                    <div className="grid grid-cols-2 gap-2">
                      {TEMPS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTemp(t)}
                          className={`h-9 rounded-[8px] text-[13px] font-medium border transition-colors duration-150 cursor-pointer ${
                            temp === t
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream text-secondary hairline hover:text-espresso'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {isDrink && (
                  <div className="space-y-2">
                    <span className="block text-[12px] text-muted">Milk</span>
                    <div className="grid grid-cols-2 gap-2">
                      {MILKS.map((m, idx) => (
                        <button
                          key={m.label}
                          type="button"
                          onClick={() => setMilkIdx(idx)}
                          className={`h-9 px-3 rounded-[8px] text-[13px] font-medium border transition-colors duration-150 cursor-pointer tabular-nums ${
                            milkIdx === idx
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream text-secondary hairline hover:text-espresso'
                          }`}
                        >
                          {m.label}
                          {m.delta > 0 ? ` +$${m.delta.toFixed(2)}` : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {isBakery && (
                  <div className="space-y-2 pt-2 border-t hairline">
                    <span className="block text-[12px] text-muted">Serving</span>
                    <div className="grid grid-cols-2 gap-2">
                      {WARMTH.map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setWarmth(w)}
                          className={`h-9 px-3 rounded-[8px] text-[13px] font-medium border transition-colors duration-150 cursor-pointer ${
                            warmth === w
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream text-secondary hairline hover:text-espresso'
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-4 border-t hairline">
                <div className="inline-flex items-center rounded-[8px] border hairline bg-cream-elevated">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-10 flex items-center justify-center text-secondary hover:text-espresso cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-7 text-center text-[13px] font-mono tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-10 flex items-center justify-center text-secondary hover:text-espresso cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 h-10 rounded-[8px] bg-terracotta hover:bg-terracotta-hover text-on-accent text-[14px] font-medium transition-colors duration-150 active:scale-[0.98] cursor-pointer tabular-nums"
                >
                  Add to bag · ${(unitPrice * quantity).toFixed(2)}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
