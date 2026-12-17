import { Leaf, RotateCcw, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';

const TRUST_ITEMS = [
  {
    icon: Leaf,
    title: 'Fast, Carbon-Neutral Shipping',
    note: 'Complimentary on orders over $150',
  },
  {
    icon: RotateCcw,
    title: '30-Day Risk-Free Trial',
    note: 'Experience it in your own workspace',
  },
  {
    icon: ShieldCheck,
    title: 'Lifetime Warranty',
    note: 'Built to endure across every desk setup',
  },
];

export function TrustBadges() {
  return (
    <section
      id="guarantees"
      aria-label="Customer guarantees"
      className="border-t border-border bg-surface/75 py-12 sm:py-14"
    >
      <div className="container-sf">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
            {TRUST_ITEMS.map(({ icon: Icon, title, note }) => (
              <div
                key={title}
                className="flex flex-col items-center px-6 text-center"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-canvas text-forest">
                  <Icon className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <p className="mt-4 text-[15px] font-semibold tracking-[0.005em] text-ink">
                  {title}
                </p>
                <p className="mt-1 text-[13.5px] text-muted">{note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
