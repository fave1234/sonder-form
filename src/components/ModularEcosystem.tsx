import { useState } from 'react';
import { ECOSYSTEM_PINS } from '../data/catalog';
import { Reveal } from './Reveal';

export function ModularEcosystem() {
  const [activeId, setActiveId] = useState<string>(ECOSYSTEM_PINS[0].id);

  return (
    <section id="ecosystem" className="bg-canvas py-20 sm:py-24 lg:py-28">
      <div className="container-sf">
        <Reveal>
          <div className="mx-auto max-w-[620px] text-center">
            <h2 className="font-editorial text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[40px] lg:leading-[1.14]">
              One foundation. Infinite configurations.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-muted">
              Magnetic mounts and slide-lock aluminum rails let you adapt your
              desk to how you work.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100} className="mt-12 sm:mt-14">
          {/* Interactive annotated studio image */}
          <div className="relative overflow-hidden rounded-[8px] border border-border bg-studio shadow-[0_14px_40px_rgba(27,26,23,0.05)]">
            <img
              src="/images/ecosystem-desk.jpg"
              alt="Sonder Form modular American walnut desk shelf ecosystem highlighting the MagSafe Wireless Charging Tray, CNC-Machined Aluminum Shelf Legs, and Integrated Under-Desk Cable Canal"
              width={2048}
              height={1152}
              className="aspect-[16/9] w-full object-cover"
            />

            {/* Callout pins */}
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
                    className="group relative flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-offset-0"
                  >
                    {/* Subtle pulsing halo on active pin */}
                    <span
                      aria-hidden="true"
                      className={`absolute h-7 w-7 rounded-full border border-white/80 ${
                        isActive ? 'animate-pin-pulse bg-walnut/30' : 'opacity-0'
                      }`}
                    />
                    {/* Crisp pin dot */}
                    <span
                      className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[10px] font-semibold shadow-[0_4px_14px_rgba(27,26,23,0.32)] transition-all duration-200 lg:h-5 lg:w-5 ${
                        isActive
                          ? 'scale-110 bg-walnut text-white'
                          : 'bg-forest text-white group-hover:scale-110 group-hover:bg-walnut'
                      }`}
                    >
                      <span className="lg:hidden">{pin.index.replace(/^0/, '')}</span>
                      <span className="hidden h-1.5 w-1.5 rounded-full bg-white lg:block" />
                    </span>

                    {/* Floating label pill (visible on desktop where canvas has ample room) */}
                    <span
                      className={`pointer-events-none absolute hidden items-center gap-2 rounded-[4px] border px-3 py-2 text-left text-[13px] leading-tight font-medium whitespace-nowrap shadow-[0_8px_24px_rgba(27,26,23,0.12)] backdrop-blur-md transition-all duration-200 lg:inline-flex ${
                        isRight ? 'left-full ml-1' : 'right-full mr-1'
                      } ${
                        isActive
                          ? 'border-walnut/60 bg-surface text-ink'
                          : 'border-border/90 bg-surface/92 text-ink/90 group-hover:border-walnut/50 group-hover:bg-surface'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold tracking-[0.06em] ${
                          isActive ? 'text-walnut' : 'text-muted'
                        }`}
                      >
                        {pin.index}
                      </span>
                      <span>{pin.label}</span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Synchronized 3-column architectural spec strip (also ensures full clarity on mobile) */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {ECOSYSTEM_PINS.map((pin) => {
              const isActive = pin.id === activeId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActiveId(pin.id)}
                  onMouseEnter={() => setActiveId(pin.id)}
                  aria-pressed={isActive}
                  className={`flex min-h-11 flex-col rounded-[8px] border p-5 text-left transition-all duration-200 sm:p-6 ${
                    isActive
                      ? 'border-walnut/60 bg-surface shadow-[0_8px_24px_rgba(27,26,23,0.05)]'
                      : 'border-border bg-surface/60 hover:border-ink/20 hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[12px] font-semibold tracking-[0.12em] ${
                        isActive ? 'text-walnut' : 'text-muted'
                      }`}
                    >
                      {pin.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? 'bg-walnut' : 'bg-border'
                      }`}
                    />
                  </div>
                  <h3 className="font-editorial mt-2.5 text-[18px] leading-[1.3] font-medium text-ink">
                    {pin.label}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-medium text-walnut">
                    {pin.spec}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-muted">
                    {pin.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
