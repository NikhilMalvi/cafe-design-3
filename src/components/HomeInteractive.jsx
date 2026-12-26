import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Coffee,
  Bread,
  Laptop,
  CalendarBlank,
  ArrowCounterClockwise,
} from '@phosphor-icons/react';
import {
  IMAGES,
  MENU_ITEMS,
  TODAYS_SPECIALS,
  QUIZ_MATCHES,
  JOURNEY_STAGES,
  TESTIMONIALS,
} from '../data/cafeData';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL, RevealLines, RevealBlock } from './MotionPrimitives';

/* -------------------------------------------------------------------------- */
/* Why visit Ochre — single neutral icon color, 18px regular stroke, 4-up row */
/* -------------------------------------------------------------------------- */
const WHY_CARDS = [
  {
    icon: Coffee,
    title: 'Small-batch coffee',
    body: 'Single-origin lots profiled in 12 kg copper drum batches and dialed every morning before doors open.',
  },
  {
    icon: Bread,
    title: 'Morning bakery',
    body: 'Naturally leavened cardamom buns, pistachio croissants, and buckwheat loaves baked on stone decks at dawn.',
  },
  {
    icon: Laptop,
    title: 'Calm seating',
    body: 'Walnut booths with weekday guest Wi-Fi and plaster walls that keep the room quiet enough for reading.',
  },
  {
    icon: CalendarBlank,
    title: 'Table holds',
    body: 'Walk in at the travertine espresso bar anytime, or request a courtyard table for two to six guests.',
  },
];

export function WhyVisitSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-24 border-b hairline">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3 max-w-xl">
          <p className="text-[12px] text-muted">The cafe</p>
          <RevealLines
            as="h2"
            lines={['Built for unhurried mornings']}
            className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-espresso"
          />
        </div>
        <p className="text-[14px] text-secondary max-w-sm leading-relaxed">
          Two neighborhood spaces in Portland focused on careful roasting, warm pastry, and daylight seating.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {WHY_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <RevealBlock key={card.title} delay={idx * 0.04}>
              <div className="pt-5 border-t hairline space-y-3">
                <Icon size={18} weight="regular" className="text-muted" aria-hidden="true" />
                <h3 className="text-[16px] font-medium text-espresso">{card.title}</h3>
                <p className="text-[14px] text-secondary leading-relaxed">{card.body}</p>
              </div>
            </RevealBlock>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Today's pairings — clean cards, plain time-aware status text               */
/* -------------------------------------------------------------------------- */
export function TodaysSpecialsSection() {
  const { addItem } = useCart();
  const hour = new Date().getHours();
  const isOpenHours = hour >= 7 && hour < 18;
  const currentPeriod = hour < 12 ? 'morning' : hour < 17 ? 'lunch' : 'evening';

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-24 border-b hairline">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3 max-w-xl">
          <p className="text-[12px] text-muted">Daily pairings</p>
          <RevealLines
            as="h2"
            lines={['Morning, midday, and afternoon']}
            className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-espresso"
          />
        </div>
        <p className="text-[14px] text-secondary max-w-sm leading-relaxed">
          Three standing drink-and-pastry sets timed to the kitchen bake schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {TODAYS_SPECIALS.map((sp) => {
          const isNow = sp.period === currentPeriod;
          return (
            <article
              key={sp.id}
              className="rounded-[14px] bg-card border hairline p-3 flex flex-col justify-between gap-5 shadow-[var(--shadow-soft)]"
            >
              <div className="space-y-4">
                <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-cream-elevated">
                  <img
                    src={sp.image}
                    alt={sp.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="px-2 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="font-mono text-muted tabular-nums">{sp.hours}</span>
                    {isNow && (
                      <span className="font-medium text-accent-ink">
                        {isOpenHours ? 'Available now' : 'Next morning'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[17px] font-medium text-espresso">{sp.title}</h3>
                    <span className="font-mono text-[14px] text-espresso tabular-nums shrink-0">
                      ${sp.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="text-[14px] text-secondary leading-relaxed">
                    {sp.description}
                  </p>
                </div>
              </div>

              <div className="px-2 pb-2">
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: sp.id,
                      name: sp.title,
                      image: sp.image,
                      price: sp.price,
                      optionsLabel: `${sp.label} pairing`,
                    })
                  }
                  className="w-full h-10 rounded-[8px] border hairline-strong bg-cream hover:bg-espresso hover:text-cream text-espresso text-[13px] font-medium transition-colors duration-150 cursor-pointer tabular-nums"
                >
                  Add pairing · ${sp.price.toFixed(2)}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Find your coffee — clean step selector with calm fade transition           */
/* -------------------------------------------------------------------------- */
const QUIZ_STEPS = [
  {
    key: 'temp',
    prompt: 'Hot or over ice?',
    options: [
      { value: 'hot', label: 'Hot', sub: 'Served in warmed stoneware' },
      { value: 'cold', label: 'Over ice', sub: 'Chilled over clear cubes' },
    ],
  },
  {
    key: 'milk',
    prompt: 'With milk or black?',
    options: [
      { value: 'milk', label: 'With milk', sub: 'Whole, barista oat, or almond' },
      { value: 'black', label: 'Black', sub: 'Straight single-origin extraction' },
    ],
  },
  {
    key: 'sweet',
    prompt: 'Sweetened or dry?',
    options: [
      { value: 'sweet', label: 'Sweetened', sub: 'Honey, cardamom, or maple' },
      { value: 'dry', label: 'Dry', sub: 'No syrup added' },
    ],
  },
];

export function CoffeeQuizSection() {
  const { addItem } = useCart();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const prefersReduced = useReducedMotion();

  const isComplete = step >= QUIZ_STEPS.length;
  const comboKey = isComplete ? `${answers.temp}-${answers.milk}-${answers.sweet}` : null;
  const matchMeta = comboKey ? QUIZ_MATCHES[comboKey] || QUIZ_MATCHES['hot-milk-sweet'] : null;
  const matchItem = matchMeta
    ? MENU_ITEMS.find((m) => m.id === matchMeta.itemId) || MENU_ITEMS[0]
    : null;

  const choose = (val) => {
    const q = QUIZ_STEPS[step];
    setAnswers((prev) => ({ ...prev, [q.key]: val }));
    setStep((s) => s + 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-24 border-b hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-[12px] text-muted">Drink finder</p>
          <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-espresso">
            Find your cup in three questions
          </h2>
          <p className="text-[14px] text-secondary leading-relaxed max-w-sm">
            Narrow our current bar menu down to one drink based on temperature, texture, and sweetness.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[16px] bg-card border hairline p-6 sm:p-8 shadow-[var(--shadow-soft)] space-y-6">
            {/* Step progress hairline */}
            <div className="flex items-center justify-between gap-4">
              <div className="h-[2px] flex-1 bg-cream-elevated overflow-hidden">
                <div
                  className="h-full bg-terracotta transition-[width] duration-300"
                  style={{ width: `${(Math.min(step, QUIZ_STEPS.length) / QUIZ_STEPS.length) * 100}%` }}
                />
              </div>
              <span className="font-mono text-[12px] text-muted tabular-nums shrink-0">
                {Math.min(step + 1, QUIZ_STEPS.length)} / {QUIZ_STEPS.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {!isComplete ? (
                <motion.div
                  key={`step-${step}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                  className="space-y-5"
                >
                  <h3 className="font-display text-[26px] leading-snug text-espresso">
                    {QUIZ_STEPS[step].prompt}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {QUIZ_STEPS[step].options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => choose(opt.value)}
                        className="text-left p-5 rounded-[10px] bg-cream hover:bg-cream-elevated border hairline hover:hairline-strong transition-colors duration-150 cursor-pointer space-y-1"
                      >
                        <span className="text-[15px] font-medium block text-espresso">
                          {opt.label}
                        </span>
                        <span className="text-[13px] text-muted block">{opt.sub}</span>
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      className="text-[13px] text-muted hover:text-espresso transition-colors cursor-pointer"
                    >
                      Previous question
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
                >
                  <img
                    src={matchItem.image}
                    alt={matchItem.name}
                    className="sm:col-span-5 aspect-[4/3] w-full object-cover rounded-[10px] bg-cream-elevated"
                  />
                  <div className="sm:col-span-7 space-y-4">
                    <div className="space-y-1">
                      <p className="text-[12px] text-accent-ink font-medium">
                        {matchMeta.tagline}
                      </p>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-[26px] leading-tight text-espresso">
                          {matchItem.name}
                        </h3>
                        <span className="font-mono text-[15px] text-espresso tabular-nums shrink-0">
                          ${matchItem.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <p className="text-[14px] text-secondary leading-relaxed">
                      {matchMeta.reason}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            id: matchItem.id,
                            name: matchItem.name,
                            image: matchItem.image,
                            price: matchItem.price,
                            optionsLabel: `${answers.temp === 'cold' ? 'Over ice' : 'Hot'}, Drink finder`,
                          })
                        }
                        className="h-10 px-5 rounded-[8px] bg-terracotta hover:bg-terracotta-hover text-on-accent text-[14px] font-medium transition-colors duration-150 cursor-pointer"
                      >
                        Add to bag
                      </button>
                      <button
                        type="button"
                        onClick={restart}
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-[8px] border hairline text-[14px] font-medium text-espresso hover:bg-cream-elevated transition-colors duration-150 cursor-pointer"
                      >
                        <ArrowCounterClockwise size={15} aria-hidden="true" />
                        <span>Start again</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Story preview — crisp architectural arch frame (no scroll clip jitter)     */
/* -------------------------------------------------------------------------- */
export function ArchStoryPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-24 border-b hairline">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <div className="aspect-[4/5] max-h-[520px] w-full overflow-hidden rounded-t-[200px] rounded-b-[14px] bg-cream-elevated border hairline">
            <img
              src={IMAGES.cafeInterior}
              alt="Sunlit walnut booths and limewash walls inside Ochre Coffee Roasters"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <RevealBlock className="lg:col-span-6 lg:pl-6 space-y-5">
          <p className="text-[12px] text-muted">Our story, since 2018</p>
          <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.02em] text-espresso">
            A calm room built for good conversation
          </h2>
          <p className="text-[15px] text-secondary leading-relaxed max-w-lg">
            What started as 2 kg weekend roasts in a brick carriage house grew into two spaces in Portland, buying directly from fourteen family cooperatives from Ethiopia to Colombia.
          </p>
          <p className="text-[15px] text-secondary leading-relaxed max-w-lg">
            Every cup is served in warmed stoneware alongside naturally leavened cardamom buns pulled from our deck oven at six every morning.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/story"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-[8px] bg-espresso text-cream hover:bg-terracotta hover:text-on-accent text-[14px] font-medium transition-colors duration-150"
            >
              <span>Read our story</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center h-11 px-5 rounded-[8px] border hairline-strong text-espresso hover:bg-cream-elevated text-[14px] font-medium transition-colors duration-150"
            >
              View gallery
            </Link>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Bean to cup — calm 4-stage hairline grid (no scroll-jacking or hue morph)  */
/* -------------------------------------------------------------------------- */
export function HorizontalBeanToCup() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-24 border-b hairline">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3 max-w-xl">
          <p className="text-[12px] text-muted">Process</p>
          <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-espresso">
            From farm to cup in four stages
          </h2>
        </div>
        <Link
          to="/roastery"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-accent-ink hover:text-espresso transition-colors duration-150 self-start md:self-auto"
        >
          <span>Inspect roast curves</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {JOURNEY_STAGES.map((stage, idx) => (
          <RevealBlock key={stage.step} delay={idx * 0.05}>
            <article className="h-full rounded-[14px] bg-card border hairline p-3 flex flex-col gap-4">
              <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-cream-elevated">
                <img
                  src={stage.image}
                  alt={stage.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2 pb-2 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12px] font-mono text-muted tabular-nums">
                    <span>Step {idx + 1}</span>
                    <span>{stage.temp}</span>
                  </div>
                  <h3 className="text-[16px] font-medium text-espresso leading-snug">
                    {stage.label}
                  </h3>
                  <p className="text-[13px] text-secondary leading-relaxed">
                    {stage.description}
                  </p>
                </div>
                <p className="text-[12px] font-mono text-muted pt-3 border-t hairline">
                  {stage.meta}
                </p>
              </div>
            </article>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Guest notes — balanced 3-column grid (no unverified star icons or drag)    */
/* -------------------------------------------------------------------------- */
export function SwipeTestimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-24">
      <div className="space-y-3 mb-12 max-w-xl">
        <p className="text-[12px] text-muted">Guest notes</p>
        <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-espresso">
          Heard around the courtyard
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item) => (
          <blockquote
            key={item.author}
            className="rounded-[14px] bg-card border hairline p-6 flex flex-col justify-between gap-6"
          >
            <p className="text-[15px] text-espresso leading-relaxed">
              “{item.quote}”
            </p>
            <footer className="pt-4 border-t hairline space-y-0.5">
              <p className="text-[14px] font-medium text-espresso">{item.author}</p>
              <p className="text-[12px] text-muted">
                {item.role} · {item.favorite}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
