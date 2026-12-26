import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  CheckCircle,
  WarningCircle,
  WhatsappLogo,
  Info,
} from '@phosphor-icons/react';
import { LOCATIONS, UPCOMING_EVENTS } from '../data/cafeData';
import { RevealLines, SteamAccent } from '../components/MotionPrimitives';
import { EASE_EDITORIAL } from '../utils/motion';
import { useCart } from '../context/CartContext';

const TIME_SLOTS = ['8:00 AM', '9:30 AM', '11:00 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

export default function VisitPage() {
  const { showToast } = useCart();
  const [searchParams] = useSearchParams();
  const eventFromQuery = searchParams.get('event') || '';

  const [locId, setLocId] = useState(LOCATIONS[0].id);
  const [rsvpedIds, setRsvpedIds] = useState([]);
  const [shakeKey, setShakeKey] = useState(0);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    date: '',
    time: TIME_SLOTS[1],
    location: LOCATIONS[0].name,
    notes: eventFromQuery ? `Event inquiry: ${eventFromQuery}` : '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const summaryRef = useRef(null);

  useEffect(() => {
    if (eventFromQuery) {
      setForm((f) => ({ ...f, notes: `Event inquiry: ${eventFromQuery}` }));
    }
  }, [eventFromQuery]);

  const location = LOCATIONS.find((l) => l.id === locId) || LOCATIONS[0];
  const currentHour = new Date().getHours();
  const isOpenNow = currentHour >= location.openHour && currentHour < location.closeHour;

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Enter a valid phone number';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Enter a valid email address';
    }
    if (!form.date) next.date = 'Select a reservation date';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeKey((k) => k + 1);
      setTimeout(() => summaryRef.current?.focus(), 20);
      return;
    }
    setErrors({});
    const code = `TBL-${Math.floor(100 + Math.random() * 899)}`;
    setSubmitted({ ...form, code });
    showToast(`Request captured (${code})`);
    setTimeout(() => {
      document.getElementById('reserve-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  };

  const handleRsvp = (ev) => {
    if (rsvpedIds.includes(ev.id)) return;
    setRsvpedIds((prev) => [...prev, ev.id]);
    showToast(`Spot saved for ${ev.title}`);
  };

  const errorEntries = Object.entries(errors);

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-10 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
          Visit &amp; Reservations
        </p>
        <RevealLines
          as="h1"
          immediate
          lines={['Pull up a walnut chair', 'in the morning light.']}
          className="font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight max-w-3xl"
        />
        <p className="text-[15px] text-secondary max-w-2xl leading-relaxed">
          Two spaces in Portland — our courtyard bakery and our working copper-drum roastery at the harbor.
        </p>
      </section>

      {/* Locations */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-16">
        <div className="flex flex-wrap items-center gap-2 mb-6 isolate">
          {LOCATIONS.map((l) => {
            const active = l.id === locId;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setLocId(l.id);
                  setForm((f) => ({ ...f, location: l.name }));
                }}
                className={`relative h-10 px-5 rounded-full text-sm font-semibold border transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'text-cream border-espresso'
                    : 'bg-card text-secondary hairline hover:text-espresso'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="location-pill"
                    className="absolute inset-0 rounded-full bg-espresso z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{l.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={location.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 lg:grid-cols-12 rounded-[16px] bg-card border hairline overflow-hidden"
          >
            <div className="lg:col-span-6 relative min-h-[280px] bg-cream-elevated">
              <img
                src={location.image}
                alt={location.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[12px] text-muted">{location.tag}</p>
                  <h2 className="font-display text-[32px] leading-tight mt-0.5">{location.name}</h2>
                </div>
                <span className={`inline-flex items-center gap-2 text-[12px] font-medium shrink-0 mt-1 ${isOpenNow ? 'text-sage' : 'text-muted'}`}>
                  <span
                    className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-sage' : 'bg-muted'}`}
                    aria-hidden="true"
                  />
                  {isOpenNow ? 'Open now' : 'Closed now'}
                </span>
              </div>

              <div className="space-y-3 text-[14px] text-espresso">
                <p className="flex items-start gap-2.5">
                  <MapPin size={16} weight="regular" className="text-muted mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{location.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={16} weight="regular" className="text-muted shrink-0" aria-hidden="true" />
                  <a href={`tel:${location.phone}`} className="hover:text-accent-ink transition-colors duration-150 tabular-nums">
                    {location.phone}
                  </a>
                </p>
                <div className="flex items-start gap-2.5">
                  <Clock size={16} weight="regular" className="text-muted mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-0.5 tabular-nums">
                    {location.hours.map((h) => (
                      <p key={h.days}>
                        <span className="font-medium">{h.days}</span>{' '}
                        <span className="text-secondary">{h.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-[13px] text-muted pt-4 border-t hairline">
                {location.amenities.join(' · ')}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/15035550148?text=Hello%20Ochre%20Coffee%2C%20I%20would%20like%20to%20ask%20about%20a%20table."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 h-9 px-3.5 rounded-[8px] border hairline-strong text-[13px] font-medium text-espresso hover:bg-cream-elevated transition-colors duration-150"
                >
                  <WhatsappLogo size={16} weight="regular" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <span className="text-[12px] text-muted">{location.note}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Form + Upcoming table tastings */}
      <section id="reserve-form" className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
        <div className="lg:col-span-7 rounded-[16px] bg-card border hairline p-6 sm:p-8">
          <div className="space-y-1 mb-6">
            <p className="text-[12px] text-muted">Table request</p>
            <h2 className="font-display text-[28px] sm:text-[32px]">Reserve a table</h2>
            {eventFromQuery && (
              <p className="text-[13px] text-accent-ink pt-1">
                Inquiry pre-filled for: {eventFromQuery}
              </p>
            )}
          </div>

          {submitted ? (
            <div className="py-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-sage-soft text-sage flex items-center justify-center">
                  <CheckCircle size={32} weight="fill" aria-hidden="true" />
                </div>
                <SteamAccent className="w-9 h-9 text-terracotta" />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-[12px] text-muted tabular-nums">
                  Demo request · {submitted.code}
                </p>
                <h3 className="font-display text-[28px]">
                  Request captured for {submitted.name}
                </h3>
                <p className="text-[14px] text-secondary leading-relaxed">
                  {submitted.guests} guests at {submitted.location} on {submitted.date} at {submitted.time}.
                </p>
              </div>
              <div className="rounded-[10px] bg-cream-elevated border hairline p-4 flex items-start gap-2.5 text-[12px] text-secondary leading-relaxed">
                <Info size={16} className="text-muted mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  Preview state only. Connect this form to a backend (Supabase, Resend, or a booking API) to store live reservations.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setForm((f) => ({ ...f, name: '', phone: '', email: '', date: '', notes: '' }));
                }}
                className="h-10 px-5 rounded-[8px] bg-espresso text-cream hover:bg-terracotta hover:text-on-accent text-[13px] font-medium transition-colors duration-150 cursor-pointer"
              >
                New request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {errorEntries.length > 0 && (
                <div
                  ref={summaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="rounded-[10px] border border-cherry/40 bg-card p-4 space-y-1.5 text-[13px]"
                >
                  <p className="font-medium text-cherry flex items-center gap-2">
                    <WarningCircle size={16} aria-hidden="true" />
                    <span>Check {errorEntries.length} required fields</span>
                  </p>
                  <ul className="list-disc list-inside text-[12px] text-secondary space-y-0.5">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>
                        <a href={`#res-${field}`} className="underline underline-offset-2">
                          {msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div key={`n-${errors.name ? shakeKey : 0}`} className={errors.name ? 'animate-shake' : ''}>
                  <div className="relative">
                    <input
                      id="res-name"
                      type="text"
                      placeholder=" "
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      aria-invalid={Boolean(errors.name)}
                      className={`floating-input w-full h-11 px-3.5 pt-2 rounded-[8px] bg-card border text-[14px] text-espresso focus:outline-none focus:border-terracotta ${
                        errors.name ? 'border-cherry' : 'hairline-strong'
                      }`}
                    />
                    <label htmlFor="res-name" className="floating-label absolute left-3 top-3 text-[13px] text-muted">
                      Full name
                    </label>
                  </div>
                  {errors.name && <p className="text-[12px] text-cherry mt-1">{errors.name}</p>}
                </div>

                <div>
                  <div className="relative">
                    <input
                      id="res-phone"
                      type="tel"
                      placeholder=" "
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      aria-invalid={Boolean(errors.phone)}
                      className={`floating-input w-full h-11 px-3.5 pt-2 rounded-[8px] bg-card border text-[14px] text-espresso focus:outline-none focus:border-terracotta ${
                        errors.phone ? 'border-cherry' : 'hairline-strong'
                      }`}
                    />
                    <label htmlFor="res-phone" className="floating-label absolute left-3 top-3 text-[13px] text-muted">
                      Phone number
                    </label>
                  </div>
                  {errors.phone && <p className="text-[12px] text-cherry mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <div className="relative">
                  <input
                    id="res-email"
                    type="email"
                    placeholder=" "
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    className={`floating-input w-full h-11 px-3.5 pt-2 rounded-[8px] bg-card border text-[14px] text-espresso focus:outline-none focus:border-terracotta ${
                      errors.email ? 'border-cherry' : 'hairline-strong'
                    }`}
                  />
                  <label htmlFor="res-email" className="floating-label absolute left-3 top-3 text-[13px] text-muted">
                    Email address
                  </label>
                </div>
                {errors.email && <p className="text-[12px] text-cherry mt-1">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="relative">
                  <select
                    id="res-location"
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                    className="floating-select w-full h-11 px-3 pt-2 rounded-[8px] bg-card border hairline-strong text-[14px] text-espresso focus:outline-none focus:border-terracotta"
                  >
                    {LOCATIONS.map((l) => (
                      <option key={l.id} value={l.name}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="res-location" className="floating-label absolute left-3 top-3 text-[13px] text-muted">
                    Location
                  </label>
                </div>

                <div className="relative">
                  <select
                    id="res-guests"
                    value={form.guests}
                    onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                    className="floating-select w-full h-11 px-3 pt-2 rounded-[8px] bg-card border hairline-strong text-[14px] text-espresso focus:outline-none focus:border-terracotta"
                  >
                    {['1', '2', '3', '4', '5', '6'].map((g) => (
                      <option key={g} value={g}>
                        {g} {g === '1' ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="res-guests" className="floating-label absolute left-3 top-3 text-[13px] text-muted">
                    Guests
                  </label>
                </div>

                <div>
                  <div className="relative">
                    <input
                      id="res-date"
                      type="date"
                      placeholder=" "
                      value={form.date}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      aria-invalid={Boolean(errors.date)}
                      className={`floating-input w-full h-11 px-3 pt-2 rounded-[8px] bg-card border text-[14px] text-espresso focus:outline-none focus:border-terracotta ${
                        errors.date ? 'border-cherry' : 'hairline-strong'
                      }`}
                    />
                    <label htmlFor="res-date" className="floating-label absolute left-3 top-3 text-[13px] text-muted">
                      Date
                    </label>
                  </div>
                  {errors.date && <p className="text-[12px] text-cherry mt-1">{errors.date}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-[12px] text-muted">Seating time</span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, time: slot }))}
                      className={`h-9 rounded-[8px] text-[12px] font-mono tabular-nums border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        form.time === slot
                          ? 'bg-espresso text-cream border-espresso'
                          : 'bg-cream text-secondary hairline hover:text-espresso'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative">
                <textarea
                  id="res-notes"
                  rows={3}
                  placeholder=" "
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  className="floating-input w-full px-3.5 pt-4 pb-2.5 rounded-[8px] bg-card border hairline-strong text-[14px] text-espresso focus:outline-none focus:border-terracotta resize-none"
                />
                <label htmlFor="res-notes" className="floating-label absolute left-3 top-3 text-[13px] text-muted">
                  Notes (optional)
                </label>
              </div>

                <button
                  type="submit"
                  className="h-11 px-7 rounded-full bg-terracotta hover:bg-espresso text-ink-light hover:text-cream text-sm font-semibold transition-colors duration-150 active:scale-[0.98] cursor-pointer"
                >
                  Request Reservation
                </button>
            </form>
          )}
        </div>

        {/* Upcoming events sidebar */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <p className="text-[12px] text-muted">Tasting table</p>
            <h2 className="font-display text-[28px]">Upcoming sessions</h2>
          </div>

          <div className="space-y-3">
            {UPCOMING_EVENTS.map((ev) => {
              const joined = rsvpedIds.includes(ev.id);
              return (
                <article
                  key={ev.id}
                  className="rounded-[14px] bg-card border hairline p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3 text-[12px] font-mono text-muted">
                    <span>{ev.date}</span>
                    <span>{ev.price}</span>
                  </div>
                  <h3 className="text-[17px] font-medium text-espresso">{ev.title}</h3>
                  <p className="text-[13px] text-secondary leading-relaxed">{ev.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t hairline">
                    <span className="font-mono text-[12px] text-muted tabular-nums">
                      {ev.location} · {joined ? ev.spotsLeft - 1 : ev.spotsLeft} left
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRsvp(ev)}
                      disabled={joined}
                      className={`h-8 px-3.5 rounded-[8px] text-[12px] font-medium transition-colors duration-150 ${
                        joined
                          ? 'bg-sage-soft text-sage cursor-default'
                          : 'bg-espresso text-cream hover:bg-terracotta hover:text-on-accent cursor-pointer'
                      }`}
                    >
                      {joined ? 'Saved' : 'Save spot'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
