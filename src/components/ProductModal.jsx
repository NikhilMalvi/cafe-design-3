import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from '@phosphor-icons/react';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL } from '../utils/motion';

const SIZES = [
  { label: '8 oz', delta: 0 },
  { label: '12 oz', delta: 0.75 },
  { label: '16 oz', delta: 1.5 },
];

const MILKS = [
  { label: 'Whole Milk', delta: 0 },
  { label: 'Barista Oat', delta: 0.8 },
  { label: 'Almond', delta: 0.8 },
  { label: 'No Milk', delta: 0 },
];

const TEMPS = ['Hot', 'Over Ice'];
const WARMTH = ['Warmed in Deck Oven', 'Room Temperature'];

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
    setTemp(product?.category === 'Cold Craft' ? 'Over Ice' : 'Hot');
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

  const handleAdd = (e) => {
    if (!product) return;
    let optionsLabel = '';
    if (isDrink) optionsLabel = `${SIZES[sizeIdx].label} · ${temp} · ${MILKS[milkIdx].label}`;
    else if (isPour) optionsLabel = `${SIZES[sizeIdx].label} · ${temp}`;
    else if (isBakery) optionsLabel = warmth;

    addItem(
      {
        id: product.id,
        name: product.name,
        image: product.image,
        price: unitPrice,
        optionsLabel,
        quantity,
      },
      e.currentTarget
    );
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
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#140c08]/68 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[1.75rem] bg-card text-espresso shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            <div className="md:col-span-5 relative min-h-[240px] md:min-h-full bg-cream-elevated">
              <img
                src={product.image}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover md:rounded-l-[1.75rem] rounded-t-[1.75rem] md:rounded-tr-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customization modal"
                className="md:hidden absolute top-4 right-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur text-espresso flex items-center justify-center cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-terracotta">
                      {product.origin}
                    </p>
                    <h2 className="font-display text-3xl font-bold leading-tight mt-1">
                      {product.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close customization modal"
                    className="hidden md:flex w-9 h-9 rounded-full border hairline items-center justify-center hover:bg-cream-elevated transition-colors shrink-0 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <p className="text-sm text-muted leading-relaxed">{product.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {product.notes.map((note) => (
                    <span
                      key={note}
                      className="px-2.5 py-1 rounded-full bg-cream-elevated text-xs text-espresso font-medium border hairline"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {(isDrink || isPour) && (
                  <div className="space-y-2 pt-2">
                    <span className="block text-xs font-mono uppercase tracking-wider text-muted">
                      Cup size
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {SIZES.map((s, idx) => (
                        <button
                          key={s.label}
                          type="button"
                          onClick={() => setSizeIdx(idx)}
                          className={`py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                            sizeIdx === idx
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream-elevated/60 text-espresso hairline hover:border-espresso/40'
                          }`}
                        >
                          {s.label}
                          {s.delta > 0 ? ` (+$${s.delta.toFixed(2)})` : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(isDrink || isPour) && (
                  <div className="space-y-2">
                    <span className="block text-xs font-mono uppercase tracking-wider text-muted">
                      Preparation
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {TEMPS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTemp(t)}
                          className={`py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                            temp === t
                              ? 'bg-terracotta text-ink-light border-terracotta'
                              : 'bg-cream-elevated/60 text-espresso hairline hover:border-terracotta/50'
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
                    <span className="block text-xs font-mono uppercase tracking-wider text-muted">
                      Milk preference
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {MILKS.map((m, idx) => (
                        <button
                          key={m.label}
                          type="button"
                          onClick={() => setMilkIdx(idx)}
                          className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            milkIdx === idx
                              ? 'bg-sage text-ink-light border-sage'
                              : 'bg-cream-elevated/60 text-espresso hairline hover:border-sage/50'
                          }`}
                        >
                          {m.label}
                          {m.delta > 0 ? ` (+$${m.delta.toFixed(2)})` : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {isBakery && (
                  <div className="space-y-2 pt-2">
                    <span className="block text-xs font-mono uppercase tracking-wider text-muted">
                      Serving preference
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {WARMTH.map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setWarmth(w)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            warmth === w
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream-elevated/60 text-espresso hairline hover:border-espresso/40'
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
                <div className="inline-flex items-center gap-1.5 rounded-full bg-cream-elevated p-1 border hairline">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-card transition-colors cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-card transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-terracotta hover:bg-espresso text-ink-light hover:text-cream text-sm font-semibold transition-colors cursor-pointer tabular-nums"
                >
                  <ShoppingBag size={17} aria-hidden="true" />
                  <span>Add · ${(unitPrice * quantity).toFixed(2)}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
