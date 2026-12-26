import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import { IMAGES, MENU_ITEMS } from '../data/cafeData';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL, RevealLines, RevealBlock } from '../components/MotionPrimitives';
import { HouseIndexBar } from '../components/HeroAnimations';
import {
  WhyVisitSection,
  TodaysSpecialsSection,
  CoffeeQuizSection,
  ArchStoryPreview,
  HorizontalBeanToCup,
  SwipeTestimonials,
} from '../components/HomeInteractive';
import ProductModal from '../components/ProductModal';

export default function HomePage() {
  const { addItem } = useCart();
  const prefersReduced = useReducedMotion();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const bestsellers = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);

  return (
    <div className="bg-cream text-espresso">
      {/* 1. SCENE HERO — Untouched full-bleed coffee bar photo with calm text block */}
      <section className="relative min-h-[92svh] flex items-end overflow-hidden bg-[#161513]">
        <img
          src={IMAGES.heroCafe}
          alt="Sunlit travertine coffee bar with speckled stoneware latte art and pour-over carafe"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Neutral warm scrim keeping headline legible with zero hue wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161513]/82 via-[#161513]/36 to-[#161513]/25"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 pt-32 pb-16 sm:pb-24">
          <div className="max-w-2xl space-y-6">
            <RevealLines
              as="h1"
              immediate
              lines={['Small-batch coffee and', 'morning pastry in Portland']}
              className="font-display text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.04] tracking-[-0.03em] text-ink-light"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.14, ease: EASE_EDITORIAL }}
              className="text-[17px] sm:text-[19px] text-[#ded7cc] max-w-xl leading-[1.5]"
            >
              Direct-trade single origins roasted on a copper drum, stone-milled Uji matcha, and sourdough cardamom buns pulled warm at six each morning.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.22, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-[8px] bg-ink-light text-[#161513] hover:bg-white text-[14px] font-medium transition-colors duration-150"
              >
                <span>Explore menu</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <Link
                to="/visit"
                className="inline-flex items-center h-12 px-6 rounded-[8px] bg-[#161513]/45 border border-white/25 text-ink-light hover:bg-[#161513]/70 text-[14px] font-medium transition-colors duration-150"
              >
                Book a table
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. QUIET SPECIFICATION INDEX BAR */}
      <HouseIndexBar />

      {/* 3. WHY VISIT */}
      <WhyVisitSection />

      {/* 4. BESTSELLERS — Varied-width editorial grid (12-col rhythm) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-24 border-b hairline">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl">
            <p className="text-[12px] text-muted">House menu</p>
            <RevealLines
              as="h2"
              lines={['Popular pours and bakes']}
              className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-espresso"
            />
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-accent-ink hover:text-espresso transition-colors duration-150 self-start md:self-auto"
          >
            <span>See all 14 items</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {bestsellers.map((item, idx) => {
            const spanClass =
              idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            const aspectClass =
              idx === 0 || idx === 3 ? 'aspect-[16/10]' : 'aspect-[4/3] lg:aspect-auto lg:h-[312px]';

            return (
              <RevealBlock key={item.id} delay={idx * 0.04} className={spanClass}>
                <article className="h-full rounded-[14px] bg-card border hairline p-3 flex flex-col justify-between gap-4 shadow-[var(--shadow-soft)]">
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className={`block w-full rounded-[10px] overflow-hidden bg-cream-elevated cursor-pointer ${aspectClass}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="px-2 space-y-2">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[18px] font-medium text-espresso">
                          {item.name}
                        </h3>
                        <span className="font-mono text-[14px] text-espresso tabular-nums shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-[12px] font-mono text-muted">
                        {item.category} · {item.origin}
                      </p>
                      <p className="text-[14px] text-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-2 pb-2 pt-3 border-t hairline flex items-center justify-between gap-3">
                    <span className="text-[12px] text-muted truncate">
                      {item.notes.slice(0, 2).join(', ')}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="h-9 px-3.5 rounded-[8px] border hairline text-[13px] font-medium text-espresso hover:bg-cream-elevated transition-colors duration-150 cursor-pointer"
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
                              item.category === 'Bakery' ? 'Warmed' : '12 oz, Standard',
                          })
                        }
                        className="h-9 px-3.5 rounded-[8px] bg-espresso text-cream hover:bg-terracotta hover:text-on-accent text-[13px] font-medium transition-colors duration-150 cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      {/* 5. DAILY PAIRINGS */}
      <TodaysSpecialsSection />

      {/* 6. DRINK FINDER */}
      <CoffeeQuizSection />

      {/* 7. ARCH STORY PREVIEW */}
      <ArchStoryPreview />

      {/* 8. FOUR STAGES */}
      <HorizontalBeanToCup />

      {/* 9. GUEST NOTES */}
      <SwipeTestimonials />

      {/* 10. CLOSING VISIT BLOCK */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-8">
        <div className="rounded-[16px] overflow-hidden border hairline bg-card grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center gap-5">
            <p className="text-[12px] text-muted">Visit us</p>
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.08] tracking-[-0.02em] text-espresso">
              Reserve a table at Mission Courtyard
            </h2>
            <p className="text-[15px] text-secondary leading-relaxed max-w-md">
              Walk-ins are always welcome at the espresso bar. For groups of two to six, request a morning table or join our Friday afternoon cupping at Harbor Roastery.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-terracotta hover:bg-terracotta-hover text-on-accent text-[14px] font-medium transition-colors duration-150"
              >
                <span>Book a table</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center h-11 px-5 rounded-[8px] border hairline-strong text-espresso hover:bg-cream-elevated text-[14px] font-medium transition-colors duration-150"
              >
                View events
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[280px] relative bg-cream-elevated">
            <img
              src={IMAGES.cafeInterior}
              alt="Mission Courtyard seating inside Ochre Coffee Roasters"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
