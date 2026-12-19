import { ArrowUpRight, Leaf, Play, RotateCcw, ShieldCheck, Star } from 'lucide-react';
import { PRESS, STORIES } from '../data/catalog';
import { scrollToTop } from '../lib/scroll';

export function Hero({ onOpenFilm }: { onOpenFilm: () => void }) {
  return (
    <section
      aria-label="Sonder Form"
      data-parallax="hero"
      onFocus={(event) => {
        if (
          window.scrollY > 0 &&
          event.target instanceof HTMLElement &&
          event.target.matches(':focus-visible')
        ) {
          scrollToTop();
        }
      }}
      className="hero-curtain on-dark relative h-[calc(100svh-56px)] min-h-[420px] max-h-[820px] w-full overflow-hidden bg-base"
    >
      <div className="px-hero-media h-full w-full">
        <img
          src="/images/hero-dark-desk.jpg"
          alt="Dark smoked walnut workspace alcove with a stone desk, display, keyboard, walnut shelf, and MagSafe dock"
          width={2048}
          height={1152}
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="px-hero-veil pointer-events-none absolute inset-0 bg-base opacity-0" />

      <div className="absolute inset-0 z-10">
        <div className="frame px-hero-copy flex h-full flex-col justify-between py-[var(--space-4)] sm:py-[var(--space-7)]">
          <div>
          <h1 className="hero-headline max-w-[70%] pr-[var(--space-2)] leading-[0.98] font-medium tracking-[-0.025em] text-inverse uppercase">
            Modular
            <br />
            desk
            <br />
            systems.
          </h1>
          <p className="mt-[var(--space-2)] max-w-[70%] text-sm font-medium text-inverse">A modular workspace, made to last.</p>
          </div>

          <div className="flex flex-wrap items-center gap-[var(--space-2)] text-inverse">
            <a href="#objects" className="btn btn-primary">
              Shop The System
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenFilm}
              aria-label="Play product film"
              className="link-line"
            >
              <Play className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
              Watch Film
            </button>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="wordmark-vertical px-hero-wordmark pointer-events-none absolute right-[var(--space-2)] bottom-[var(--space-3)] sm:right-[var(--space-4)]"
        >
          sonder
        </span>
      </div>
    </section>
  );
}

export function Stories() {
  return (
    <section id="stories" aria-label="Customer stories" className="pb-[var(--band-md)]">
      <div className="frame">
        <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] uppercase">
          Stories
        </h2>

        <div className="mt-[var(--space-6)] grid grid-cols-1 gap-x-[var(--space-3)] gap-y-[var(--space-8)] md:grid-cols-3">
          {STORIES.map((story, index) => (
            <div key={story.id} data-parallax="view" className="flex">
              <figure
                className={`group flex flex-1 flex-col justify-between ${index === 1 ? 'px-col-mid' : ''}`}
              >
                <div>
                  <div className="relative aspect-square overflow-hidden bg-strong">
                    <div className="px-frame px-frame-sm">
                      <img
                        src={story.image}
                        alt={story.alt}
                        width={1024}
                        height={1024}
                        className="h-full w-full object-cover transition-transform duration-instant group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <blockquote className="mt-[var(--space-3)] text-sm text-ink">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-[var(--space-2)] flex items-center justify-between gap-[var(--space-2)] border-t border-line-subtle pt-[var(--space-2)] text-xs text-muted">
                  <span>
                    {story.author}, {story.city}
                  </span>
                  <span className="flex items-center gap-0.5 text-ink" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} className="h-2.5 w-2.5 fill-current" strokeWidth={1.5} aria-hidden="true" />
                    ))}
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PRESS_STYLE: Record<(typeof PRESS)[number], string> = {
  WIRED: 'text-md font-semibold tracking-[0.26em] uppercase',
  'Fast Company': 'text-md font-semibold tracking-[-0.02em] uppercase',
  'Wallpaper*': 'text-md font-semibold tracking-[-0.03em]',
  GQ: 'text-lg font-extrabold tracking-[0.04em] uppercase',
  TechCrunch: 'text-md font-bold tracking-[-0.04em]',
};

export function PressRow() {
  return (
    <section aria-label="Press" className="pb-[var(--band-sm)]">
      <div className="frame">
        <ul className="grid grid-cols-2 items-center gap-[var(--space-4)] border-t border-line-subtle py-[var(--space-7)] text-center sm:grid-cols-3 lg:grid-cols-5">
          {PRESS.map((name) => (
            <li key={name} className={PRESS_STYLE[name]}>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const TERMS = [
  { icon: Leaf, text: 'Free carbon-neutral shipping ($150+)' },
  { icon: RotateCcw, text: '30-day home trial' },
  { icon: ShieldCheck, text: 'Lifetime warranty' },
];

export function Guarantees() {
  return (
    <section id="guarantees" aria-label="Guarantees" className="pb-[var(--band-sm)]">
      <div className="frame">
        <ul className="grid grid-cols-1 border-y border-line-subtle md:grid-cols-3 md:divide-x md:divide-line-subtle">
          {TERMS.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-[var(--space-2)] py-[var(--space-3)] text-sm md:justify-center md:px-[var(--space-4)]"
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STATS = [
  { value: '100%', label: 'FSC timber' },
  { value: 'Lifetime', label: 'Warranty' },
  { value: 'Zero', label: 'Plastic packaging' },
];

export function Materials({ onOpenSearch }: { onOpenSearch: () => void }) {
  return (
    <section id="craft" aria-label="Materials" data-parallax="view" className="w-full overflow-hidden bg-base">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[340px] overflow-hidden bg-strong lg:min-h-[540px]">
          <div className="px-frame px-frame-lg">
            <img
              src="/images/craftsmanship-detail.jpg"
              alt="Oiled American walnut wood grain joined flush to a CNC-milled charcoal aluminum leg bracket"
              width={1376}
              height={1712}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="on-dark flex flex-col justify-between bg-base p-[var(--space-4)] text-inverse sm:p-[var(--space-7)] lg:p-[var(--band-sm)]">
          <div className="flex justify-end">
            <button type="button" onClick={onOpenSearch} className="link-line text-inverse">
              All objects
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className="px-copy mt-[var(--band-sm)]">
            <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] uppercase">
              Materials
            </h2>
            <p className="mt-[var(--space-2)] max-w-[420px] text-sm text-inverse-muted">
              FSC-certified American walnut hand-finished with natural oil,
              joined to CNC-milled 6061-T6 aluminum.
            </p>

            <dl className="mt-[var(--space-7)] grid grid-cols-3 gap-[var(--space-3)] border-t border-line-inverse pt-[var(--space-4)]">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs font-medium tracking-[0.04em] text-inverse-muted uppercase">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 inline-flex bg-strong px-[var(--space-1)] text-md font-semibold text-highlight">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
