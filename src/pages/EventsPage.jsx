import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, ArrowRight, CaretDown } from '@phosphor-icons/react';
import { EVENTS_LIST } from '../data/cafeData';
import { RevealLines, EASE_EDITORIAL } from '../components/MotionPrimitives';

export default function EventsPage() {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState(EVENTS_LIST[0].id);

  const handleAskBooking = (eventTitle) => {
    navigate(`/visit?event=${encodeURIComponent(eventTitle)}#reserve-form`);
  };

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-5xl mx-auto px-6 sm:px-8 pb-10 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
          Events &amp; Private Gatherings
        </p>
        <RevealLines
          as="h1"
          immediate
          lines={['Evenings, workshops,', 'and warm company.']}
          className="font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight max-w-3xl"
        />
        <p className="text-[15px] text-secondary max-w-2xl leading-relaxed">
          Select any gathering to expand details and send a booking inquiry directly to our team.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 sm:px-8 space-y-3">
        {EVENTS_LIST.map((ev) => {
          const isOpen = expandedId === ev.id;
          return (
            <article
              key={ev.id}
              className={`rounded-[14px] bg-card border overflow-hidden transition-colors duration-150 ${
                isOpen ? 'border-terracotta/50' : 'hairline hover:hairline-strong'
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : ev.id)}
                aria-expanded={isOpen}
                className="w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 text-left cursor-pointer"
              >
                {/* Deep cherry 3D flipping date badge */}
                <motion.div
                  initial={{ rotateY: -90, opacity: 0 }}
                  whileInView={{ rotateY: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                  className="w-20 h-20 rounded-2xl bg-cherry text-ink-light flex flex-col items-center justify-center shrink-0 shadow-md"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-honey">{ev.month}</span>
                  <span className="font-display text-2xl font-bold leading-none mt-1 tabular-nums">
                    {ev.day}
                  </span>
                </motion.div>

                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-[12px] text-muted">
                    {ev.category} · {ev.weekday}
                  </p>
                  <h2 className="text-[19px] font-medium text-espresso leading-snug">
                    {ev.title}
                  </h2>
                  <p className="text-[14px] text-secondary leading-relaxed">{ev.summary}</p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <span className="font-mono text-[12px] text-muted whitespace-nowrap">
                    {ev.price}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="w-8 h-8 rounded-[8px] border hairline flex items-center justify-center text-muted"
                    aria-hidden="true"
                  >
                    <CaretDown size={15} />
                  </motion.span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-6 pt-4 border-t hairline grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        loading="lazy"
                        className="md:col-span-5 aspect-[16/10] w-full object-cover rounded-[10px]"
                      />
                      <div className="md:col-span-7 space-y-4">
                        <p className="text-[14px] text-secondary leading-relaxed">
                          {ev.details}
                        </p>
                        <div className="flex flex-wrap gap-5 text-[13px] text-muted">
                          <span className="inline-flex items-center gap-2">
                            <MapPin size={16} weight="regular" aria-hidden="true" />
                            <span>{ev.location}</span>
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <Users size={16} weight="regular" aria-hidden="true" />
                            <span>{ev.capacity}</span>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAskBooking(ev.title)}
                          className="inline-flex items-center gap-2 h-10 px-5 rounded-[8px] bg-terracotta hover:bg-terracotta-hover text-on-accent text-[13px] font-medium transition-colors duration-150 cursor-pointer"
                        >
                          <span>Ask for a booking</span>
                          <ArrowRight size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </section>
    </div>
  );
}
