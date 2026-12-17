import { Reveal } from './Reveal';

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

export function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="border-t border-border/70 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="container-sf">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Image left */}
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-[8px] border border-border/80 bg-studio shadow-[0_16px_42px_rgba(27,26,23,0.06)]">
              <img
                src="/images/craftsmanship-detail.jpg"
                alt="Macro close-up of oiled American walnut wood grain joined flush to a precision CNC-milled charcoal anodized aluminum leg bracket"
                width={1376}
                height={1712}
                className="aspect-[4/4.6] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.025]"
              />
            </div>
          </Reveal>

          {/* Copy right */}
          <Reveal delayMs={100} className="lg:col-span-6 lg:pl-12">
            <p className="text-[12px] font-semibold tracking-[0.16em] text-walnut uppercase">
              CRAFTSMANSHIP
            </p>

            <h2 className="font-editorial mt-3 text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[40px] lg:leading-[1.14]">
              Materials that age with dignity.
            </h2>

            <p className="mt-5 max-w-[500px] text-[16px] leading-[1.7] text-muted">
              Every piece begins with American Walnut harvested from certified
              sustainable forests, hand-finished with natural oils to highlight
              individual grain patterns.
            </p>

            <p className="mt-4 max-w-[500px] text-[15px] leading-[1.68] text-muted">
              Paired with solid 6061-T6 aluminum milled to sub-millimeter
              tolerances, each surface deepens quietly in patina over years of
              focused work.
            </p>

            {/* Three stat badges in a row */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div
                  key={stat.rest}
                  className="flex flex-col justify-between rounded-[8px] border border-border bg-surface px-4 py-5 sm:px-5"
                >
                  <p className="text-[14px] leading-[1.45] text-ink">
                    <span className="font-editorial block text-[26px] leading-[1.15] font-medium tracking-[-0.015em] text-forest">
                      {stat.lead}
                    </span>{' '}
                    <span className="mt-2 block text-[13.5px] font-medium leading-[1.35] text-muted">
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
