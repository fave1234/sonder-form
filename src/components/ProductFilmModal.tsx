import { useEffect, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { FILM_CHAPTERS } from '../data/catalog';

interface ProductFilmModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProductFilmModal({ open, onClose }: ProductFilmModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open) {
      setChapterIndex(0);
      setPlaying(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = window.setInterval(() => {
      setChapterIndex((prev) => (prev + 1) % FILM_CHAPTERS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  if (!open) return null;

  const chapter = FILM_CHAPTERS[chapterIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-[var(--space-3)] sm:p-[var(--space-4)]"
      role="dialog"
      aria-modal="true"
      aria-label="The Apex Collection product film"
    >
      <div
        className="sf-backdrop animate-fade-in fixed inset-0"
        onClick={onClose}
      />

      <div className="sf-surface-dark animate-scale-in relative w-full max-w-[980px] overflow-hidden border border-line-dark bg-base text-secondary">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-line-dark px-[var(--space-4)] py-[var(--space-2)]">
          <div className="flex items-center gap-[var(--space-2)] text-xs uppercase">
            <span className="font-semibold tracking-[0.1em] text-accent">
              Studio Film · 01:35
            </span>
            <span aria-hidden="true" className="text-line-dark">/</span>
            <span className="tracking-[0.04em] text-dark-muted">
              The Apex Collection
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product film"
            className="-mr-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center text-secondary transition-colors duration-instant hover:bg-accent hover:text-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Visual frame */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-base">
          <img
            key={chapter.id}
            src={chapter.image}
            alt={chapter.title}
            className={`h-full w-full object-cover ${
              playing ? 'animate-ken-burns' : ''
            }`}
          />
          <div aria-hidden="true" className="sf-hero-scrim pointer-events-none absolute inset-0" />

          {/* Caption overlay */}
          <div className="absolute inset-x-0 bottom-0 p-[var(--space-4)] sm:p-[var(--space-7)]">
            <p className="text-xs font-semibold tracking-[0.1em] text-accent uppercase tabular-nums">
              Chapter {chapter.number} · {chapter.durationSec}
            </p>
            <h2 className="mt-[var(--space-1)] text-lg font-medium tracking-[-0.015em] text-secondary uppercase sm:text-[32px]">
              {chapter.title}
            </h2>
            <p className="mt-[var(--space-1)] max-w-[540px] text-sm leading-[19.6px] text-dark-muted">
              {chapter.caption}
            </p>
          </div>
        </div>

        {/* Chapter controls */}
        <div className="flex flex-col gap-[var(--space-3)] border-t border-line-dark px-[var(--space-4)] py-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="sf-btn sf-btn-inverse shrink-0"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Pause Reel</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} aria-hidden="true" />
                <span>Play Reel</span>
              </>
            )}
          </button>

          <div className="grid flex-1 grid-cols-2 gap-[var(--space-2)] sm:max-w-[620px] sm:grid-cols-4">
            {FILM_CHAPTERS.map((item, idx) => {
              const active = idx === chapterIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setChapterIndex(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`min-h-11 border-t pt-[var(--space-1)] text-left transition-colors duration-instant ${
                    active
                      ? 'border-accent text-secondary'
                      : 'border-line-dark text-dark-muted hover:border-secondary hover:text-secondary'
                  }`}
                >
                  <span className="block truncate text-xs font-medium tracking-[0.02em] uppercase">
                    {item.number} {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
