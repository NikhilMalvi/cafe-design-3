import { useRef, useState, useEffect } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Hairline scroll progress rule across top edge (single neutral/accent color, no hue gradient).
 */
export function ScrollProgressBar() {
  const [pct, setPct] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    let raf;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[100] pointer-events-none bg-terracotta transition-transform duration-150"
      style={{ transform: `scaleX(${pct})` }}
    />
  );
}

/**
 * Restrained button wrapper (replaces magnetic floating bounce with quiet press feedback).
 */
export function MagneticButton({ children, className = '', as: Component = 'div', ...props }) {
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}

/**
 * Clean fade-and-rise headline reveal using one easing curve (no clipping glitches).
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
  const isInView = useInView(ref, { once: true, amount: 0.15 });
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
        <motion.span
          key={i}
          className={`block ${lineClassName}`}
          initial={{ opacity: 0, y: 10 }}
          animate={shouldReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{
            duration: 0.38,
            delay: delay + i * 0.05,
            ease: EASE_EDITORIAL,
          }}
        >
          {line}
        </motion.span>
      ))}
    </HeadingTag>
  );
}

/**
 * Subtle section/card fade-and-rise reveal (8–10px rise, 360ms).
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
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
      initial={{ opacity: 0, y: 10 }}
      animate={immediate || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.38, delay: Math.min(delay, 0.25), ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Plain surface card container (removed fake 3D tilt and pointer spotlight glow).
 */
export function TiltCard({ children, className = '' }) {
  return <div className={`relative ${className}`}>{children}</div>;
}

/**
 * Clean framed media container (removed scroll parallax shifting).
 */
export function ParallaxImage({ src, alt, className = '', imgClassName = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Smooth numeric tween triggered once when entering the viewport.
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
    const duration = 480;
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
