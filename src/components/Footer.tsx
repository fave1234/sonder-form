import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

interface FooterProps {
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

export function Footer({ onOpenSearch, onOpenAccount }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'subscribed'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('subscribed');
      setEmail('');
    }, 300);
  };

  return (
    <footer
      id="footer"
      className="relative w-full overflow-hidden bg-strong text-primary"
    >
      {/* Top architectural row with flush top-right acid-lime corner tile */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
        <div className="sf-frame flex-1 pt-[var(--space-6)] pb-[var(--space-4)] lg:pt-[var(--space-7)] lg:pr-[var(--space-7)]">
          <div className="grid grid-cols-1 gap-[var(--space-7)] md:grid-cols-12">
            {/* Left stacked tagline statement */}
            <div className="md:col-span-3">
              <p className="text-lg leading-[1.05] font-medium tracking-[-0.02em] text-primary uppercase">
                Engineered
                <br />
                for focus.
                <br />
                Designed
                <br />
                for life.
              </p>
            </div>

            {/* Shop column */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.08em] text-muted-ink uppercase">
                Shop
              </h3>
              <ul className="mt-[var(--space-2)] space-y-1 text-sm">
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    The Apex Desk Shelf
                  </a>
                </li>
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    Ergonomic Monitor Arm
                  </a>
                </li>
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    Wool &amp; Leather Mat
                  </a>
                </li>
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    MagSafe Dock
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="inline-block py-0.5 text-left text-primary transition-colors duration-instant hover:bg-accent"
                  >
                    Complete System
                  </button>
                </li>
              </ul>
            </div>

            {/* Company column */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.08em] text-muted-ink uppercase">
                Company
              </h3>
              <ul className="mt-[var(--space-2)] space-y-1 text-sm">
                <li>
                  <a href="#craftsmanship" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    About Sonder Form
                  </a>
                </li>
                <li>
                  <a href="#ecosystem" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    Modular System
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    Sonder Stories
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    <span>Pinterest</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Support column */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.08em] text-muted-ink uppercase">
                Support
              </h3>
              <ul className="mt-[var(--space-2)] space-y-1 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={onOpenAccount}
                    className="inline-block py-0.5 text-left text-primary transition-colors duration-instant hover:bg-accent"
                  >
                    Track an Order
                  </button>
                </li>
                <li>
                  <a href="#guarantees" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    Shipping &amp; Trial
                  </a>
                </li>
                <li>
                  <a href="#guarantees" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    Lifetime Warranty
                  </a>
                </li>
                <li>
                  <a href="mailto:studio@sonderform.com" className="inline-block py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    studio@sonderform.com
                  </a>
                </li>
                <li>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-0.5 text-primary transition-colors duration-instant hover:bg-accent">
                    <span>YouTube</span>
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Studio ledger newsletter */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.08em] text-muted-ink uppercase">
                Studio Ledger
              </h3>
              <p className="mt-[var(--space-2)] text-sm leading-[19.6px] text-primary">
                Join the studio ledger for product releases and architectural
                desk tours.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-[var(--space-3)] space-y-[var(--space-2)]">
                <div>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    disabled={status === 'loading'}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="you@studio.com"
                    autoComplete="email"
                    aria-invalid={status === 'error'}
                    aria-describedby="newsletter-feedback"
                    className="sf-input"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  data-loading={status === 'loading'}
                  className="sf-btn sf-btn-primary w-full justify-between"
                >
                  <span>{status === 'loading' ? 'Subscribing...' : 'Subscribe'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </form>

              <div
                id="newsletter-feedback"
                aria-live="polite"
                className="mt-[var(--space-2)] min-h-[20px] text-xs"
              >
                {status === 'error' && (
                  <p className="font-medium text-error">
                    Enter a valid email address to subscribe.
                  </p>
                )}
                {status === 'subscribed' && (
                  <p className="inline-flex items-center gap-[var(--space-1)] bg-accent px-[var(--space-1)] py-0.5 font-semibold text-primary">
                    <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
                    Subscribed to the studio ledger.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Flush top-right electric acid-lime square CTA tile (signature Format Furniture motif) */}
        <button
          type="button"
          onClick={onOpenAccount}
          className="group flex min-h-[112px] w-full shrink-0 flex-row items-center justify-between bg-accent p-[var(--space-4)] text-left text-primary transition-colors duration-instant hover:bg-primary hover:text-accent active:bg-base active:text-secondary lg:h-[168px] lg:w-[168px] lg:flex-col lg:items-stretch lg:justify-between lg:p-[var(--space-3)]"
        >
          <span className="order-2 flex justify-end lg:order-1">
            <ArrowUpRight
              className="h-10 w-10 transition-transform duration-instant group-hover:translate-x-1 group-hover:-translate-y-1 lg:h-14 lg:w-14"
              strokeWidth={1.1}
              aria-hidden="true"
            />
          </span>
          <span className="order-1 text-xs leading-[1.2] font-semibold tracking-[0.08em] uppercase lg:order-2">
            Let&apos;s
            <br className="hidden lg:inline" /> Talk
          </span>
        </button>
      </div>

      {/* Metadata & legal strip */}
      <div className="sf-frame mt-[var(--space-6)] flex flex-wrap items-center justify-between gap-[var(--space-2)] text-xs text-muted-ink">
        <p className="uppercase tracking-[0.04em]">
          &copy; 2026 Sonder Form. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-[var(--space-4)] uppercase tracking-[0.04em]">
          <a href="#top" className="transition-colors duration-instant hover:bg-accent hover:text-primary">
            Privacy
          </a>
          <a href="#top" className="transition-colors duration-instant hover:bg-accent hover:text-primary">
            Terms
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 transition-colors duration-instant hover:bg-accent hover:text-primary">
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Monumental edge-to-edge lowercase wordmark */}
      <div className="sf-frame overflow-hidden pt-[var(--space-4)] pb-[var(--space-2)]">
        <p aria-hidden="true" className="sf-footer-wordmark whitespace-nowrap">
          sonder form
        </p>
      </div>
    </footer>
  );
}
