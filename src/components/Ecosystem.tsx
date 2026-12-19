import { useState } from 'react';
import { SYSTEM_PINS } from '../data/catalog';

export function Ecosystem() {
  const [activeId, setActiveId] = useState(SYSTEM_PINS[0].id);

  return (
    <section id="system" aria-label="Modular system" className="pb-[var(--band-md)]">
      <div className="frame">
        <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] uppercase">
          System
        </h2>

        <div data-parallax="view" className="px-stage-window relative mt-[var(--space-6)] overflow-hidden bg-strong">
          <div className="px-stage">
            <img
              src="/images/ecosystem-desk.jpg"
              alt="Modular walnut desk shelf with MagSafe wireless charging tray, CNC aluminum shelf legs, and under-desk cable canal"
              width={2048}
              height={1152}
              className="aspect-[16/9] h-full w-full object-cover"
            />

            {SYSTEM_PINS.map((pin, index) => {
              const active = pin.id === activeId;
              return (
                <div
                  key={pin.id}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${active ? 'z-20' : 'z-10'}`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(pin.id)}
                    onMouseEnter={() => setActiveId(pin.id)}
                    aria-pressed={active}
                    aria-label={`${index + 1}: ${pin.label}`}
                    className="group relative flex h-11 w-11 items-center justify-center"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center border text-xs font-semibold tabular-nums transition-colors duration-instant ${
                        active
                          ? 'border-line bg-accent text-inverse'
                          : 'border-inverse bg-ink text-inverse group-hover:border-line group-hover:bg-strong group-hover:text-ink'
                      }`}
                    >
                      {index + 1}
                    </span>

                    <span
                      className={`pointer-events-none absolute hidden items-center border border-line px-[var(--space-2)] py-[var(--space-1)] text-xs font-semibold tracking-[0.04em] whitespace-nowrap uppercase transition-colors duration-instant lg:inline-flex ${
                        pin.side === 'right' ? 'left-full' : 'right-full'
                      } ${active ? 'bg-accent text-inverse' : 'bg-canvas text-ink group-hover:bg-strong'}`}
                    >
                      {pin.label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-3)] md:grid-cols-3">
          {SYSTEM_PINS.map((pin, index) => {
            const active = pin.id === activeId;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setActiveId(pin.id)}
                onMouseEnter={() => setActiveId(pin.id)}
                aria-pressed={active}
                className={`border-t p-[var(--space-3)] text-left transition-colors duration-instant ${
                  active
                    ? 'border-compound bg-strong ring-1 ring-accent'
                    : 'border-t-line-subtle bg-transparent hover:border-t-line hover:bg-strong/60'
                }`}
              >
                <div className="flex items-baseline gap-[var(--space-2)]">
                  <span className="text-xs font-semibold tabular-nums text-muted">
                    0{index + 1}
                  </span>
                  <h3 className="text-sm font-medium tracking-[0.02em] uppercase">
                    {pin.label}
                  </h3>
                </div>
                <p className="mt-[var(--space-1)] pl-[calc(var(--space-3)+2px)] text-sm text-muted">
                  {pin.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
