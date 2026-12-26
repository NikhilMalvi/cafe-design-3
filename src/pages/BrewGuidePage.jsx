import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  ArrowCounterClockwise,
  Plus,
  Minus,
  Check,
  Copy,
} from '@phosphor-icons/react';
import { BREW_GUIDES } from '../data/cafeData';
import { EASE_EDITORIAL } from '../utils/motion';
import { RevealLines } from '../components/MotionPrimitives';

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function BrewGuidePage() {
  const [guideId, setGuideId] = useState(BREW_GUIDES[0].id);
  const [cups, setCups] = useState(BREW_GUIDES[0].defaultCups);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const guide = useMemo(
    () => BREW_GUIDES.find((g) => g.id === guideId) || BREW_GUIDES[0],
    [guideId]
  );

  const selectGuide = (g) => {
    setGuideId(g.id);
    setCups(g.defaultCups);
    setElapsed(0);
    setRunning(false);
  };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= guide.totalSeconds) {
          setRunning(false);
          return guide.totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, guide.totalSeconds]);

  const coffeeGrams = +(guide.gramsPerCup * cups).toFixed(1);
  const waterMl = Math.round(coffeeGrams * guide.ratio);
  const progress = Math.min(1, elapsed / guide.totalSeconds);
  const isFinished = elapsed >= guide.totalSeconds;

  const activeStepIdx = useMemo(() => {
    for (let i = guide.steps.length - 1; i >= 0; i--) {
      if (elapsed >= guide.steps[i].time) return i;
    }
    return 0;
  }, [guide.steps, elapsed]);

  const activeStep = guide.steps[activeStepIdx];
  const prevPct = activeStepIdx > 0 ? guide.steps[activeStepIdx - 1].waterPct : 0;
  const stepTargetMl = Math.round(waterMl * (activeStep.waterPct - prevPct));
  const flowRate =
    stepTargetMl > 0 && activeStep.duration > 0
      ? (stepTargetMl / activeStep.duration).toFixed(1)
      : '0.0';

  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);
  const angleRad = progress * Math.PI * 2 - Math.PI / 2;
  const dotX = 110 + radius * Math.cos(angleRad);
  const dotY = 110 + radius * Math.sin(angleRad);

  const handleCopyRecipe = async () => {
    const lines = [
      `${guide.name} — ${cups} serving${cups === 1 ? '' : 's'} (1:${guide.ratio})`,
      `Coffee: ${coffeeGrams}g (${guide.grind})`,
      `Water: ${waterMl}ml at ${guide.tempC}°C`,
      '',
      ...guide.steps.map(
        (s, i) => `${i + 1}. ${s.label} (${formatClock(s.time)}): ${s.instruction}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Interactive Brew Lab
          </p>
          <RevealLines
            as="h1"
            immediate
            lines={['Ratios & live pour timer.']}
            className="font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight"
          />
          <p className="text-[15px] text-secondary leading-relaxed">
            Pick a brewer, adjust servings to recalculate dose and target flow rate, and step through the pour timer.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyRecipe}
          className="inline-flex items-center gap-2 h-9 px-3.5 rounded-[8px] border hairline-strong bg-card hover:bg-cream-elevated text-[13px] font-medium text-espresso transition-colors duration-150 cursor-pointer self-start sm:self-auto"
        >
          {copied ? <Check size={14} className="text-sage" /> : <Copy size={14} />}
          <span>{copied ? 'Recipe copied' : 'Copy recipe'}</span>
        </button>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-8">
        <div
          role="tablist"
          aria-label="Brewing methods"
          className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar isolate"
        >
          {BREW_GUIDES.map((g) => {
            const active = g.id === guideId;
            return (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => selectGuide(g)}
                className={`relative h-10 px-5 rounded-full text-sm font-semibold whitespace-nowrap border transition-colors duration-150 cursor-pointer shrink-0 ${
                  active
                    ? 'text-cream border-espresso'
                    : 'bg-card text-secondary hairline hover:text-espresso'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="brew-tab-pill"
                    className="absolute inset-0 rounded-full bg-espresso z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{g.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={guide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Precision Timer Instrument with orbiting progress indicator */}
            <div className="lg:col-span-5 rounded-[16px] surface-espresso border hairline-dark p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] text-[#8e877d]">
                    {isFinished ? 'Complete' : running ? 'Running' : 'Ready'}
                  </p>
                  <h2 className="font-display text-[28px] text-ink-light mt-0.5">{guide.name}</h2>
                  <p className="text-[13px] text-[#b2aa9e] mt-1">{guide.tagline}</p>
                </div>
                <div className="text-right font-mono text-[11px] text-[#8e877d] tabular-nums">
                  <span className="block">Flow rate</span>
                  <span className="text-[14px] text-[#d47a4b]">{flowRate} ml/s</span>
                </div>
              </div>

              <div className="relative flex items-center justify-center py-2">
                <svg className="w-56 h-56" viewBox="0 0 220 220" aria-hidden="true">
                  <circle
                    cx="110"
                    cy="110"
                    r={radius}
                    stroke="rgba(239,233,222,0.12)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <motion.circle
                    cx="110"
                    cy="110"
                    r={radius}
                    stroke={isFinished ? '#5ea37c' : '#f2b441'}
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                    transform="rotate(-90 110 110)"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.35, ease: 'linear' }}
                  />
                  {/* Orbiting progress marker */}
                  <circle
                    cx={dotX}
                    cy={dotY}
                    r="6"
                    fill={isFinished ? '#5ea37c' : '#fff4e6'}
                    stroke="#2b1b12"
                    strokeWidth="2"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono text-[42px] font-medium tracking-tight tabular-nums text-ink-light leading-none">
                    {formatClock(elapsed)}
                  </span>
                  <span className="font-mono text-[12px] text-[#8e877d] mt-2 tabular-nums">
                    of {formatClock(guide.totalSeconds)}
                  </span>
                  <span className="text-[12px] text-[#b2aa9e] mt-1">
                    {isFinished ? 'Finished' : activeStep.label}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (isFinished) {
                      setElapsed(0);
                      setRunning(true);
                    } else {
                      setRunning((r) => !r);
                    }
                  }}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-[8px] bg-ink-light text-[#161513] hover:bg-white text-[14px] font-medium transition-colors duration-150 cursor-pointer"
                >
                  {running ? (
                    <>
                      <Pause size={15} weight="regular" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play size={15} weight="regular" aria-hidden="true" />
                      <span>{isFinished ? 'Restart' : elapsed > 0 ? 'Resume' : 'Start timer'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setElapsed(0);
                  }}
                  aria-label="Reset timer"
                  className="w-10 h-10 rounded-[8px] border hairline-dark flex items-center justify-center text-[#b2aa9e] hover:text-ink-light hover:bg-white/5 transition-colors duration-150 cursor-pointer"
                >
                  <ArrowCounterClockwise size={16} />
                </button>
              </div>

              <div className="rounded-[12px] bg-[#22201d] border hairline-dark p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#b2aa9e]">Servings</span>
                  <div className="inline-flex items-center rounded-[8px] bg-[#161513] border hairline-dark">
                    <button
                      type="button"
                      onClick={() => setCups((c) => Math.max(1, c - 1))}
                      aria-label="Decrease servings"
                      className="w-8 h-8 flex items-center justify-center text-[#b2aa9e] hover:text-ink-light cursor-pointer"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-7 text-center font-mono text-[13px] tabular-nums text-ink-light">
                      {cups}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCups((c) => Math.min(6, c + 1))}
                      aria-label="Increase servings"
                      className="w-8 h-8 flex items-center justify-center text-[#b2aa9e] hover:text-ink-light cursor-pointer"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-3 border-t hairline-dark">
                  <div>
                    <p className="text-[12px] text-[#8e877d]">Coffee</p>
                    <p className="font-mono text-[20px] font-medium text-ink-light tabular-nums mt-0.5">
                      {coffeeGrams} g
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#8e877d]">Water</p>
                    <p className="font-mono text-[20px] font-medium text-ink-light tabular-nums mt-0.5">
                      {waterMl} ml
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] text-[#8e877d]">Temp</p>
                    <p className="font-mono text-[20px] font-medium text-ink-light tabular-nums mt-0.5">
                      {guide.tempC}°C
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Spec card + Pour Stages */}
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 rounded-[14px] bg-card border hairline p-4 items-center">
                <img
                  src={guide.image}
                  alt={guide.name}
                  className="sm:col-span-5 aspect-[4/3] w-full object-cover rounded-[10px]"
                />
                <div className="sm:col-span-7 space-y-1.5 p-1">
                  <p className="font-mono text-[12px] text-muted tabular-nums">
                    Ratio 1:{guide.ratio}
                  </p>
                  <h3 className="text-[18px] font-medium text-espresso">Grind setting</h3>
                  <p className="text-[14px] text-espresso">{guide.grind}</p>
                  <p className="text-[13px] text-muted leading-relaxed pt-1">
                    Select any stage below to jump the timer directly to that timestamp.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {guide.steps.map((step, idx) => {
                  const isCurrent = idx === activeStepIdx && !isFinished;
                  const isDone = isFinished || elapsed >= step.time + step.duration;
                  const targetMl = Math.round(waterMl * step.waterPct);

                  return (
                    <button
                      key={step.label}
                      type="button"
                      onClick={() => setElapsed(step.time)}
                      className={`w-full text-left rounded-[12px] p-5 border transition-colors duration-150 cursor-pointer ${
                        isCurrent
                          ? 'bg-card border-terracotta'
                          : isDone
                            ? 'bg-sage-soft border-sage/30'
                            : 'bg-card hairline hover:hairline-strong'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`w-7 h-7 rounded-[6px] flex items-center justify-center shrink-0 font-mono text-[12px] mt-0.5 transition-colors duration-200 ${
                              isDone
                                ? 'bg-sage text-ink-light'
                                : isCurrent
                                  ? 'bg-terracotta text-on-accent'
                                  : 'bg-cream-elevated text-muted'
                            }`}
                          >
                            {isDone ? <Check size={14} /> : idx + 1}
                          </span>
                          <div className="space-y-1">
                            <h4 className="text-[16px] font-medium text-espresso">
                              {step.label}
                            </h4>
                            <p className="text-[14px] text-secondary leading-relaxed">
                              {step.instruction}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0 space-y-0.5 font-mono tabular-nums">
                          <p className="text-[12px] text-espresso">{formatClock(step.time)}</p>
                          {step.waterPct > 0 && (
                            <p className="text-[12px] text-muted">{targetMl} ml</p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
