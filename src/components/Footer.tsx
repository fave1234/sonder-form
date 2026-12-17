import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';

interface FooterProps {
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

export function Footer({ onOpenSearch, onOpenAccount }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="border-t border-border bg-footer text-ink">
      <div className="container-sf pt-16 pb-10 sm:pt-20 sm:pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Newsletter & brand */}
          <div className="lg:col-span-5 lg:pr-10">
            <a
              href="#top"
              className="font-editorial inline-block text-[17px] font-medium tracking-[0.22em] text-ink uppercase"
            >
              SONDER FORM
            </a>
            <p className="font-editorial mt-2 text-[14.5px] text-muted italic">
              Engineered for focus. Designed for life.
            </p>

            <p className="mt-6 max-w-[380px] text-[15px] leading-[1.6] text-ink">
              Join the studio ledger for product releases and architectural desk
              tours.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="you@studio.com"
                autoComplete="email"
                aria-invalid={status === 'error'}
                className="min-h-12 flex-1 rounded-[4px] border border-border bg-surface px-4 text-[14px] text-ink placeholder:text-muted/70 transition-colors focus:border-walnut focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[4px] bg-forest px-6 text-[14px] font-semibold tracking-[0.025em] text-white transition-colors duration-200 hover:bg-forest-hover active:scale-[0.99]"
              >
                Subscribe
              </button>
            </form>

            <div aria-live="polite" className="mt-3 min-h-[20px] text-[13px]">
              {status === 'error' && (
                <p className="text-[#8B3A2B]">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'subscribed' && (
                <p className="inline-flex items-center gap-1.5 font-medium text-forest">
                  <Check className="h-4 w-4" strokeWidth={2.2} />
                  Welcome to the studio ledger. Your first dispatch arrives soon.
                </p>
              )}
            </div>
          </div>

          {/* Link columns: Shop / Company / Support */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-6">
            <div>
              <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] text-muted uppercase">
                Shop
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    The Apex Desk Shelf
                  </a>
                </li>
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Ergonomic Monitor Arm
                  </a>
                </li>
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Wool &amp; Leather Desk Mat
                  </a>
                </li>
                <li>
                  <a href="#bestsellers" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    MagSafe Dock
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="inline-block py-0.5 text-left text-ink/85 transition-colors hover:text-walnut"
                  >
                    Complete System ($480)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] text-muted uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <a href="#craftsmanship" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    About Sonder Form
                  </a>
                </li>
                <li>
                  <a href="#craftsmanship" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Materials &amp; Sourcing
                  </a>
                </li>
                <li>
                  <a href="#ecosystem" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Modular Architecture
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Workspace Stories
                  </a>
                </li>
                <li>
                  <a href="#top" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Trade &amp; Teams
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] text-muted uppercase">
                Support
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenAccount}
                    className="inline-block py-0.5 text-left text-ink/85 transition-colors hover:text-walnut"
                  >
                    Track an Order
                  </button>
                </li>
                <li>
                  <a href="#guarantees" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Shipping &amp; Delivery
                  </a>
                </li>
                <li>
                  <a href="#guarantees" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    30-Day In-Home Trial
                  </a>
                </li>
                <li>
                  <a href="#guarantees" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    Lifetime Warranty
                  </a>
                </li>
                <li>
                  <a href="mailto:studio@sonderform.com" className="inline-block py-0.5 text-ink/85 transition-colors hover:text-walnut">
                    studio@sonderform.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar: copyright & social icons */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-muted sm:justify-start">
            <p>&copy; 2026 Sonder Form. All rights reserved.</p>
            <a href="#top" className="transition-colors hover:text-walnut">
              Privacy
            </a>
            <a href="#top" className="transition-colors hover:text-walnut">
              Terms
            </a>
          </div>

          <div className="flex items-center gap-1">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Sonder Form on Instagram"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-muted transition-colors hover:text-walnut"
            >
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            {/* Pinterest */}
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Sonder Form on Pinterest"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-muted transition-colors hover:text-walnut"
            >
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M8.5 21.2 11 13" />
                <path d="M10.2 15.6c.6.6 1.5.9 2.4.9 2.5 0 4.4-2.1 4.4-4.9 0-2.6-2-4.6-4.9-4.6-3.1 0-5.1 2-5.1 4.5 0 1.2.5 2.2 1.4 2.7" />
              </svg>
            </a>
            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Sonder Form on YouTube"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-muted transition-colors hover:text-walnut"
            >
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Sonder Form on LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-muted transition-colors hover:text-walnut"
            >
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
