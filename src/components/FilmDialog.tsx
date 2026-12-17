import { useCallback, useEffect, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { FILM_FRAMES } from '../data/catalog';
import { Dialog } from './Dialog';

interface FilmDialogProps {
  open: boolean;
  onClose: () => void;
}

export function FilmDialog({ open, onClose }: FilmDialogProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open || !playing) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % FILM_FRAMES.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [open, playing]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === ' ') {
      event.preventDefault();
      setPlaying((p) => !p);
    }
  }, []);

  const frame = FILM_FRAMES[index];

  return (
    <Dialog open={open} dark label="Product film" onClose={onClose} onKeyDown={handleKeyDown}>
      <div className="relative w-[min(960px,100%)] overflow-hidden border border-line-inverse bg-base text-inverse">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close film"
          className="absolute top-[var(--space-2)] right-[var(--space-2)] z-10 inline-flex min-h-11 min-w-11 items-center justify-center border border-line-inverse bg-base text-inverse hover:bg-accent hover:text-ink"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-base">
          <img
            key={frame.title}
            src={frame.image}
            alt={frame.title}
            className={`h-full w-full object-cover ${playing ? 'animate-ken-burns' : ''}`}
          />
        </div>

        <div className="flex flex-col gap-[var(--space-3)] border-t border-line-inverse p-[var(--space-3)] sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause' : 'Play'}
            className="btn btn-inverse shrink-0"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} aria-hidden="true" />
                Play
              </>
            )}
          </button>

          <div className="grid flex-1 grid-cols-2 gap-[var(--space-2)] sm:max-w-[560px] sm:grid-cols-4">
            {FILM_FRAMES.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={active ? 'step' : undefined}
                  className={`min-h-11 border-t pt-[var(--space-1)] text-left text-xs font-medium uppercase transition-colors duration-instant ${
                    active
                      ? 'border-accent text-inverse'
                      : 'border-line-inverse text-inverse-muted hover:border-inverse hover:text-inverse'
                  }`}
                >
                  0{i + 1} {item.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Dialog>
  );
}
