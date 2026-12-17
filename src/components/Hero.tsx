import { ArrowUpRight, Play } from 'lucide-react';

interface HeroProps {
  onWatchFilm: () => void;
}

export function Hero({ onWatchFilm }: HeroProps) {
  return (
    <section
      id="top"
      aria-label="Sonder Form Apex Collection hero"
      className="sf-surface-dark relative h-[calc(100svh-56px)] min-h-[520px] max-h-[820px] w-full overflow-hidden bg-base"
    >
      {/* Full-bleed dark walnut architectural workspace photograph */}
      <img
        src="/images/hero-dark-desk.jpg"
        alt="Dark smoked American walnut architectural workspace alcove featuring a minimalist stone desk, matte black display, compact keyboard, walnut shelf, and MagSafe dock"
        width={2048}
        height={1152}
        className="h-full w-full object-cover object-center"
      />

      {/* Directional contrast scrim for WCAG 2.2 AA readability */}
      <div aria-hidden="true" className="sf-hero-scrim pointer-events-none absolute inset-0" />

      {/* Content overlay */}
      <div className="absolute inset-0 z-10">
        <div className="sf-frame flex h-full flex-col justify-between py-[var(--space-4)] sm:py-[var(--space-6)] lg:py-[var(--space-7)]">
          {/* Top-left: Stacked uppercase display headline */}
          <div className="max-w-[440px] pr-[calc(var(--space-8)*2)]">
            <p className="text-xs font-semibold tracking-[0.12em] text-accent uppercase">
              New Release — The Apex Collection
            </p>
            <h1 className="mt-[var(--space-2)] text-[36px] leading-[0.98] font-medium tracking-[-0.025em] text-secondary uppercase sm:text-[44px] lg:text-xl">
              Engineered
              <br />
              for deep
              <br />
              focus.
            </h1>
          </div>

          {/* Bottom-left: Concise subtitle & primary actions */}
          <div className="max-w-[420px] pr-[calc(var(--space-8)*2)]">
            <p className="text-sm leading-[19.6px] text-dark-muted">
              Built from natural walnut and CNC-milled aluminum. A modular desk
              ecosystem designed to elevate your daily workflow.
            </p>
            <div className="mt-[var(--space-3)] flex flex-wrap items-center gap-x-[var(--space-4)] gap-y-[var(--space-2)]">
              <a
                href="#bestsellers"
                className="sf-link-underline sf-link-underline-dark"
              >
                <span>Shop The System</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onWatchFilm}
                className="sf-link-underline sf-link-underline-dark"
              >
                <Play className="h-3 w-3 fill-current" strokeWidth={1.5} aria-hidden="true" />
                <span>Watch Product Film</span>
              </button>
            </div>
          </div>
        </div>

        {/* Signature right-edge rotated vertical lowercase wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[var(--space-3)] right-[var(--space-2)] bottom-[var(--space-3)] flex items-end sm:right-[var(--space-3)] lg:right-[var(--space-4)]"
        >
          <span className="sf-hero-vertical-wordmark">sonder</span>
        </div>
      </div>
    </section>
  );
}
