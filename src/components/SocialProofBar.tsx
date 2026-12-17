import { Reveal } from './Reveal';

export function SocialProofBar() {
  return (
    <section
      aria-label="Press mentions"
      className="border-y border-border bg-canvas py-10 sm:py-12"
    >
      <div className="container-sf">
        <Reveal>
          <p className="text-center text-[11px] font-semibold tracking-[0.18em] text-muted uppercase sm:text-[12px]">
            FEATURED IN LEADING WORKSPACES
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-ink/55 sm:gap-x-14 lg:justify-between lg:px-6">
            <li className="transition-colors duration-200 hover:text-ink">
              <span className="font-sans text-[18px] font-semibold tracking-[0.3em] uppercase select-none sm:text-[20px]">
                WIRED
              </span>
            </li>
            <li className="transition-colors duration-200 hover:text-ink">
              <span className="font-editorial text-[20px] font-medium tracking-[-0.015em] uppercase select-none sm:text-[22px]">
                Fast Company
              </span>
            </li>
            <li className="transition-colors duration-200 hover:text-ink">
              <span className="font-sans text-[20px] font-semibold tracking-[-0.03em] select-none sm:text-[22px]">
                Wallpaper<span className="text-walnut/80">*</span>
              </span>
            </li>
            <li className="transition-colors duration-200 hover:text-ink">
              <span className="font-sans text-[23px] font-extrabold tracking-[0.05em] uppercase select-none sm:text-[26px]">
                GQ
              </span>
            </li>
            <li className="transition-colors duration-200 hover:text-ink">
              <span className="font-sans text-[19px] font-bold tracking-[-0.035em] select-none sm:text-[21px]">
                TechCrunch
              </span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
