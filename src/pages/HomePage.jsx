import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Flame } from '@phosphor-icons/react';
import { IMAGES, MENU_ITEMS } from '../data/cafeData';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL } from '../utils/motion';
import {
  MagneticButton,
  RevealLines,
  RevealBlock,
  TiltCard,
  ImageCurtain,
  AddButton,
} from '../components/MotionPrimitives';
import {
  ScrollCoffeeCup,
  FloatingBeansParallax,
  VelocityMarquee,
} from '../components/HeroAnimations';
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

  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '18%']);
  const heroImgScale = useTransform(heroProgress, [0, 1], [1.02, 1.12]);
  const heroTextY = useTransform(heroProgress, [0, 1], ['0%', '16%']);
  const heroTextOpacity = useTransform(heroProgress, [0, 0.78], [1, 0]);

  const bestsellers = MENU_ITEMS.filter((item) => item.featured).slice(0, 4);

  return (
    <div className="bg-cream text-espresso">
      {/* 1. FULL-BLEED HERO with Scroll-Filling SVG Cup + Floating Beans + Magnetic CTAs */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#2b1b12]"
      >
        <motion.div
          style={prefersReduced ? undefined : { y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={IMAGES.heroCafe}
            alt="Sunlit travertine coffee bar with speckled stoneware latte art and pour-over carafe"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2b1b12]/90 via-[#2b1b12]/42 to-[#2b1b12]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2b1b12]/72 via-[#2b1b12]/22 to-transparent"
        />

        <FloatingBeansParallax scrollProgress={heroProgress} />

        <motion.div
          style={prefersReduced ? undefined : { y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-32 pb-16 sm:pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/14 backdrop-blur-md border border-white/25 text-honey"
              >
                <Flame size={14} weight="fill" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                  Small-Batch Copper Roasted · Lot 01 Ethiopia
                </span>
              </motion.div>

              <RevealLines
                as="h1"
                immediate
                delay={0.08}
                lines={[
                  'Slow-roasted mornings,',
                  <span key="l2" className="text-honey font-semibold">
                    poured with quiet care.
                  </span>,
                ]}
                className="font-display font-bold text-[clamp(2.85rem,6.6vw,5.75rem)] leading-[0.98] tracking-[-0.03em] text-ink-light"
              />

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28, ease: EASE_EDITORIAL }}
                className="text-base sm:text-lg text-[#f7ead8] max-w-xl leading-relaxed"
              >
                Direct-trade single-origin coffees, stone-milled Uji matcha, and 27-layer cardamom buns baked before sunrise in Portland.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.38, ease: EASE_EDITORIAL }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <MagneticButton as="div">
                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-honey text-[#2b1b12] hover:bg-ink-light text-sm font-bold transition-colors shadow-lg"
                  >
                    <span>Explore Menu</span>
                    <ArrowRight size={16} weight="bold" aria-hidden="true" />
                  </Link>
                </MagneticButton>

                <MagneticButton as="div">
                  <Link
                    to="/visit"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2b1b12]/55 backdrop-blur-md border border-white/35 text-ink-light hover:bg-white/15 text-sm font-semibold transition-colors"
                  >
                    <span>Book a Table</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </MagneticButton>
              </motion.div>
            </div>

            {/* Scroll-filling SVG coffee cup */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.42, ease: EASE_EDITORIAL }}
              className="hidden lg:flex lg:col-span-4 flex-col items-end gap-2"
            >
              <ScrollCoffeeCup scrollProgress={heroProgress} />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#fbe0a6]/85 pr-6">
                Scroll to fill cup
              </span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. DEEP CHERRY SCROLL-VELOCITY MARQUEE */}
      <VelocityMarquee
        items={['Coffee', 'Breakfast', 'Cardamom Buns', 'Ceremonial Matcha', 'Table Booking', 'Fresh Roasts']}
      />

      {/* 3. WHY VISIT OCHRE — Self-drawing SVG line icons */}
      <WhyVisitSection />

      {/* 4. BESTSELLERS — 3D Tilt Bento on Desktop, Swipe Carousel on Mobile */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              Signature Bar · Bestsellers
            </p>
            <RevealLines
              as="h2"
              lines={['Crafted cups &', 'morning rituals.']}
              className="font-display text-4xl sm:text-5xl font-bold leading-[1.03] tracking-tight text-espresso"
            />
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-terracotta transition-colors border-b border-espresso/30 hover:border-terracotta pb-1 self-start md:self-auto"
          >
            <span>View full menu (14 items)</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-4 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0">
          {bestsellers.map((item, idx) => {
            const spanClass =
              idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            const heightClass =
              idx === 0 || idx === 3
                ? 'aspect-[16/10]'
                : 'aspect-[4/3] lg:aspect-auto lg:h-[340px]';

            return (
              <RevealBlock
                key={item.id}
                delay={idx * 0.08}
                className={`w-[82vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-start ${spanClass}`}
              >
                <TiltCard
                  maxTilt={3.5}
                  className="group h-full rounded-[1.75rem] bg-card border hairline overflow-hidden flex flex-col shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lifted)] transition-shadow duration-500"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(item)}
                    className={`relative block w-full overflow-hidden text-left cursor-pointer ${heightClass}`}
                  >
                    <ImageCurtain
                      src={item.image}
                      alt={item.name}
                      delay={idx * 0.06}
                      hoverZoom
                      className="w-full h-full rounded-none"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-card/95 text-[11px] font-mono uppercase tracking-wider text-espresso">
                      {item.category}
                    </span>
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-bold leading-tight text-espresso">
                          {item.name}
                        </h3>
                        <p className="text-xs font-mono text-muted mt-1">{item.origin}</p>
                      </div>
                      <span className="font-display text-xl font-bold text-terracotta tabular-nums shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    <p className="text-sm text-muted leading-relaxed">{item.description}</p>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t hairline">
                      <span className="text-xs text-muted truncate">
                        {item.notes.slice(0, 2).join(' · ')}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="h-10 px-4 rounded-full border hairline text-xs font-semibold text-espresso hover:bg-cream-elevated transition-colors cursor-pointer"
                        >
                          Customize
                        </button>
                        <AddButton
                          ariaLabel={`Quick add ${item.name}`}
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
                                    : '12 oz · Standard',
                              },
                              e.currentTarget
                            )
                          }
                        />
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      {/* 5. TODAY'S SPECIALS — Stacked deck fan-out + Honey ribbon */}
      <TodaysSpecialsSection />

      {/* 6. "FIND YOUR COFFEE" — 3D flipping cards + Layered SVG Glass + Confetti */}
      <CoffeeQuizSection />

      {/* 7. ARCH STORY PREVIEW */}
      <ArchStoryPreview />

      {/* 8. GSAP PINNED HORIZONTAL JOURNEY (Honey -> Burnt Orange -> Espresso) */}
      <HorizontalBeanToCup />

      {/* 9. SWIPEABLE GUEST REVIEWS */}
      <SwipeTestimonials />

      {/* 10. FINAL VISIT CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="relative rounded-[2.25rem] overflow-hidden bg-[#2b1b12] text-ink-light shadow-2xl">
          <img
            src={IMAGES.cafeInterior}
            alt="Warm sunlit interior of Ochre Coffee Roasters"
            loading="lazy"
            className="w-full h-[420px] sm:h-[490px] object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#2b1b12] via-[#2b1b12]/55 to-[#2b1b12]/25"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-14 max-w-2xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-honey">
              Mission Courtyard · Harbor Roastery
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight">
              Save a sunlit corner for tomorrow morning.
            </h2>
            <p className="text-sm sm:text-base text-[#f7ead8]/90 leading-relaxed">
              Book a table in the olive courtyard, browse our photo gallery, or explore Friday cuppings and workshops.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton as="div">
                <Link
                  to="/visit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-honey text-[#2b1b12] hover:bg-ink-light text-sm font-bold transition-colors"
                >
                  <span>Book a Table</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/35 text-ink-light hover:bg-white/15 text-sm font-semibold transition-colors"
              >
                <span>See Upcoming Events</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
