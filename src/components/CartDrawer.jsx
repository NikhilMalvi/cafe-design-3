import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash, Tag, CheckCircle, Clock, ShoppingBag } from '@phosphor-icons/react';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL } from '../utils/motion';

const PICKUP_SLOTS = ['ASAP (10–15 min)', 'In 30 min', 'In 45 min', 'In 1 hour'];
const TIP_OPTIONS = [0, 10, 15, 20];

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, subtotal } = useCart();
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [tipPct, setTipPct] = useState(15);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const discount = promoApplied ? subtotal * 0.15 : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const tipAmount = (discountedSubtotal * tipPct) / 100;
  const total = discountedSubtotal + tipAmount;

  const handlePromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'FIRSTCUP') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Try code FIRSTCUP for 15% off your order.');
    }
  };

  const handleCheckout = () => {
    const orderNum = `OCH-${Math.floor(1000 + Math.random() * 8999)}`;
    setOrderPlaced({
      id: orderNum,
      pickupSlot,
      total,
      itemCount: items.reduce((s, i) => s + i.quantity, 0),
    });
    clearCart();
    setPromoApplied(false);
    setPromoInput('');
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => setOrderPlaced(null), 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Order bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#140c08]/68 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 w-full max-w-md bg-card text-espresso h-full flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b hairline">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">Your Bag</h2>
                <p className="text-xs text-muted mt-0.5">
                  Pickup at Mission Courtyard · 418 Valencia Passage
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close order bag"
                className="w-10 h-10 rounded-full border hairline flex items-center justify-center hover:bg-cream-elevated transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait">
                {orderPlaced ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.94, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                    className="h-full flex flex-col items-center justify-center text-center py-12 space-y-5"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-sage-soft text-sage flex items-center justify-center"
                    >
                      <CheckCircle size={36} weight="fill" />
                    </motion.div>
                    <div className="space-y-2">
                      <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
                        Order {orderPlaced.id}
                      </p>
                      <h3 className="font-display text-3xl font-bold tracking-tight">
                        Brewing shortly.
                      </h3>
                      <p className="text-sm text-muted max-w-xs mx-auto leading-relaxed">
                        We received {orderPlaced.itemCount} item{orderPlaced.itemCount === 1 ? '' : 's'} totaling{' '}
                        <span className="font-semibold text-espresso tabular-nums">
                          ${orderPlaced.total.toFixed(2)}
                        </span>
                        . Ready {orderPlaced.pickupSlot.toLowerCase()}.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-7 py-3 rounded-full bg-terracotta text-ink-light text-sm font-semibold hover:bg-espresso hover:text-cream transition-colors cursor-pointer"
                    >
                      Continue exploring
                    </button>
                  </motion.div>
                ) : items.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-14 space-y-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-cream-elevated flex items-center justify-center text-muted">
                      <ShoppingBag size={26} />
                    </div>
                    <h3 className="font-display text-2xl font-bold">Your bag is quiet.</h3>
                    <p className="text-sm text-muted max-w-xs">
                      Add a single-origin pour-over, cardamom morning bun, or freshly roasted bag to start your pickup order.
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-2 px-6 py-2.5 rounded-full bg-terracotta text-ink-light text-sm font-semibold hover:bg-espresso hover:text-cream transition-colors cursor-pointer"
                    >
                      Browse menu
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="list" className="space-y-6">
                    <ul className="space-y-4">
                      <AnimatePresence initial={false}>
                        {items.map((item) => (
                          <motion.li
                            key={item.cartKey}
                            layout
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 40, height: 0 }}
                            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                            className="flex gap-3.5 pb-4 border-b hairline"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 rounded-2xl object-cover shrink-0 bg-cream-elevated"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h3 className="font-display text-lg font-semibold leading-snug text-espresso truncate">
                                    {item.name}
                                  </h3>
                                  {item.optionsLabel && (
                                    <p className="text-xs text-muted mt-0.5 line-clamp-2">
                                      {item.optionsLabel}
                                    </p>
                                  )}
                                </div>
                                <span className="font-semibold text-sm tabular-nums shrink-0">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>

                              <div className="flex items-center justify-between mt-3">
                                <div className="inline-flex items-center gap-1 rounded-full bg-cream-elevated p-0.5 border hairline">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.cartKey, -1)}
                                    aria-label={`Decrease quantity of ${item.name}`}
                                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-card transition-colors cursor-pointer"
                                  >
                                    <Minus size={13} />
                                  </button>
                                  <span className="w-6 text-center text-xs font-semibold tabular-nums">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(item.cartKey, 1)}
                                    aria-label={`Increase quantity of ${item.name}`}
                                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-card transition-colors cursor-pointer"
                                  >
                                    <Plus size={13} />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => removeItem(item.cartKey)}
                                  aria-label={`Remove ${item.name} from bag`}
                                  className="text-muted hover:text-cherry transition-colors p-1.5 cursor-pointer"
                                >
                                  <Trash size={15} />
                                </button>
                              </div>
                            </div>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted">
                        <Clock size={14} aria-hidden="true" />
                        <span>Pickup window</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {PICKUP_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPickupSlot(slot)}
                            className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                              pickupSlot === slot
                                ? 'bg-espresso text-cream border-espresso'
                                : 'bg-cream-elevated/60 text-espresso hairline hover:border-espresso/40'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <span className="block text-xs font-mono uppercase tracking-wider text-muted">
                        Barista appreciation
                      </span>
                      <div className="grid grid-cols-4 gap-2">
                        {TIP_OPTIONS.map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setTipPct(pct)}
                            className={`py-2 rounded-xl text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                              tipPct === pct
                                ? 'bg-terracotta text-ink-light border-terracotta'
                                : 'bg-cream-elevated/60 text-espresso hairline hover:border-terracotta/50'
                            }`}
                          >
                            {pct === 0 ? 'None' : `${pct}%`}
                          </button>
                        ))}
                      </div>
                    </div>

                    <form onSubmit={handlePromo} className="space-y-1.5">
                      <label
                        htmlFor="promo-code"
                        className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted"
                      >
                        <Tag size={14} aria-hidden="true" />
                        <span>Promo code</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="promo-code"
                          type="text"
                          value={promoInput}
                          onChange={(e) => {
                            setPromoInput(e.target.value);
                            if (promoError) setPromoError('');
                          }}
                          placeholder="FIRSTCUP"
                          className="flex-1 px-3.5 py-2 rounded-xl bg-cream-elevated/70 border hairline text-sm text-espresso placeholder:text-muted/60 focus:border-terracotta focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl border hairline text-xs font-semibold hover:bg-espresso hover:text-cream transition-colors cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {promoApplied && (
                        <p className="text-xs text-sage font-medium">
                          15% welcome discount applied (FIRSTCUP).
                        </p>
                      )}
                      {promoError && (
                        <p role="alert" className="text-xs text-cherry">
                          {promoError}
                        </p>
                      )}
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {items.length > 0 && !orderPlaced && (
              <div className="border-t hairline bg-cream-elevated px-6 py-5 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-sage">
                      <span>FIRSTCUP (15%)</span>
                      <span className="tabular-nums">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted">
                    <span>Tip ({tipPct}%)</span>
                    <span className="tabular-nums">${tipAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-display font-bold text-xl pt-2 border-t hairline text-espresso">
                    <span>Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-full bg-terracotta hover:bg-espresso text-ink-light hover:text-cream text-sm font-semibold transition-colors cursor-pointer tabular-nums"
                >
                  Place Pickup Order · ${total.toFixed(2)}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
