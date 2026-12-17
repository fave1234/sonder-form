import { useState } from 'react';
import { PRESS_ITEMS } from '../data/catalog';
import { Reveal } from './Reveal';

const LOGO_CLASSES: Record<string, string> = {
  wired: 'text-md font-semibold tracking-[0.28em] uppercase',
  'fast-company': 'text-md font-semibold tracking-[-0.02em] uppercase',
  wallpaper: 'text-md font-semibold tracking-[-0.03em]',
  gq: 'text-lg font-extrabold tracking-[0.04em] uppercase',
  techcrunch: 'text-md font-bold tracking-[-0.04em]',
};

export function SocialProofBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = PRESS_ITEMS[activeIndex];

  return (
    <section
      aria-label="Press mentions"
      className="bg-canvas pb-[var(--space-section-md)]"
    >
      <div className="sf-frame">
        <Reveal>
          {/* Indented asymmetric editorial intro (Format Furniture "We work with the best") */}
          <div className="grid grid-cols-1 gap-[var(--space-4)] lg:grid-cols-12">
            <div className="lg:col-span-3 lg:col-start-3">
              <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] text-primary uppercase">
                Featured in
                <br />
                leading workspaces
              </h2>
            </div>

            <div className="lg:col-span-4 lg:col-start-6">
              <p className="text-sm leading-[19.6px] text-primary">
                We collaborate with certified timber suppliers, precision CNC
                mills, and industrial designers who pour decades of craft into
                every component — recognized by leading design and technology
                publications worldwide.
              </p>
            </div>
          </div>

          {/* Monochrome interactive press logo strip */}
          <div className="mt-[var(--space-section-sm)] grid grid-cols-2 items-center gap-[var(--space-3)] sm:grid-cols-3 lg:grid-cols-5">
            {PRESS_ITEMS.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={active}
                  className={`flex min-h-[56px] items-center justify-center px-[var(--space-2)] transition-colors duration-instant ${
                    active
                      ? 'text-primary'
                      : 'text-muted-ink hover:text-primary'
                  }`}
                >
                  <span className={LOGO_CLASSES[item.id]}>{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Thin hairline progress track */}
          <div className="mt-[var(--space-4)]">
            <div
              aria-hidden="true"
              className="relative h-px w-full overflow-hidden bg-line-subtle"
            >
              <div
                style={{
                  width: `${100 / PRESS_ITEMS.length}%`,
                  transform: `translateX(${activeIndex * 100}%)`,
                }}
                className="h-px bg-line transition-transform duration-instant"
              />
            </div>

            <p
              aria-live="polite"
              className="mt-[var(--space-2)] text-xs font-medium tracking-[0.02em] text-muted-ink"
            >
              <span className="font-semibold text-primary uppercase">
                {activeItem.name}
              </span>{' '}
              — {activeItem.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
