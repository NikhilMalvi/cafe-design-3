import { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { Check, Plus } from '@phosphor-icons/react';
import { EASE_EDITORIAL } from '../utils/motion';

export { EASE_EDITORIAL };

/**
 * Rich Burnt Orange -> Honey -> Cherry gradient scroll progress bar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[100] pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #7a1f2b 0%, #b4471f 48%, #f2b441 100%)',
      }}
    />
  );
}

/**
 * Magnetic hover CTA wrapper (elastic spring cursor follow on desktop).
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.24,
  as: Component = 'div',
  ...props
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 280, damping: 18, mass: 0.5 });

  const handleMove = (e) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionComp = motion[Component] || motion.div;

  return (
    <MotionComp
      ref={ref}
      style={{ x: springX, y: springY, willChange: 'transform' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
      className={className}
      {...props}
    >
      {children}
    </MotionComp>
  );
}

/**
 * Masked split-line reveal — always observes the untransformed outer heading container.
 */
export function RevealLines({
  lines = [],
  className = '',
  lineClassName = '',
  delay = 0,
  as: HeadingTag = 'h1',
  immediate = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.14 });
  const prefersReduced = useReducedMotion();
  const shouldReveal = immediate || isInView;

  if (prefersReduced) {
    return (
      <HeadingTag className={className}>
        {lines.map((line, i) => (
          <span key={i} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </HeadingTag>
    );
  }

  return (
    <HeadingTag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={{ y: '105%', opacity: 0.001 }}
            animate={shouldReveal ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.001 }}
            transition={{
              duration: 0.7,
              delay: delay + i * 0.09,
              ease: EASE_EDITORIAL,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </HeadingTag>
  );
}

/**
 * Smooth section/card fade-and-rise reveal.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 24,
  immediate = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={immediate || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.65, delay: Math.min(delay, 0.35), ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3D Perspective Tilt Card with warm pointer-following sheen.
 * Drives sheen via direct CSS variables to avoid React re-renders on mousemove.
 */
export function TiltCard({ children, className = '', maxTilt = 4.2 }) {
  const ref = useRef(null);
  const sheenRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(ry, { stiffness: 220, damping: 24, mass: 0.6 });

  const handleMove = (e) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set(-(py - 0.5) * maxTilt * 2);
    if (sheenRef.current) {
      sheenRef.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      sheenRef.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      sheenRef.current.style.opacity = '0.5';
    }
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        perspective: 950,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {children}
      {!prefersReduced && (
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
          style={{
            opacity: 0,
            background:
              'radial-gradient(360px circle at var(--gx, 50%) var(--gy, 50%), rgba(242, 180, 65, 0.28), transparent 65%)',
          }}
        />
      )}
    </motion.div>
  );
}

/**
 * Image curtain reveal with optional gentle hover zoom.
 */
export function ImageCurtain({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0,
  hoverZoom = false,
  eager = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.14 });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={`relative overflow-hidden bg-cream-elevated ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-cream-elevated ${className}`}
      initial={{ clipPath: 'inset(10% 0% 0% 0% round 20px)', opacity: 0.6 }}
      animate={
        isInView
          ? { clipPath: 'inset(0% 0% 0% 0% round 20px)', opacity: 1 }
          : { clipPath: 'inset(10% 0% 0% 0% round 20px)', opacity: 0.6 }
      }
      transition={{ duration: 0.72, delay, ease: EASE_EDITORIAL }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        initial={{ scale: 1.07 }}
        animate={isInView ? { scale: 1 } : { scale: 1.07 }}
        transition={{ duration: 0.78, delay, ease: EASE_EDITORIAL }}
        className={`w-full h-full object-cover ${
          hoverZoom
            ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105'
            : ''
        } ${imgClassName}`}
      />
    </motion.div>
  );
}

/**
 * Tactile AddButton with instant Added ✓ morph + flying coffee-bean trigger support.
 */
export function AddButton({ onAdd, label = 'Add', className = '', ariaLabel }) {
  const [added, setAdded] = useState(false);

  const handleClick = (e) => {
    onAdd(e);
    setAdded(true);
    setTimeout(() => setAdded(false), 1150);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={`relative inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full text-xs font-semibold transition-colors duration-200 active:scale-95 cursor-pointer overflow-hidden ${
        added
          ? 'bg-sage text-ink-light'
          : 'bg-terracotta hover:bg-espresso text-ink-light hover:text-cream'
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="done"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-1"
          >
            <Check size={14} weight="bold" aria-hidden="true" />
            <span>Added</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-1"
          >
            <Plus size={14} weight="bold" aria-hidden="true" />
            <span>{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/**
 * Ambient curling steam SVG accent.
 */
export function SteamAccent({ className = 'w-8 h-8 text-honey' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 26C8 21 12 18 10 13C9 10 11 7 11 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="steam-line"
      />
      <path
        d="M16 26C14 20 18 17 16 11C15 8 17 5 17 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="steam-line steam-line-2"
      />
      <path
        d="M22 26C20 21 24 18 22 13C21 10 23 7 23 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="steam-line steam-line-3"
      />
    </svg>
  );
}

/**
 * Animated number counter triggered on viewport entry.
 */
export function AnimatedCounter({ value, suffix = '', decimals }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const resolvedDecimals =
    decimals !== undefined ? decimals : Number.isInteger(value) ? 0 : 1;

  useEffect(() => {
    if (!isInView || prefersReduced) {
      setDisplay(value);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(resolvedDecimals)}
      {suffix}
    </span>
  );
}
