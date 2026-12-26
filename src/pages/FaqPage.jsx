import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from '@phosphor-icons/react';
import { FAQ_ITEMS } from '../data/cafeData';
import { RevealLines, EASE_EDITORIAL } from '../components/MotionPrimitives';

const FAQ_CATS = ['All', 'Booking', 'Food', 'Parking', 'Payments', 'Roasting'];

export default function FaqPage() {
  const [category, setCategory] = useState('All');
  const [openIdx, setOpenIdx] = useState(0);

  const visibleItems =
    category === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-3xl mx-auto px-6 sm:px-8 space-y-10">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Common Questions
          </p>
          <RevealLines
            as="h1"
            immediate
            lines={['Good to know', 'before you stop by.']}
            className="font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight"
          />
          <p className="text-[15px] text-secondary leading-relaxed">
            Answers on table holds, vegetarian and vegan options, parking, Wi-Fi, and roast dates.
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar isolate">
          {FAQ_CATS.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setOpenIdx(0);
                }}
                className={`relative h-9 px-4 rounded-full text-sm font-medium whitespace-nowrap border transition-colors duration-150 cursor-pointer shrink-0 ${
                  active
                    ? 'text-cream border-espresso'
                    : 'bg-card text-secondary hairline hover:text-espresso'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="faq-cat-pill"
                    className="absolute inset-0 rounded-full bg-espresso z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="border-t hairline divide-y">
          {visibleItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[12px] text-muted block">{item.category}</span>
                      <span className="text-[17px] font-medium text-espresso leading-snug block">
                        {item.question}
                      </span>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                      className="text-muted shrink-0"
                      aria-hidden="true"
                    >
                      <Plus size={18} weight="regular" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-[14px] text-secondary leading-relaxed max-w-2xl">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="rounded-[14px] bg-card border hairline p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-[16px] font-medium text-espresso">Still have a question?</h2>
            <p className="text-[13px] text-muted">
              Ask about allergies, wholesale beans, or private courtyard hire.
            </p>
          </div>
          <Link
            to="/visit"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-[8px] bg-espresso text-cream hover:bg-terracotta hover:text-on-accent text-[13px] font-medium transition-colors duration-150 whitespace-nowrap self-start sm:self-auto"
          >
            <span>Contact or reserve</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
