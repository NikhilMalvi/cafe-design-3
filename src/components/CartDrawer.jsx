import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash, Tag, CheckCircle, Clock, ShoppingBag } from '@phosphor-icons/react';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL } from './MotionPrimitives';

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
      setPromoError('Use code FIRSTCUP for 15% off');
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
    setTimeout(() => setOrderPlaced(null), 240);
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
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#161513]/60"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="relative z-10 w-full max-w-md bg-card text-espresso h-full flex flex-col border-l hairline shadow-[var(--shadow-lifted)]"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b hairline">
              <div>
                <h2 className="text-[18px] font-medium text-espresso">Order bag</h2>
                <p className="text-[12px] text-muted mt-0.5">
                  Pickup · Mission Courtyard
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="w-8 h-8 rounded-[8px] border hairline flex items-center justify-center text-muted hover:text-espresso hover:bg-cream-elevated transition-colors duration-150 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <CheckCircle size={28} weight="regular" className="text-sage" aria-hidden="true" />
                  <p className="font-mono text-[12px] text-muted tabular-nums">
                    Order {orderPlaced.id}
                  </p>
                  <h3 className="font-display text-[28px] leading-tight">
                    Order received
                  </h3>
                  <p className="text-[14px] text-secondary max-w-xs leading-relaxed">
                    {orderPlaced.itemCount} item{orderPlaced.itemCount === 1 ? '' : 's'} totaling{' '}
                    <span className="font-medium text-espresso tabular-nums">
                      ${orderPlaced.total.toFixed(2)}
                    </span>
                    . Ready {orderPlaced.pickupSlot.toLowerCase()}.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="h-10 px-5 rounded-[8px] bg-espresso text-cream hover:bg-terracotta hover:text-on-accent text-[14px] font-medium transition-colors duration-150 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-3">
                  <ShoppingBag size={24} weight="regular" className="text-muted" aria-hidden="true" />
                  <h3 className="text-[16px] font-medium text-espresso">Your bag is empty</h3>
                  <p className="text-[13px] text-muted max-w-xs leading-relaxed">
                    Add a coffee, pastry, or whole-bean bag from the menu to start a pickup order.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li
                        key={item.cartKey}
                        className="flex gap-3 pb-4 border-b hairline"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-[8px] object-cover shrink-0 bg-cream-elevated"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-[14px] font-medium text-espresso truncate">
                                {item.name}
                              </h3>
                              {item.optionsLabel && (
                                <p className="text-[12px] text-muted mt-0.5 truncate">
                                  {item.optionsLabel}
                                </p>
                              )}
                            </div>
                            <span className="text-[13px] font-mono text-espresso tabular-nums shrink-0">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center rounded-[8px] border hairline bg-cream-elevated">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center text-secondary hover:text-espresso cursor-pointer"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-6 text-center text-[12px] font-mono tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.cartKey, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-7 h-7 flex items-center justify-center text-secondary hover:text-espresso cursor-pointer"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.cartKey)}
                              aria-label={`Remove ${item.name}`}
                              className="text-muted hover:text-cherry transition-colors duration-150 p-1 cursor-pointer"
                            >
                              <Trash size={15} />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Pickup slot */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[12px] text-muted">
                      <Clock size={14} aria-hidden="true" />
                      <span>Pickup window</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {PICKUP_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setPickupSlot(slot)}
                          className={`h-9 px-3 rounded-[8px] text-[12px] font-medium border transition-colors duration-150 cursor-pointer ${
                            pickupSlot === slot
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream text-secondary hairline hover:text-espresso'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tip */}
                  <div className="space-y-2">
                    <span className="block text-[12px] text-muted">Tip</span>
                    <div className="grid grid-cols-4 gap-2">
                      {TIP_OPTIONS.map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => setTipPct(pct)}
                          className={`h-9 rounded-[8px] text-[12px] font-medium font-mono tabular-nums border transition-colors duration-150 cursor-pointer ${
                            tipPct === pct
                              ? 'bg-espresso text-cream border-espresso'
                              : 'bg-cream text-secondary hairline hover:text-espresso'
                          }`}
                        >
                          {pct === 0 ? 'None' : `${pct}%`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Promo */}
                  <form onSubmit={handlePromo} className="space-y-1.5">
                    <label
                      htmlFor="promo-code"
                      className="flex items-center gap-2 text-[12px] text-muted"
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
                        className="flex-1 h-9 px-3 rounded-[8px] bg-cream border hairline text-[13px] text-espresso placeholder:text-muted/60 focus:border-terracotta focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="h-9 px-3.5 rounded-[8px] border hairline text-[12px] font-medium text-espresso hover:bg-cream-elevated transition-colors duration-150 cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoApplied && (
                      <p className="text-[12px] text-sage">
                        15% discount applied with FIRSTCUP
                      </p>
                    )}
                    {promoError && (
                      <p role="alert" className="text-[12px] text-cherry">
                        {promoError}
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>

            {items.length > 0 && !orderPlaced && (
              <div className="border-t hairline bg-cream-elevated px-6 py-5 space-y-3">
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-secondary">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-sage">
                      <span>FIRSTCUP (15%)</span>
                      <span className="font-mono tabular-nums">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-secondary">
                    <span>Tip ({tipPct}%)</span>
                    <span className="font-mono tabular-nums">${tipAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[15px] font-medium pt-2 border-t hairline text-espresso">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full h-11 rounded-[8px] bg-terracotta hover:bg-terracotta-hover text-on-accent text-[14px] font-medium transition-colors duration-150 active:scale-[0.98] cursor-pointer tabular-nums"
                >
                  Place pickup order · ${total.toFixed(2)}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
