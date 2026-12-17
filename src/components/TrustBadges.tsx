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
    note: 'Test every piece in your own workspace',
  },
  {
    icon: ShieldCheck,
    title: 'Lifetime Warranty',
    note: 'Structural coverage across every setup',
  },
];

export function TrustBadges() {
  return (
    <section
      id="guarantees"
      aria-label="Customer guarantees"
      className="bg-canvas pb-[var(--space-section-sm)]"
    >
      <div className="sf-frame">
        <Reveal>
          <div className="grid grid-cols-1 border-y border-line-subtle md:grid-cols-3 md:divide-x md:divide-line-subtle">
            {TRUST_ITEMS.map(({ icon: Icon, title, note }) => (
              <div
                key={title}
                className="flex items-start gap-[var(--space-3)] py-[var(--space-4)] md:px-[var(--space-4)] md:first:pl-0 md:last:pr-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-strong text-primary">
                  <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm leading-[19.6px] font-medium tracking-[0.015em] text-primary uppercase">
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-muted-ink">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
