import { Play } from 'lucide-react';

interface HeroProps {
  onWatchFilm: () => void;
}

export function Hero({ onWatchFilm }: HeroProps) {
  return (
    <section id="top" className="bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="container-sf">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Editorial copy */}
          <div className="lg:col-span-6 lg:pr-10">
            <p className="mb-5 text-[12px] font-semibold tracking-[0.16em] text-walnut uppercase">
              NEW RELEASE — THE APEX COLLECTION
            </p>

            <h1 className="font-editorial text-[38px] leading-[1.08] font-semibold tracking-[-0.025em] text-ink sm:text-[48px] lg:text-[56px] lg:leading-[1.06]">
              Engineered for deep focus. Built from natural walnut.
            </h1>

            <p className="mt-6 max-w-[490px] text-[16px] leading-[1.65] text-muted">
              A precision-machined modular desk ecosystem designed to organize
              your tools and elevate your daily workflow.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
              <a
                href="#bestsellers"
                className="inline-flex min-h-12 items-center justify-center rounded-[4px] bg-forest px-7 py-3.5 text-[14px] font-semibold tracking-[0.03em] text-white transition-all duration-200 hover:bg-forest-hover active:scale-[0.99]"
              >
                Shop The System
              </a>

              <button
                type="button"
                onClick={onWatchFilm}
                className="group inline-flex min-h-12 items-center gap-3 rounded-[4px] px-1 text-[14px] font-semibold tracking-[0.02em] text-ink transition-colors duration-200 hover:text-walnut"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 bg-surface transition-all duration-200 group-hover:border-walnut group-hover:bg-walnut group-hover:text-white">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                </span>
                <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-walnut/60">
                  Watch Product Film
                </span>
              </button>
            </div>
          </div>

          {/* Right column: Hero desk photograph */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[8px] border border-border/80 bg-studio shadow-[0_18px_48px_rgba(27,26,23,0.06)]">
              <img
                src="/images/hero-desk.jpg"
                alt="Sunlit minimalist desk setup featuring the Sonder Form modular American walnut desk shelf, curved ultrawide monitor, compact mechanical keyboard on a wool and leather desk mat, and MagSafe dock"
                width={1776}
                height={1328}
                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
