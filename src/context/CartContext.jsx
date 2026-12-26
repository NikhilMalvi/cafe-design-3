import { createContext, useContext, useState, useCallback, useMemo, useRef } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [beanFlights, setBeanFlights] = useState([]);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const bagButtonRef = useRef(null);

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToast({ id, message });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2600);
  }, []);

  const triggerBeanFlight = useCallback((sourceEl) => {
    const targetEl = bagButtonRef.current;
    if (!targetEl) {
      setBagPulseKey((k) => k + 1);
      return;
    }
    const targetRect = targetEl.getBoundingClientRect();
    const startRect = sourceEl?.getBoundingClientRect?.() || {
      left: window.innerWidth / 2,
      top: window.innerHeight / 2,
      width: 0,
      height: 0,
    };

    const id = Date.now() + Math.random();
    setBeanFlights((prev) => [
      ...prev,
      {
        id,
        sx: startRect.left + startRect.width / 2,
        sy: startRect.top + startRect.height / 2,
        ex: targetRect.left + targetRect.width / 2,
        ey: targetRect.top + targetRect.height / 2,
      },
    ]);

    setTimeout(() => {
      setBagPulseKey((k) => k + 1);
    }, 520);

    setTimeout(() => {
      setBeanFlights((prev) => prev.filter((f) => f.id !== id));
    }, 760);
  }, []);

  const addItem = useCallback(
    (product, sourceEl = null) => {
      const cartKey = `${product.id}::${product.optionsLabel || 'standard'}`;
      setItems((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: item.quantity + (product.quantity || 1) }
              : item
          );
        }
        return [
          ...prev,
          {
            ...product,
            cartKey,
            quantity: product.quantity || 1,
          },
        ];
      });
      triggerBeanFlight(sourceEl);
      showToast(`Added ${product.name} to your bag`);
    },
    [showToast, triggerBeanFlight]
  );

  const updateQuantity = useCallback((cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((cartKey) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      setIsOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalCount,
      subtotal,
      toast,
      showToast,
      bagButtonRef,
      beanFlights,
      bagPulseKey,
    }),
    [
      items,
      isOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalCount,
      subtotal,
      toast,
      showToast,
      beanFlights,
      bagPulseKey,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
