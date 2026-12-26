import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { DIETARY_FILTERS, MENU_ITEMS } from '../data/cafeData';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL, RevealLines } from '../components/MotionPrimitives';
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
  const { addItem } = useCart();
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
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="text-[12px] text-muted">Menu</p>
            <RevealLines
              as="h1"
              immediate
              lines={['Drinks and morning pastry']}
              className="font-display text-[36px] sm:text-[48px] leading-[1.08] tracking-[-0.02em]"
            />
            <p className="text-[15px] text-secondary leading-relaxed">
              Seasonal single-origin espresso, hand-poured filters, Kyoto matcha, and sourdough viennoiserie baked daily.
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
                className="w-full h-10 pl-10 pr-9 rounded-[8px] bg-card border hairline text-[14px] text-espresso placeholder:text-muted focus:border-terracotta focus:outline-none"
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
                    className={`relative h-8 px-3 rounded-[8px] text-[13px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer shrink-0 ${
                      isActive ? 'text-cream' : 'text-secondary hover:text-espresso'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-cat-pill"
                        className="absolute inset-0 rounded-[8px] bg-espresso z-0"
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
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
                  className={`h-7 px-2.5 rounded-[6px] text-[12px] font-medium border whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-espresso text-cream border-espresso'
                      : 'bg-card text-secondary hairline hover:text-espresso'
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="rounded-[14px] bg-card border hairline p-3 flex flex-col justify-between gap-4 shadow-[var(--shadow-soft)]"
                >
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="block w-full aspect-[4/3] rounded-[10px] overflow-hidden bg-cream-elevated cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="px-2 space-y-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="text-[17px] font-medium text-espresso leading-snug">
                          {item.name}
                        </h2>
                        <span className="font-mono text-[14px] text-espresso tabular-nums shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[12px] font-mono text-muted">
                        <span className="truncate">{item.origin}</span>
                        {item.caffeineMg > 0 && (
                          <span className="shrink-0 tabular-nums">{item.caffeineMg} mg</span>
                        )}
                      </div>

                      <p className="text-[14px] text-secondary leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-2 pb-2 pt-3 border-t hairline space-y-3">
                    <p className="text-[12px] text-muted truncate">
                      {item.notes.join(', ')}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="h-9 rounded-[8px] border hairline text-[13px] font-medium text-espresso hover:bg-cream-elevated transition-colors duration-150 cursor-pointer"
                      >
                        Customize
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            id: item.id,
                            name: item.name,
                            image: item.image,
                            price: item.price,
                            optionsLabel:
                              item.category === 'Bakery'
                                ? 'Warmed'
                                : item.category === 'Cold Craft'
                                  ? '12 oz, Over ice'
                                  : '12 oz, Standard',
                          })
                        }
                        className="h-9 rounded-[8px] bg-espresso text-cream hover:bg-terracotta hover:text-on-accent text-[13px] font-medium transition-colors duration-150 cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
