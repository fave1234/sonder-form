import { useState } from 'react';
import { ECOSYSTEM_PINS } from '../data/catalog';
import { Reveal } from './Reveal';

export function ModularEcosystem() {
  const [activeId, setActiveId] = useState<string>(ECOSYSTEM_PINS[0].id);

  return (
    <section
      id="ecosystem"
      className="bg-canvas pb-[var(--space-section-md)] lg:pb-[var(--space-section-lg)]"
    >
      <div className="sf-frame">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-[var(--space-3)] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] text-primary uppercase">
                One foundation.
                <br />
                Infinite configurations.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-7">
              <p className="text-sm leading-[19.6px] text-muted-ink">
                Magnetic mounts and slide-lock aluminum rails let you adapt your
                desk to how you work.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80} className="mt-[var(--space-6)]">
          {/* Full-width 16:9 sharp-edged diagram */}
          <div className="relative overflow-hidden bg-strong">
            <img
              src="/images/ecosystem-desk.jpg"
              alt="Sonder Form modular American walnut desk shelf ecosystem highlighting the MagSafe Wireless Charging Tray, CNC-Machined Aluminum Shelf Legs, and Integrated Under-Desk Cable Canal"
              width={2048}
              height={1152}
              className="aspect-[16/9] w-full object-cover"
            />

            {/* Sharp square architectural callout pins */}
            {ECOSYSTEM_PINS.map((pin) => {
              const isActive = pin.id === activeId;
              const isRight = pin.labelPlacement === 'right';

              return (
                <div
                  key={pin.id}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isActive ? 'z-20' : 'z-10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(pin.id)}
                    onMouseEnter={() => setActiveId(pin.id)}
                    aria-pressed={isActive}
                    aria-label={`${pin.index}: ${pin.label}`}
                    className="group relative flex h-11 w-11 items-center justify-center"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center border text-xs font-semibold tabular-nums transition-colors duration-instant ${
                        isActive
                          ? 'border-line bg-accent text-primary'
                          : 'border-secondary bg-primary text-secondary group-hover:border-line group-hover:bg-accent group-hover:text-primary'
                      }`}
                    >
                      {pin.index.replace(/^0/, '')}
                    </span>

                    {/* Flat architectural label flag on desktop */}
                    <span
                      className={`pointer-events-none absolute hidden items-center gap-[var(--space-1)] border px-[var(--space-2)] py-[var(--space-1)] text-left text-xs font-semibold tracking-[0.04em] whitespace-nowrap uppercase transition-colors duration-instant lg:inline-flex ${
                        isRight ? 'left-full' : 'right-full'
                      } ${
                        isActive
                          ? 'border-line bg-accent text-primary'
                          : 'border-line bg-canvas text-primary group-hover:bg-accent'
                      }`}
                    >
                      <span className="tabular-nums">{pin.index}</span>
                      <span>{pin.label}</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Synchronized 3-column architectural module strip */}
          <div className="mt-[var(--space-3)] grid grid-cols-1 gap-[var(--space-3)] md:grid-cols-3">
            {ECOSYSTEM_PINS.map((pin) => {
              const isActive = pin.id === activeId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActiveId(pin.id)}
                  onMouseEnter={() => setActiveId(pin.id)}
                  aria-pressed={isActive}
                  className={`flex min-h-11 flex-col justify-between border-t px-[var(--space-3)] py-[var(--space-3)] text-left transition-colors duration-instant ${
                    isActive
                      ? 'sf-border-compound border-t-line bg-strong'
                      : 'border-t-line-subtle bg-transparent hover:border-t-line hover:bg-strong/60'
                  }`}
                >
                  <div>
                    <h3 className="text-sm leading-[19.6px] font-medium tracking-[0.02em] text-primary uppercase">
                      {pin.label}
                    </h3>
                    <p className="mt-[var(--space-1)] text-sm leading-[19.6px] text-muted-ink">
                      {pin.detail}
                    </p>
                  </div>

                  <div className="mt-[var(--space-3)] flex flex-wrap items-center justify-between gap-[var(--space-2)]">
                    <div className="flex items-center gap-[var(--space-1)]">
                      <span className={isActive ? 'sf-tag sf-tag-accent' : 'sf-tag sf-tag-dark'}>
                        {pin.primaryTag}
                      </span>
                      <span className="sf-tag sf-tag-neutral">
                        {pin.secondaryTag}
                      </span>
                    </div>
                    <span className="text-xs font-medium tracking-[0.04em] text-muted-ink uppercase tabular-nums">
                      Module {pin.index}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
