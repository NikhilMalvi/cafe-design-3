import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, X, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { GALLERY_PHOTOS } from '../data/cafeData';
import { RevealLines, EASE_EDITORIAL } from '../components/MotionPrimitives';

export default function GalleryPage() {
  const [paused, setPaused] = useState(false);
  const [rowsVisible, setRowsVisible] = useState(true);
  const [activeIdx, setActiveIdx] = useState(null);
  const rowsRef = useRef(null);

  useEffect(() => {
    if (!rowsRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setRowsVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    obs.observe(rowsRef.current);
    return () => obs.disconnect();
  }, []);

  const row1 = GALLERY_PHOTOS.filter((p) => p.row === 1);
  const row2 = GALLERY_PHOTOS.filter((p) => p.row === 2);
  const row1Doubled = [...row1, ...row1];
  const row2Doubled = [...row2, ...row2];

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % GALLERY_PHOTOS.length);
      if (e.key === 'ArrowLeft')
        setActiveIdx((i) => (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIdx]);

  const activePhoto = activeIdx !== null ? GALLERY_PHOTOS[activeIdx] : null;

  const openPhoto = (photo) => {
    const idx = GALLERY_PHOTOS.findIndex((p) => p.id === photo.id);
    setActiveIdx(idx >= 0 ? idx : 0);
  };

  return (
    <div className="bg-cream text-espresso pt-28 sm:pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Photo Gallery
          </p>
          <RevealLines
            as="h1"
            immediate
            lines={['Light, stoneware,', 'and daily pours.']}
            className="font-display text-5xl sm:text-6xl font-bold leading-[1.02] tracking-tight"
          />
          <p className="text-base text-muted leading-relaxed">
            Click any photograph to view it full-screen. Use arrow keys and Escape to navigate.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 h-9 px-3.5 rounded-[8px] border hairline-strong bg-card hover:bg-cream-elevated text-[13px] font-medium text-espresso transition-colors duration-150 cursor-pointer self-start sm:self-auto"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span>{paused ? 'Resume rows' : 'Pause rows'}</span>
        </button>
      </section>

      <div
        ref={rowsRef}
        className={`space-y-5 overflow-hidden py-4 border-y hairline bg-card ${
          paused || !rowsVisible ? 'gallery-paused' : ''
        }`}
      >
        <div className="gallery-row-left gap-4 pl-4">
          {row1Doubled.map((photo, idx) => (
            <button
              key={`r1-${photo.id}-${idx}`}
              type="button"
              onClick={() => openPhoto(photo)}
              className={`group ${photo.aspect} shrink-0 rounded-[10px] overflow-hidden bg-cream-elevated border hairline cursor-pointer`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        <div className="gallery-row-right gap-4 pl-4">
          {row2Doubled.map((photo, idx) => (
            <button
              key={`r2-${photo.id}-${idx}`}
              type="button"
              onClick={() => openPhoto(photo)}
              className={`group ${photo.aspect} shrink-0 rounded-[10px] overflow-hidden bg-cream-elevated border hairline cursor-pointer`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Contact sheet grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-16">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-[18px] font-medium text-espresso">All photographs</h2>
          <span className="font-mono text-[12px] text-muted tabular-nums">
            {GALLERY_PHOTOS.length} frames
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group text-left rounded-[14px] bg-card border hairline p-3 cursor-pointer"
            >
              <div className="aspect-[4/3] rounded-[10px] overflow-hidden bg-cream-elevated">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-1 pt-3 pb-1">
                <h3 className="text-[15px] font-medium text-espresso">{photo.title}</h3>
                <p className="text-[12px] text-muted mt-0.5 line-clamp-1">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-[105] flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setActiveIdx(null)}
              className="fixed inset-0 bg-[#12110f]/92"
            />

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="relative z-10 max-w-5xl w-full space-y-4"
            >
              <div className="relative w-full rounded-[12px] overflow-hidden border hairline-dark bg-[#161513]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="w-full max-h-[76vh] object-contain mx-auto"
                />
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close photograph"
                  className="absolute top-3 right-3 w-9 h-9 rounded-[8px] bg-[#161513]/85 text-ink-light border hairline-dark flex items-center justify-center hover:bg-[#262421] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 text-ink-light">
                <div>
                  <p className="font-mono text-[11px] text-[#a8a095] tabular-nums mb-0.5">
                    {activeIdx + 1} / {GALLERY_PHOTOS.length}
                  </p>
                  <h3 className="text-[16px] font-medium">{activePhoto.title}</h3>
                  <p className="text-[13px] text-[#b2aa9e] mt-0.5">{activePhoto.caption}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx((i) => (i - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                    }
                    aria-label="Previous photo"
                    className="w-9 h-9 rounded-[8px] border hairline-dark hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <CaretLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => (i + 1) % GALLERY_PHOTOS.length)}
                    aria-label="Next photo"
                    className="w-9 h-9 rounded-[8px] border hairline-dark hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <CaretRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
