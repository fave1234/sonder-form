import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function BrandIntro() {
  return (
    <section
      aria-label="About Sonder Form"
      className="bg-canvas py-[var(--space-section-md)] lg:py-[var(--space-section-lg)]"
    >
      <div className="sf-frame">
        <Reveal>
          <div className="grid grid-cols-1 gap-[var(--space-4)] lg:grid-cols-12 lg:gap-[var(--space-4)]">
            <div className="lg:col-span-3 lg:col-start-3">
              <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] text-primary uppercase">
                We are
                <br />
                Sonder Form
              </h2>
            </div>

            <div className="lg:col-span-4 lg:col-start-6">
              <p className="text-sm leading-[19.6px] text-primary">
                A precision-machined modular desk ecosystem designed to organize
                your tools and elevate your daily workflow. We build workspace
                objects meant to outlive the present — machined from billet
                aluminum and solid American walnut because timeless architecture
                belongs on your desk.
              </p>

              <div className="mt-[var(--space-8)] flex flex-wrap items-center gap-x-[var(--space-5)] gap-y-[var(--space-2)]">
                <a href="#craftsmanship" className="sf-link-underline">
                  <span>About Us</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a href="#ecosystem" className="sf-link-underline">
                  <span>Explore System</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
