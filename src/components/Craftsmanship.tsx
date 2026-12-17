import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface CraftsmanshipProps {
  onOpenCatalog: () => void;
}

const STATS = [
  {
    lead: '100%',
    rest: 'FSC-Certified Timber',
  },
  {
    lead: 'Lifetime',
    rest: 'Structural Warranty',
  },
  {
    lead: 'Zero',
    rest: 'Plastic Packaging',
  },
];

export function Craftsmanship({ onOpenCatalog }: CraftsmanshipProps) {
  return (
    <section
      id="craftsmanship"
      aria-label="Materials and craftsmanship"
      className="w-full bg-base"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left 50%: Full-bleed macro walnut & milled aluminum photograph */}
        <div className="min-h-[360px] overflow-hidden bg-strong lg:min-h-[560px]">
          <img
            src="/images/craftsmanship-detail.jpg"
            alt="Macro close-up of oiled American walnut wood grain joined flush to a precision CNC-milled charcoal anodized aluminum leg bracket"
            width={1376}
            height={1712}
            className="h-full w-full object-cover object-center transition-transform duration-instant hover:scale-[1.02]"
          />
        </div>

        {/* Right 50%: Stark black architectural slab (Format Furniture 50/50 dark split) */}
        <div className="sf-surface-dark flex flex-col justify-between bg-base p-[var(--space-4)] text-secondary sm:p-[var(--space-7)] lg:p-[calc(var(--space-8)*2)]">
          {/* Top action row with diagonal arrow */}
          <button
            type="button"
            onClick={onOpenCatalog}
            className="group flex min-h-11 w-full items-center justify-between border-b border-line-dark pb-[var(--space-2)] text-left transition-colors duration-instant hover:border-accent hover:text-accent"
          >
            <span className="text-xs font-semibold tracking-[0.08em] text-dark-muted uppercase transition-colors duration-instant group-hover:text-accent">
              Browse Full Specification
            </span>
            <ArrowUpRight
              className="h-5 w-5 text-secondary transition-transform duration-instant group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </button>

          {/* Editorial copy & stat badges */}
          <Reveal className="mt-[var(--space-section-sm)]">
            <h2 className="max-w-[380px] text-lg leading-[1.12] font-medium tracking-[-0.015em] text-secondary uppercase">
              Materials that age with dignity.
            </h2>

            <p className="mt-[var(--space-3)] max-w-[440px] text-sm leading-[19.6px] text-dark-muted">
              Every piece begins with American Walnut harvested from certified
              sustainable forests, hand-finished with natural oils to highlight
              individual grain patterns. Paired with solid 6061-T6 aluminum
              milled to sub-millimeter tolerances, each surface deepens quietly
              in patina over years of focused work.
            </p>

            {/* Three stat badges */}
            <div className="mt-[var(--space-8)] grid grid-cols-1 gap-[var(--space-4)] border-t border-line-dark pt-[var(--space-4)] sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.rest}>
                  <p>
                    <span className="block text-md leading-tight font-medium tracking-[-0.01em] text-accent">
                      {stat.lead}
                    </span>{' '}
                    <span className="mt-[var(--space-1)] block text-xs font-medium tracking-[0.04em] text-dark-muted uppercase">
                      {stat.rest}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
