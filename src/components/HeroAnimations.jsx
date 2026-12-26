import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useVelocity,
  useSpring,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { Pause, Play } from '@phosphor-icons/react';

/**
 * Hero SVG Coffee Cup that dynamically fills with coffee as the visitor scrolls,
 * complete with a moving honey-crema wave crest and rising steam curls.
 */
export function ScrollCoffeeCup({ scrollProgress }) {
  const prefersReduced = useReducedMotion();
  const fillY = useTransform(scrollProgress, [0, 0.72], [142, 68]);

  return (
    <div className="relative w-44 h-52 sm:w-52 sm:h-60 select-none" aria-hidden="true">
      <svg viewBox="0 0 200 220" className="w-full h-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]">
        <defs>
          <clipPath id="cup-inner-clip">
            <path d="M38 66 L154 66 L144 170 C142 184 128 192 96 192 C64 192 50 184 48 170 Z" />
          </clipPath>
          <linearGradient id="coffee-liquid-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c87d32" />
            <stop offset="28%" stopColor="#7d3b1b" />
            <stop offset="100%" stopColor="#2b1b12" />
          </linearGradient>
        </defs>

        <g stroke="#fbe0a6" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.82">
          <path d="M74 52 C68 38 80 28 73 14" className="steam-line" />
          <path d="M98 48 C92 32 104 22 97 8" className="steam-line steam-line-2" />
          <path d="M122 52 C116 38 128 28 121 14" className="steam-line steam-line-3" />
        </g>

        <ellipse cx="96" cy="198" rx="68" ry="12" fill="#e5d0b5" opacity="0.95" />
        <ellipse cx="96" cy="195" rx="54" ry="8" fill="#fff4e6" />

        <path
          d="M150 92 C180 92 182 142 144 146"
          fill="none"
          stroke="#fff4e6"
          strokeWidth="12"
          strokeLinecap="round"
        />

        <path
          d="M34 62 L158 62 L147 172 C145 188 130 196 96 196 C62 196 47 188 45 172 Z"
          fill="#fff4e6"
        />
        <path
          d="M38 66 L154 66 L144 170 C142 184 128 192 96 192 C64 192 50 184 48 170 Z"
          fill="#3b261a"
        />

        <g clipPath="url(#cup-inner-clip)">
          <motion.g style={prefersReduced ? { y: 102 } : { y: fillY }}>
            <g className="wave-scroll">
              <path
                d="M-120 8 Q-90 -6 -60 8 T0 8 T60 8 T120 8 T180 8 T240 8 T300 8 L300 180 L-120 180 Z"
                fill="url(#coffee-liquid-grad)"
              />
              <path
                d="M-120 8 Q-90 -6 -60 8 T0 8 T60 8 T120 8 T180 8 T240 8 T300 8"
                fill="none"
                stroke="#f2b441"
                strokeWidth="4"
                opacity="0.88"
              />
            </g>
          </motion.g>
        </g>

        <path d="M34 62 L158 62" stroke="#fff4e6" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M52 78 L58 164"
          stroke="#fff4e6"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.24"
        />
      </svg>
    </div>
  );
}

/**
 * Floating parallax coffee beans drifting at varied scroll speeds in the hero.
 */
export function FloatingBeansParallax({ scrollProgress }) {
  const prefersReduced = useReducedMotion();
  const yFast = useTransform(scrollProgress, [0, 1], [0, -145]);
  const yMed = useTransform(scrollProgress, [0, 1], [0, -90]);
  const ySlow = useTransform(scrollProgress, [0, 1], [0, 68]);
  const r1 = useTransform(scrollProgress, [0, 1], [-18, 42]);
  const r2 = useTransform(scrollProgress, [0, 1], [24, -36]);

  if (prefersReduced) return null;

  const BeanSvg = ({ className = 'w-8 h-8' }) => (
    <svg viewBox="0 0 32 42" className={className} aria-hidden="true">
      <ellipse
        cx="16"
        cy="21"
        rx="12"
        ry="17"
        fill="#3b261a"
        stroke="#f2b441"
        strokeWidth="1.2"
        strokeOpacity="0.48"
      />
      <path
        d="M16 5 C11 14 21 28 16 37"
        stroke="#f2b441"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
        opacity="0.65"
      />
    </svg>
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
      <motion.div
        style={{ y: yFast, rotate: r1 }}
        className="absolute top-[22%] right-[14%] opacity-50 hidden sm:block"
      >
        <BeanSvg className="w-10 h-12" />
      </motion.div>
      <motion.div
        style={{ y: yMed, rotate: r2 }}
        className="absolute top-[52%] right-[28%] opacity-35 hidden md:block"
      >
        <BeanSvg className="w-7 h-9" />
      </motion.div>
      <motion.div
        style={{ y: ySlow, rotate: r1 }}
        className="absolute top-[28%] left-[8%] opacity-28 hidden lg:block"
      >
        <BeanSvg className="w-6 h-8" />
      </motion.div>
      <motion.div
        style={{ y: yFast, rotate: r2 }}
        className="absolute bottom-[24%] left-[44%] opacity-32 hidden lg:block"
      >
        <BeanSvg className="w-8 h-10" />
      </motion.div>
    </div>
  );
}

/**
 * Deep Cherry (#7A1F2B) scroll-velocity marquee strip.
 * Accelerates while scrolling and reverses direction when scrolling upward.
 */
export function VelocityMarquee({
  items = ['Coffee', 'Breakfast', 'Cardamom Buns', 'Ceremonial Matcha', 'Table Booking', 'Fresh Roasts'],
}) {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced || paused) return;
    const vel = smoothVelocity.get();
    if (vel < -12) directionRef.current = -1;
    else if (vel > 12) directionRef.current = 1;

    const boost = Math.min(Math.abs(vel) / 380, 3.4);
    const moveBy = directionRef.current * (4.4 + boost * 4.6) * (delta / 1000);
    let next = baseX.get() - moveBy;

    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div
      className="surface-cherry relative flex items-center border-y border-white/15 overflow-hidden select-none"
      aria-label="Cafe highlights strip"
    >
      <div className="flex-1 overflow-hidden py-4 sm:py-5">
        <motion.div
          style={prefersReduced ? undefined : { x }}
          className="flex w-max items-center gap-10 will-change-transform"
        >
          {doubled.map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display font-semibold text-lg sm:text-2xl tracking-tight text-ink-light">
                {label}
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-honey shrink-0" aria-hidden="true" />
            </div>
          ))}
        </motion.div>
      </div>

      {!prefersReduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume moving strip' : 'Pause moving strip'}
          aria-pressed={paused}
          className="shrink-0 mr-4 sm:mr-6 w-9 h-9 rounded-full bg-white/15 hover:bg-honey hover:text-[#2b1b12] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
        >
          {paused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
        </button>
      )}
    </div>
  );
}
