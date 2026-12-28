import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowCounterClockwise,
  Sparkle,
  Pause,
  Play,
  CaretLeft,
  CaretRight,
  Star,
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
import { EASE_EDITORIAL } from '../utils/motion';
import { RevealLines, RevealBlock, ImageCurtain, AddButton } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* 1. WHY VISIT OCHRE — 4 cards with self-drawing SVG line icons              */
/* -------------------------------------------------------------------------- */
const WHY_CARDS = [
  {
    title: 'Small-Batch Coffee',
    body: 'Single-origin lots profiled in 12 kg copper drum batches and dialed fresh every morning before doors open.',
    accent: 'text-terracotta bg-terracotta/12',
    paths: [
      'M8 14h16l-2 12a4 4 0 0 1-4 3.5h-4A4 4 0 0 1 10 26L8 14z',
      'M24 16h2.5a3 3 0 0 1 0 6H23',
      'M12 10c0-2 1.5-2.5 1.5-4.5',
      'M17 10c0-2 1.5-2.5 1.5-4.5',
    ],
  },
  {
    title: 'Fresh Morning Food',
    body: '27-layer sourdough cardamom buns, pistachio croissants, and buckwheat loaves pulled warm from our stone deck oven.',
    accent: 'text-[#a66c00] bg-honey/22',
    paths: [
      'M6 22c0-6 4.5-10 10-10s10 4 10 10',
      'M4 22h24',
      'M12 12l2 4',
      'M20 12l-2 4',
    ],
  },
  {
    title: 'Stay & Work Calmly',
    body: 'Sunlit walnut booths, quiet weekday Wi-Fi nooks, and generous acoustic plaster walls — zero blender roar.',
    accent: 'text-sage bg-sage/14',
    paths: ['M6 8h20v12H6z', 'M3 24h26', 'M13 20v4', 'M19 20v4'],
  },
  {
    title: 'Easy Table Booking',
    body: 'Walk in at the travertine bar anytime, or hold a sunlit courtyard table for 2–6 guests in under thirty seconds.',
    accent: 'text-cherry bg-cherry/12',
    paths: ['M6 9h20v17H6z', 'M6 14h20', 'M11 6v5', 'M21 6v5', 'M12 20l3 3 5-5'],
  },
];

function DrawingIcon({ paths, accent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();

  return (
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${accent}`}>
      <svg ref={ref} viewBox="0 0 32 32" fill="none" className="w-9 h-9" aria-hidden="true">
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={inView || prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.85, delay: i * 0.12, ease: EASE_EDITORIAL }}
          />
        ))}
      </svg>
    </div>
  );
}

export function WhyVisitSection() {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-2.5 max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Why Visit Ochre
          </p>
          <RevealLines
            as="h2"
            lines={['Built for unhurried', 'morning rituals.']}
            className="font-display text-4xl sm:text-5xl font-bold leading-[1.03] tracking-tight"
          />
        </div>
        <p className="text-sm sm:text-base text-muted max-w-sm leading-relaxed">
          From single-origin roasting to weekend bakery lamination, every detail invites you to linger a little longer.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {WHY_CARDS.map((card, idx) => (
          <RevealBlock key={card.title} delay={idx * 0.08}>
            <div className="group h-full rounded-[1.75rem] bg-card border hairline p-6 sm:p-7 space-y-5 shadow-[var(--shadow-soft)] transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lifted)]">
              <DrawingIcon paths={card.paths} accent={card.accent} />
              <div className="space-y-2">
                <h3 className="font-display text-xl font-semibold leading-snug text-espresso">
                  {card.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{card.body}</p>
              </div>
            </div>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. TODAY'S SPECIALS — Stacked deck fans out on scroll + Honey live ribbon  */
/* -------------------------------------------------------------------------- */
export function TodaysSpecialsSection() {
  const { addItem } = useCart();
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const hour = new Date().getHours();
  const isOpenHours = hour >= 7 && hour < 18;
  const currentPeriod = hour < 12 ? 'morning' : hour < 17 ? 'lunch' : 'evening';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 88%', 'center 52%'],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], ['36%', '0%']);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], ['-36%', '0%']);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const centerScale = useTransform(scrollYProgress, [0, 1], [1.04, 1]);

  return (
    <section
      ref={containerRef}
      className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28 overflow-x-clip"
    >
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
          Today’s Pairings
        </p>
        <RevealLines
          as="h2"
          lines={['Three combos,', 'timed to the sun.']}
          className="font-display text-4xl sm:text-5xl font-bold leading-[1.03] tracking-tight"
        />
        <p className="text-sm sm:text-base text-muted">
          The honey ribbon marks the pairing made for right now — freshly baked with zero artificial countdowns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
        {TODAYS_SPECIALS.map((sp, idx) => {
          const isNow = sp.period === currentPeriod;
          const style = prefersReduced
            ? undefined
            : idx === 0
              ? { x: leftX, rotate: leftRotate }
              : idx === 2
                ? { x: rightX, rotate: rightRotate }
                : { scale: centerScale };

          return (
            <motion.article
              key={sp.id}
              style={style}
              className={`group relative rounded-[1.75rem] overflow-hidden bg-card border flex flex-col shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lifted)] transition-shadow ${
                isNow ? 'border-honey ring-2 ring-honey/45 z-10' : 'hairline z-0'
              }`}
            >
              {isNow && (
                <div className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-honey text-[#2b1b12] font-mono text-[10px] font-bold uppercase tracking-wider shadow-md">
                  <Sparkle size={12} weight="fill" aria-hidden="true" />
                  <span>{isOpenHours ? 'Served Now' : 'Next Morning'}</span>
                </div>
              )}

              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={sp.image}
                  alt={sp.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2b1b12]/70 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 text-ink-light">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-honey">
                    {sp.hours}
                  </p>
                  <p className="font-display text-xl font-semibold">{sp.label}</p>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold leading-tight text-espresso">
                      {sp.title}
                    </h3>
                    <span className="font-display text-xl text-terracotta font-bold tabular-nums shrink-0">
                      ${sp.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{sp.description}</p>
                  <ul className="space-y-1 pt-1 text-xs font-medium text-espresso/90">
                    {sp.items.map((it) => (
                      <li key={it} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-terracotta" aria-hidden="true" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <AddButton
                  label={`Add Combo · $${sp.price.toFixed(2)}`}
                  onAdd={(e) =>
                    addItem(
                      {
                        id: sp.id,
                        name: sp.title,
                        image: sp.image,
                        price: sp.price,
                        optionsLabel: `${sp.label} Combo`,
                      },
                      e.currentTarget
                    )
                  }
                  className="w-full h-11 text-sm"
                />
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. "FIND YOUR COFFEE" 3D flipping quiz + layered glass + bean confetti     */
/* -------------------------------------------------------------------------- */
const QUIZ_STEPS = [
  {
    key: 'temp',
    prompt: 'How should your cup feel right now?',
    options: [
      { value: 'hot', label: 'Warm & Cozy', sub: 'Steamed stoneware comfort' },
      { value: 'cold', label: 'Crisp & Chilled', sub: 'Over clear ice & sparkling light' },
    ],
  },
  {
    key: 'milk',
    prompt: 'How do you like the texture?',
    options: [
      { value: 'milk', label: 'Silky with Milk', sub: 'Whole, oat, or almond microfoam' },
      { value: 'black', label: 'Pure & Black', sub: 'Bright single-origin clarity' },
    ],
  },
  {
    key: 'sweet',
    prompt: 'And your sweetness mood?',
    options: [
      { value: 'sweet', label: 'A Touch Sweet', sub: 'Honey, cardamom, or maple' },
      { value: 'dry', label: 'Balanced & Dry', sub: 'Clean finish, no syrup' },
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
    <section className="bg-cream-elevated border-y hairline py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center space-y-3 mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cherry">
            Find Your Coffee · 30-Second Quiz
          </p>
          <RevealLines
            as="h2"
            lines={['Unsure what to pour?']}
            className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-espresso"
          />
        </div>

        <div className="h-2 rounded-full bg-parchment overflow-hidden max-w-md mx-auto mb-8">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cherry via-terracotta to-honey"
            animate={{ width: `${(Math.min(step, QUIZ_STEPS.length) / QUIZ_STEPS.length) * 100}%` }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          />
        </div>

        <div className="[perspective:1200px]">
          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.div
                key={`quiz-${step}`}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateY: -75, scale: 0.96 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateY: 75, scale: 0.96 }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className="rounded-[2rem] bg-card border hairline p-7 sm:p-10 shadow-[var(--shadow-lifted)] space-y-7"
              >
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-muted">
                  <span>Question 0{step + 1} of 0{QUIZ_STEPS.length}</span>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      className="text-terracotta hover:underline underline-offset-2 cursor-pointer"
                    >
                      Back
                    </button>
                  )}
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-espresso leading-tight">
                  {QUIZ_STEPS[step].prompt}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {QUIZ_STEPS[step].options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => choose(opt.value)}
                      className="group text-left p-6 rounded-2xl bg-cream-elevated/75 hover:bg-terracotta border hairline hover:border-terracotta transition-colors duration-200 cursor-pointer space-y-1.5 active:scale-[0.98]"
                    >
                      <span className="font-display text-2xl font-bold block text-espresso group-hover:text-ink-light transition-colors">
                        {opt.label}
                      </span>
                      <span className="text-sm text-muted group-hover:text-ink-light/85 block transition-colors">
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-result"
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, rotateY: -65, scale: 0.96 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
                className="relative rounded-[2rem] bg-card border hairline p-7 sm:p-10 shadow-[var(--shadow-lifted)] overflow-hidden"
              >
                {!prefersReduced && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    {Array.from({ length: 12 }).map((_, i) => {
                      const angle = (i / 12) * Math.PI * 2;
                      return (
                        <motion.span
                          key={i}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
                          animate={{
                            x: Math.cos(angle) * (130 + (i % 3) * 45),
                            y: Math.sin(angle) * (85 + (i % 2) * 55),
                            opacity: 0,
                            scale: 0.45,
                            rotate: i * 52,
                          }}
                          transition={{ duration: 1.1, ease: 'easeOut' }}
                          className="absolute top-1/2 left-1/4 w-3 h-4 rounded-full bg-[#2b1b12] border border-honey/75"
                        />
                      );
                    })}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative">
                  <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 120 150" className="w-32 h-40" aria-hidden="true">
                      <defs>
                        <clipPath id="quiz-glass-clip">
                          <path d="M24 18 L96 18 L88 132 C87 138 80 142 60 142 C40 142 33 138 32 132 Z" />
                        </clipPath>
                      </defs>
                      <path
                        d="M24 18 L96 18 L88 132 C87 138 80 142 60 142 C40 142 33 138 32 132 Z"
                        fill="var(--theme-elevated)"
                        stroke="var(--theme-espresso)"
                        strokeWidth="2.5"
                      />
                      <g clipPath="url(#quiz-glass-clip)">
                        <motion.rect
                          x="18"
                          width="84"
                          height="50"
                          fill={matchMeta.layers[0]}
                          initial={{ y: 145 }}
                          animate={{ y: 98 }}
                          transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
                        />
                        <motion.rect
                          x="18"
                          width="84"
                          height="40"
                          fill={matchMeta.layers[1]}
                          initial={{ y: 145 }}
                          animate={{ y: 66 }}
                          transition={{ duration: 0.55, delay: 0.25, ease: EASE_EDITORIAL }}
                        />
                        <motion.rect
                          x="18"
                          width="84"
                          height="34"
                          fill={matchMeta.layers[2]}
                          initial={{ y: 145 }}
                          animate={{ y: 36 }}
                          transition={{ duration: 0.55, delay: 0.4, ease: EASE_EDITORIAL }}
                        />
                      </g>
                    </svg>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta mt-2">
                      {matchMeta.tagline}
                    </span>
                  </div>

                  <div className="md:col-span-8 space-y-4">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-sage">
                      Your Ochre Match
                    </p>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-espresso">
                        {matchItem.name}
                      </h3>
                      <span className="font-display text-2xl font-bold text-terracotta tabular-nums shrink-0">
                        ${matchItem.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {matchMeta.reason}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <AddButton
                        label="Add to Bag"
                        onAdd={(e) =>
                          addItem(
                            {
                              id: matchItem.id,
                              name: matchItem.name,
                              image: matchItem.image,
                              price: matchItem.price,
                              optionsLabel: `${answers.temp === 'cold' ? 'Over Ice' : 'Hot'} · Quiz Pick`,
                            },
                            e.currentTarget
                          )
                        }
                        className="h-11 px-6 text-sm"
                      />
                      <button
                        type="button"
                        onClick={restart}
                        className="inline-flex items-center gap-2 h-11 px-5 rounded-full border hairline text-sm font-semibold text-espresso hover:bg-cream-elevated transition-colors cursor-pointer"
                      >
                        <ArrowCounterClockwise size={15} aria-hidden="true" />
                        <span>Start again</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. ARCH STORY PREVIEW — Expanding arch clip-path on scroll                 */
/* -------------------------------------------------------------------------- */
export function ArchStoryPreview() {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'center 45%'],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(16% 14% 0% 14% round 999px 999px 24px 24px)', 'inset(0% 0% 0% 0% round 220px 220px 28px 28px)']
  );
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section ref={ref} className="max-w-7xl mx-auto px-5 sm:px-8 py-24 sm:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <motion.div
            style={prefersReduced ? undefined : { clipPath, willChange: 'clip-path' }}
            className="aspect-[4/5] max-h-[540px] w-full overflow-hidden rounded-t-full rounded-b-[2rem] shadow-[var(--shadow-lifted)] bg-cream-elevated"
          >
            <motion.img
              src={IMAGES.cafeInterior}
              alt="Sunlit walnut booths and limewash archways inside Ochre Coffee Roasters"
              loading="lazy"
              decoding="async"
              style={prefersReduced ? undefined : { scale: imgScale, willChange: 'transform' }}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <RevealBlock className="lg:col-span-6 lg:pl-8 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Our Story · Since 2018
          </p>
          <RevealLines
            as="h2"
            lines={['A quiet corner built', 'for real conversation.']}
            className="font-display text-4xl sm:text-5xl font-bold leading-[1.04] tracking-tight"
          />
          <p className="text-base text-muted leading-relaxed max-w-lg">
            What started as 2 kg weekend roasts in a brick garage grew into two sunlit spaces in Portland — partnering directly with fourteen family cooperatives from Ethiopia to Colombia.
          </p>
          <p className="text-base text-muted leading-relaxed max-w-lg">
            Every cup is brewed in warmed stoneware, paired beside naturally leavened cardamom buns pulled straight from our stone deck oven at six every morning.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/story"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta hover:bg-espresso text-ink-light hover:text-cream text-sm font-semibold transition-colors"
            >
              <span>Read our full story</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border hairline text-espresso hover:bg-cream-elevated text-sm font-semibold transition-colors"
            >
              <span>Photo gallery</span>
            </Link>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. GSAP PINNED HORIZONTAL "FROM BEAN TO CUP" (Zero React re-renders)       */
/* -------------------------------------------------------------------------- */
export function HorizontalBeanToCup() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const eyebrowRef = useRef(null);
  const pctRef = useRef(null);
  const lineRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !wrapperRef.current || !trackRef.current) return;

    const applyProgress = (p) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      let r, g, b, ink;
      if (p < 0.5) {
        const t = p * 2;
        r = Math.round(242 + (180 - 242) * t);
        g = Math.round(180 + (71 - 180) * t);
        b = Math.round(65 + (31 - 65) * t);
        ink = t > 0.36 ? '#fff4e6' : '#2b1b12';
      } else {
        const t = (p - 0.5) * 2;
        r = Math.round(180 + (43 - 180) * t);
        g = Math.round(71 + (27 - 71) * t);
        b = Math.round(31 + (18 - 31) * t);
        ink = '#fff4e6';
      }
      wrapper.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      wrapper.style.color = ink;

      if (eyebrowRef.current) {
        eyebrowRef.current.style.color = p >= 0.18 ? '#fbe0a6' : '#7a1f2b';
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(p * 100)}%`;
      }
      if (lineRef.current) {
        lineRef.current.style.strokeDashoffset = `${(1 - Math.max(0.15, p)) * 1200}`;
      }
    };

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      applyProgress(0);
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 160);

        gsap.to(track, {
          x: () => -getScrollDist(),
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: () => `+=${Math.max(1800, getScrollDist())}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => applyProgress(self.progress),
          },
        });
      }, wrapperRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={wrapperRef}
      style={{
        backgroundColor: prefersReduced ? '#2b1b12' : '#f2b441',
        color: prefersReduced ? '#fff4e6' : '#2b1b12',
      }}
      className="overflow-hidden"
      aria-label="From bean to cup journey"
    >
      <div className="hidden lg:flex flex-col justify-center min-h-screen py-14 relative">
        <div className="max-w-7xl mx-auto px-8 w-full mb-10 flex items-end justify-between">
          <div className="space-y-2">
            <p
              ref={eyebrowRef}
              style={{ color: prefersReduced ? '#fbe0a6' : '#7a1f2b' }}
              className="font-mono text-xs uppercase tracking-[0.2em]"
            >
              From Bean to Cup · Keep Scrolling
            </p>
            <h2 className="font-display text-5xl font-bold leading-none tracking-tight">
              Four slow stages to the rim.
            </h2>
          </div>
          <span ref={pctRef} className="font-mono text-xs tabular-nums opacity-85">
            0%
          </span>
        </div>

        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 12"
            className="absolute top-12 left-8 right-8 w-[90%] h-3 pointer-events-none opacity-45"
            preserveAspectRatio="none"
          >
            <line
              ref={lineRef}
              x1="0"
              y1="6"
              x2="1200"
              y2="6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="1200"
              strokeDashoffset={prefersReduced ? 0 : 1020}
            />
          </svg>

          <div ref={trackRef} className="flex gap-8 pl-8 pr-32 w-max will-change-transform">
            {JOURNEY_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="w-[460px] shrink-0 rounded-[2rem] bg-black/18 border border-current/20 overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#2b1b12]/82 text-[#f2b441] font-mono text-[11px]">
                    {stage.step} · {stage.temp}
                  </span>
                </div>
                <div className="p-7 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-widest opacity-80">
                    {stage.label}
                  </p>
                  <h3 className="font-display text-3xl font-bold leading-tight">
                    {stage.title}
                  </h3>
                  <p className="text-sm leading-relaxed opacity-85">{stage.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Vertical Stack */}
      <div className="lg:hidden surface-espresso px-5 sm:px-8 py-20 space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-honey">
            From Bean to Cup
          </p>
          <h2 className="font-display text-4xl font-bold leading-tight">
            Four slow stages to the rim.
          </h2>
        </div>
        <div className="space-y-8">
          {JOURNEY_STAGES.map((stage) => (
            <RevealBlock key={stage.step} className="space-y-3">
              <ImageCurtain
                src={stage.image}
                alt={stage.title}
                className="aspect-[4/3] rounded-3xl border hairline-dark"
              />
              <p className="font-mono text-xs uppercase tracking-wider text-honey">
                {stage.step} · {stage.label} · {stage.temp}
              </p>
              <h3 className="font-display text-2xl font-bold">{stage.title}</h3>
              <p className="text-sm text-[#d4c0b0] leading-relaxed">{stage.description}</p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. SWIPEABLE GUEST REVIEWS — Center card enlarged + Pause/Play             */
/* -------------------------------------------------------------------------- */
export function SwipeTestimonials() {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(1);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (prefersReduced || !autoplay || hovered) return;
    const t = setInterval(() => {
      if (!document.hidden) setActiveIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(t);
  }, [prefersReduced, autoplay, hovered]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -55) setActiveIdx((i) => (i + 1) % TESTIMONIALS.length);
    else if (info.offset.x > 55)
      setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      className="bg-cream-elevated border-y hairline py-20 sm:py-28 overflow-x-clip"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      aria-roledescription="carousel"
      aria-label="Guest reviews"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="text-center space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Guest Notes
          </p>
          <RevealLines
            as="h2"
            lines={['Heard around the courtyard.']}
            className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-espresso"
          />
        </div>

        <motion.div
          drag={prefersReduced ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center cursor-grab active:cursor-grabbing"
        >
          {TESTIMONIALS.map((item, idx) => {
            const isCenter = idx === activeIdx;
            return (
              <motion.button
                key={item.author}
                type="button"
                onClick={() => setActiveIdx(idx)}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        scale: isCenter ? 1.05 : 0.94,
                        opacity: isCenter ? 1 : 0.68,
                      }
                }
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className={`text-left rounded-[1.75rem] p-7 border transition-shadow cursor-pointer ${
                  isCenter
                    ? 'bg-card border-terracotta/45 shadow-[var(--shadow-lifted)] z-10'
                    : 'bg-card/80 hairline shadow-[var(--shadow-soft)] z-0'
                }`}
              >
                <div className="flex items-center gap-1 text-honey mb-4" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} weight="fill" aria-hidden="true" />
                  ))}
                </div>
                <p className="font-display text-lg sm:text-xl leading-snug text-espresso">
                  “{item.quote}”
                </p>
                <div className="pt-5 mt-5 border-t hairline">
                  <p className="font-semibold text-sm text-espresso">{item.author}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted mt-0.5">
                    {item.role} · {item.favorite}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
            }
            aria-label="Previous guest review"
            className="w-10 h-10 rounded-full border hairline bg-card flex items-center justify-center hover:bg-terracotta hover:text-ink-light transition-colors cursor-pointer"
          >
            <CaretLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => setAutoplay((a) => !a)}
            aria-label={autoplay ? 'Pause guest reviews' : 'Resume guest reviews'}
            aria-pressed={!autoplay}
            className="w-10 h-10 rounded-full border hairline bg-card flex items-center justify-center hover:bg-terracotta hover:text-ink-light transition-colors cursor-pointer"
          >
            {autoplay ? <Pause size={15} weight="fill" /> : <Play size={15} weight="fill" />}
          </button>
          <button
            type="button"
            onClick={() => setActiveIdx((i) => (i + 1) % TESTIMONIALS.length)}
            aria-label="Next guest review"
            className="w-10 h-10 rounded-full border hairline bg-card flex items-center justify-center hover:bg-terracotta hover:text-ink-light transition-colors cursor-pointer"
          >
            <CaretRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
