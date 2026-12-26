import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import { ROAST_ORIGINS, IMAGES } from '../data/cafeData';
import { useCart } from '../context/CartContext';
import { EASE_EDITORIAL, RevealLines } from '../components/MotionPrimitives';

const BAG_WEIGHTS = [
  { label: '250g', mult: 1 },
  { label: '500g', mult: 1.85 },
  { label: '1kg', mult: 3.4 },
];

const GRIND_OPTIONS = ['Whole bean', 'Pour over / V60', 'Espresso', 'French press'];

function buildSmoothPath(points, width = 460, height = 200, pad = 24) {
  const mapX = (x) => pad + (x / 100) * (width - pad * 2);
  const mapY = (y) => height - pad - (y / 100) * (height - pad * 2);
  const pts = points.map(([x, y]) => [mapX(x), mapY(y)]);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cx = (prev[0] + curr[0]) / 2;
    d += ` C ${cx} ${prev[1]}, ${cx} ${curr[1]}, ${curr[0]} ${curr[1]}`;
  }
  return d;
}

export default function RoasteryPage() {
  const { addItem } = useCart();
  const [selectedId, setSelectedId] = useState(ROAST_ORIGINS[0].id);
  const [weightIdx, setWeightIdx] = useState(0);
  const [grind, setGrind] = useState(GRIND_OPTIONS[0]);

  const origin = useMemo(
    () => ROAST_ORIGINS.find((o) => o.id === selectedId) || ROAST_ORIGINS[0],
    [selectedId]
  );

  const curvePath = useMemo(() => buildSmoothPath(origin.curvePoints), [origin]);
  const bagPrice = Math.round(origin.price250g * BAG_WEIGHTS[weightIdx].mult);

  const handleAddBag = () => {
    addItem({
      id: `bag-${origin.id}`,
      name: `${origin.name} (${origin.country})`,
      image: origin.image,
      price: bagPrice,
      optionsLabel: `${BAG_WEIGHTS[weightIdx].label}, ${grind}`,
    });
  };

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-12 space-y-3">
        <p className="text-[12px] text-muted">Roastery</p>
        <RevealLines
          as="h1"
          immediate
          lines={['Single-origin lots and roast curves']}
          className="font-display text-[36px] sm:text-[48px] leading-[1.08] tracking-[-0.02em] max-w-3xl"
        />
        <p className="text-[15px] text-secondary max-w-2xl leading-relaxed">
          Roasted every Tuesday and Friday on a 12 kg copper drum at Harbor Roastery. Inspect each lot’s drum telemetry and order bags ground for your brewer.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-20">
        {/* Origin Tabs */}
        <div
          role="tablist"
          aria-label="Single-origin lots"
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b hairline no-scrollbar isolate"
        >
          {ROAST_ORIGINS.map((lot) => {
            const active = lot.id === selectedId;
            return (
              <button
                key={lot.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedId(lot.id)}
                className={`relative px-4 py-2.5 rounded-[8px] text-left whitespace-nowrap border transition-colors duration-150 cursor-pointer shrink-0 ${
                  active
                    ? 'text-cream border-espresso'
                    : 'bg-card text-espresso hairline hover:hairline-strong'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="roast-origin-tab"
                    className="absolute inset-0 rounded-[7px] bg-espresso z-0"
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                  />
                )}
                <span className={`relative z-10 block font-mono text-[11px] ${active ? 'text-cream/75' : 'text-muted'}`}>
                  {lot.lot} · {lot.roastLevel}
                </span>
                <span className="relative z-10 text-[14px] font-medium block mt-0.5">
                  {lot.country}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={origin.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left: Lot Photo + Bag Purchase */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[14px] bg-card border hairline p-3">
                <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-cream-elevated">
                  <img
                    src={origin.image}
                    alt={`${origin.name}, ${origin.region}, ${origin.country}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-2 pt-4 pb-2 space-y-1">
                  <p className="font-mono text-[12px] text-muted">
                    {origin.lot} · {origin.region}, {origin.country}
                  </p>
                  <h2 className="font-display text-[28px] leading-tight text-espresso">
                    {origin.name}
                  </h2>
                </div>
              </div>

              <div className="rounded-[14px] bg-card border hairline p-6 space-y-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <h3 className="text-[16px] font-medium text-espresso">Order fresh bag</h3>
                    <p className="text-[12px] text-muted mt-0.5">Roasted to order, ships within 24 h</p>
                  </div>
                  <span className="font-mono text-[22px] font-medium text-espresso tabular-nums">
                    ${bagPrice.toFixed(2)}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="block text-[12px] text-muted">Weight</span>
                  <div className="grid grid-cols-3 gap-2">
                    {BAG_WEIGHTS.map((w, idx) => (
                      <button
                        key={w.label}
                        type="button"
                        onClick={() => setWeightIdx(idx)}
                        className={`h-9 rounded-[8px] text-[13px] font-medium font-mono border transition-colors duration-150 cursor-pointer ${
                          weightIdx === idx
                            ? 'bg-espresso text-cream border-espresso'
                            : 'bg-cream text-secondary hairline hover:text-espresso'
                        }`}
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-[12px] text-muted">Grind</span>
                  <div className="grid grid-cols-2 gap-2">
                    {GRIND_OPTIONS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGrind(g)}
                        className={`h-9 px-3 rounded-[8px] text-[13px] font-medium border transition-colors duration-150 cursor-pointer ${
                          grind === g
                            ? 'bg-espresso text-cream border-espresso'
                            : 'bg-cream text-secondary hairline hover:text-espresso'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddBag}
                  className="w-full h-11 rounded-[8px] bg-terracotta hover:bg-terracotta-hover text-on-accent text-[14px] font-medium transition-colors duration-150 cursor-pointer tabular-nums"
                >
                  Add bag · ${bagPrice.toFixed(2)}
                </button>
              </div>
            </div>

            {/* Right: Metadata, Roast Curve Chart (single-accent hero moment), Cupping List */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-[14px] bg-card border hairline p-6 space-y-5">
                <p className="text-[15px] text-secondary leading-relaxed">{origin.summary}</p>
                <p className="text-[13px] text-muted">
                  Tasting notes: <span className="text-espresso">{origin.tastingNotes.join(', ')}</span>
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t hairline text-[13px]">
                  <div>
                    <p className="text-[12px] text-muted">Elevation</p>
                    <p className="font-mono font-medium text-espresso mt-1 tabular-nums">{origin.elevation}</p>
                  </div>
                  <div>
                    <p className="text-[12px] text-muted">Process</p>
                    <p className="font-medium text-espresso mt-1">{origin.process}</p>
                  </div>
                  <div>
                    <p className="text-[12px] text-muted">Drop temp</p>
                    <p className="font-mono font-medium text-espresso mt-1 tabular-nums">{origin.roastTemp}</p>
                  </div>
                  <div>
                    <p className="text-[12px] text-muted">Harvest</p>
                    <p className="font-medium text-espresso mt-1">{origin.harvest}</p>
                  </div>
                </div>
              </div>

              {/* Signature Moment: Single-Accent Copper Drum Telemetry Chart */}
              <div className="rounded-[14px] surface-espresso border hairline-dark p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] text-[#8e877d]">Copper drum telemetry</p>
                    <h3 className="font-display text-[26px] text-ink-light mt-0.5 tabular-nums">
                      Roast curve, {origin.roastDuration}
                    </h3>
                  </div>
                  <span className="font-mono text-[12px] text-[#b2aa9e]">{origin.roastLevel}</span>
                </div>

                <svg
                  viewBox="0 0 460 200"
                  className="w-full h-52 sm:h-60"
                  role="img"
                  aria-label={`Temperature roast curve for ${origin.name} finishing at ${origin.roastTemp}`}
                >
                  {[48, 92, 136, 176].map((y) => (
                    <line
                      key={y}
                      x1="24"
                      y1={y}
                      x2="436"
                      y2={y}
                      stroke="rgba(239,233,222,0.09)"
                      strokeDasharray="3 4"
                    />
                  ))}
                  <motion.path
                    key={`line-${origin.id}`}
                    d={curvePath}
                    fill="none"
                    stroke="#d47a4b"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                  />
                  <circle cx="24" cy="52" r="3.5" fill="#efe9de" />
                  <circle cx="436" cy="40" r="4.5" fill="#d47a4b" stroke="#161513" strokeWidth="1.5" />
                  <text x="24" y="194" fill="#8e877d" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Charge 0:00
                  </text>
                  <text x="196" y="194" fill="#8e877d" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    First crack
                  </text>
                  <text x="366" y="194" fill="#b2aa9e" fontSize="11" fontFamily="JetBrains Mono, monospace">
                    Drop {origin.roastTemp}
                  </text>
                </svg>
              </div>

              {/* Ranked cupping attributes — single accent bar scale */}
              <div className="rounded-[14px] bg-card border hairline p-6 space-y-4">
                <h3 className="text-[16px] font-medium text-espresso">Cupping profile</h3>
                <div className="space-y-3.5">
                  {[
                    { key: 'sweetness', label: 'Sweetness' },
                    { key: 'acidity', label: 'Acidity' },
                    { key: 'body', label: 'Body' },
                    { key: 'floral', label: 'Floral aroma' },
                  ].map((m) => (
                    <div key={m.key} className="grid grid-cols-12 items-center gap-4">
                      <span className="col-span-4 text-[13px] text-secondary">{m.label}</span>
                      <div className="col-span-6 h-[6px] rounded-[3px] bg-cream-elevated overflow-hidden">
                        <motion.div
                          key={`${origin.id}-${m.key}`}
                          className="h-full rounded-[3px] bg-terracotta"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: origin.metrics[m.key] / 100 }}
                          style={{ transformOrigin: 'left center' }}
                          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                        />
                      </div>
                      <span className="col-span-2 text-right font-mono text-[12px] text-muted tabular-nums">
                        {origin.metrics[m.key]}/100
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Direct trade band */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[16px] bg-card border hairline p-4 sm:p-6">
          <div className="lg:col-span-6 aspect-[4/3] rounded-[10px] overflow-hidden bg-cream-elevated">
            <img
              src={IMAGES.coffeeBeans}
              alt="Freshly roasted specialty coffee beans cooling in copper drum tray"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-2 sm:p-4 space-y-4">
            <p className="text-[12px] text-muted">Direct trade</p>
            <h2 className="font-display text-[28px] sm:text-[34px] leading-[1.12] tracking-[-0.02em]">
              Farm-gate pricing printed inside every bag sleeve
            </h2>
            <p className="text-[14px] text-secondary leading-relaxed">
              We publish harvest dates, drying station names, and paid prices on every lot sleeve rather than masking blends with dark roasts.
            </p>
            <ul className="space-y-2.5 pt-2 text-[14px] text-espresso">
              {[
                'Minimum 3.2× commodity price paid directly at harvest',
                'Seasonal single-origin lots stored in sealed GrainPro bags',
                'Roasted in Portland every Tuesday and Friday morning',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check size={16} weight="regular" className="text-sage mt-1 shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
