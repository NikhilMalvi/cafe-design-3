import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlass, X, ShoppingBag } from '@phosphor-icons/react';
import { DIETARY_FILTERS, MENU_ITEMS } from '../data/cafeData';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL } from '../utils/motion';
import { RevealLines, AddButton } from '../components/MotionPrimitives';
import ProductModal from '../components/ProductModal';

const SMART_FILTERS = [
  'All',
  'Bestsellers',
  'Hot',
  'Cold',
  'Food',
  'Veg',
  'Espresso Bar',
  'Slow Pour',
  'Tea & Matcha',
];

export default function MenuPage() {
  const { addItem, totalCount, subtotal, setIsOpen } = useCart();
  const [activeFilter, setActiveFilter] = useState('All');
  const [dietary, setDietary] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const toggleDietary = (tag) => {
    setDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      let catMatch = true;
      if (activeFilter === 'Bestsellers') catMatch = Boolean(item.featured);
      else if (activeFilter === 'Hot')
        catMatch =
          item.category === 'Espresso Bar' ||
          item.category === 'Slow Pour' ||
          item.category === 'Tea & Matcha';
      else if (activeFilter === 'Cold') catMatch = item.category === 'Cold Craft';
      else if (activeFilter === 'Food') catMatch = item.category === 'Bakery';
      else if (activeFilter === 'Veg')
        catMatch = item.tags.includes('Vegan') || item.category === 'Bakery';
      else if (activeFilter !== 'All') catMatch = item.category === activeFilter;

      const dietMatch = dietary.every((tag) => item.tags.includes(tag));
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.notes.some((n) => n.toLowerCase().includes(q)) ||
        item.origin.toLowerCase().includes(q);
      return catMatch && dietMatch && queryMatch;
    });
  }, [activeFilter, dietary, search]);

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              Seasonal Cafe Menu
            </p>
            <RevealLines
              as="h1"
              immediate
              lines={['Poured fresh,', 'baked before dawn.']}
              className="font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight"
            />
            <p className="text-base text-muted leading-relaxed">
              Press Add on any drink or pastry to launch a coffee bean straight into your bag. Customize size, temperature, or milk anytime.
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="menu-search" className="sr-only">
              Search menu
            </label>
            <div className="relative">
              <MagnifyingGlass
                size={16}
                weight="regular"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="w-full pl-11 pr-10 py-3 rounded-full bg-card border hairline text-sm text-espresso placeholder:text-muted/70 focus:border-terracotta focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-[6px] hover:bg-cream-elevated flex items-center justify-center text-muted cursor-pointer"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-16 z-30 nav-scrolled border-y hairline">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-3 space-y-2.5">
          <div className="relative">
            <div className="flex items-center gap-1 overflow-x-auto pr-8 no-scrollbar isolate">
              {SMART_FILTERS.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFilter(cat)}
                    className={`relative h-9 px-4 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer shrink-0 ${
                      isActive ? 'text-cream' : 'text-muted hover:text-espresso'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-cat-pill"
                        className="absolute inset-0 rounded-full bg-espresso z-0"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-cream to-transparent sm:hidden"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[12px] text-muted mr-1">Dietary:</span>
            {DIETARY_FILTERS.map((tag) => {
              const active = dietary.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleDietary(tag)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded-full text-xs font-medium border whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-sage text-ink-light border-sage'
                      : 'bg-card text-espresso hairline hover:border-sage/60'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {(dietary.length > 0 || activeFilter !== 'All' || search) && (
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setDietary([]);
                  setSearch('');
                }}
                className="text-[12px] font-medium text-accent-ink hover:underline underline-offset-4 ml-2 cursor-pointer"
              >
                Reset
              </button>
            )}
            <span className="ml-auto font-mono text-[12px] text-muted tabular-nums">
              {filteredItems.length} items
            </span>
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-10">
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="py-20 text-center space-y-4 rounded-[14px] bg-card border hairline"
            >
              <h2 className="font-display text-[26px]">No matching items</h2>
              <p className="text-[14px] text-muted max-w-md mx-auto">
                Clear a filter or try searching for cardamom, matcha, or peach.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('All');
                  setDietary([]);
                  setSearch('');
                }}
                className="h-10 px-5 rounded-[8px] bg-espresso text-cream text-[13px] font-medium hover:bg-terracotta hover:text-on-accent transition-colors duration-150 cursor-pointer"
              >
                Show all items
              </button>
            </motion.div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="group rounded-[1.5rem] bg-card border hairline overflow-hidden flex flex-col justify-between shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lifted)] transition-shadow duration-300"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="relative block w-full aspect-[4/3] overflow-hidden bg-parchment/40 cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-card/95 font-mono text-[10px] uppercase tracking-wider text-espresso">
                        {item.category}
                      </span>
                      {item.featured && (
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-honey text-[#2b1b12] font-mono text-[10px] font-bold uppercase tracking-wider">
                          Bestseller
                        </span>
                      )}
                      {item.caffeineMg > 0 && (
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#2b1b12]/88 font-mono text-[10px] text-honey tabular-nums">
                          {item.caffeineMg}mg
                        </span>
                      )}
                    </button>

                    <div className="p-5 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="font-display text-2xl font-bold leading-snug text-espresso">
                          {item.name}
                        </h2>
                        <span className="font-display text-lg font-bold text-terracotta tabular-nums shrink-0 mt-0.5">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="font-mono text-[11px] text-muted">{item.origin}</p>

                      <p className="text-sm text-muted leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t hairline space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {item.notes.map((n) => (
                        <span
                          key={n}
                          className="px-2.5 py-0.5 rounded-full bg-cream-elevated text-[11px] text-muted border hairline"
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="h-10 rounded-full border hairline text-xs font-semibold text-espresso hover:bg-cream-elevated transition-colors duration-150 cursor-pointer"
                      >
                        Customize
                      </button>
                      <AddButton
                        ariaLabel={`Add ${item.name} to bag`}
                        onAdd={(e) =>
                          addItem(
                            {
                              id: item.id,
                              name: item.name,
                              image: item.image,
                              price: item.price,
                              optionsLabel:
                                item.category === 'Bakery'
                                  ? 'Warmed in Deck Oven'
                                  : item.category === 'Cold Craft'
                                    ? '12 oz · Over Ice'
                                    : '12 oz · Standard',
                            },
                            e.currentTarget
                          )
                        }
                      />
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Mobile sticky active bag bar when items are in bag */}
      <AnimatePresence>
        {totalCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="fixed bottom-4 inset-x-4 z-40 sm:hidden"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="w-full h-12 px-4 rounded-[10px] surface-espresso border hairline-dark shadow-[var(--shadow-lifted)] flex items-center justify-between text-[14px] font-medium text-ink-light cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag size={16} aria-hidden="true" />
                <span>View bag ({totalCount})</span>
              </span>
              <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
