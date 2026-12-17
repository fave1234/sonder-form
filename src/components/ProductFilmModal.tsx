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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="The Apex Collection product film"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-scale-in relative w-full max-w-[960px] overflow-hidden rounded-[8px] border border-white/15 bg-ink text-canvas shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#D8B496] uppercase">
              Studio Film · 01:35
            </span>
            <span aria-hidden="true" className="text-white/25">|</span>
            <span className="text-[13px] text-canvas/80">
              The Apex Collection
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product film"
            className="-mr-1 inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-canvas/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Visual frame */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
          <img
            key={chapter.id}
            src={chapter.image}
            alt={chapter.title}
            className={`h-full w-full object-cover ${
              playing ? 'animate-ken-burns' : ''
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

          {/* Caption overlay */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 sm:p-9">
            <p className="text-[11.5px] font-semibold tracking-[0.18em] text-[#E3C2A6] uppercase">
              Chapter {chapter.number} · {chapter.durationSec}
            </p>
            <h2 className="font-editorial mt-1.5 text-[24px] font-medium text-white sm:text-[32px]">
              {chapter.title}
            </h2>
            <p className="mt-2 max-w-[560px] text-[14px] leading-[1.6] text-canvas/85 sm:text-[15.5px]">
              {chapter.caption}
            </p>
          </div>
        </div>

        {/* Chapter controls */}
        <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border border-white/20 px-4 text-[13px] font-semibold tracking-[0.02em] text-white transition-colors hover:border-white/40 hover:bg-white/10 sm:w-auto"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                <span>Pause Reel</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                <span>Play Reel</span>
              </>
            )}
          </button>

          <div className="grid flex-1 grid-cols-2 gap-2 sm:max-w-[600px] sm:grid-cols-4">
            {FILM_CHAPTERS.map((item, idx) => {
              const active = idx === chapterIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setChapterIndex(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`rounded-[4px] px-2.5 py-2 text-left transition-colors ${
                    active ? 'bg-white/12 text-white' : 'text-canvas/60 hover:text-canvas'
                  }`}
                >
                  <span
                    className={`block h-0.5 w-full rounded-full ${
                      active ? 'bg-[#D8B496]' : 'bg-white/20'
                    }`}
                  />
                  <span className="mt-1.5 block truncate text-[12px] font-medium">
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
