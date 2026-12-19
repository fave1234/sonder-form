import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { isValidEmail } from '../lib/store';

interface FooterProps {
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

export function Footer({ onOpenSearch, onOpenAccount }: FooterProps) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'done'>('idle');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setState('error');
      return;
    }
    setEmail('');
    setState('done');
  };

  return (
    <footer data-parallax="enter" className="w-full overflow-hidden bg-strong text-ink">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
        <div className="frame flex-1 pt-[var(--space-6)] pb-[var(--space-4)] lg:pt-[var(--space-7)]">
          <div className="grid grid-cols-2 gap-[var(--space-6)] md:grid-cols-12">
            <div className="md:col-span-3">
              <ul className="space-y-0 text-sm sm:space-y-1">
                <li>
                  <a href="#objects" className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">Objects</a>
                </li>
                <li>
                  <a href="#system" className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">System</a>
                </li>
                <li>
                  <button type="button" onClick={onOpenSearch} className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">
                    All objects
                  </button>
                </li>
                <li>
                  <button type="button" onClick={onOpenAccount} className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">
                    Sign in
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <ul className="space-y-0 text-sm sm:space-y-1">
                <li>
                  <a href="#stories" className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">Stories</a>
                </li>
                <li>
                  <a href="#craft" className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">Craft</a>
                </li>
                <li>
                  <a href="#guarantees" className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">Warranty</a>
                </li>
                <li>
                  <a href="mailto:studio@sonderform.com" className="inline-flex min-h-11 items-center hover:bg-strong  sm:py-0.5">
                    studio@sonderform.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-3">
              <ul className="flex flex-wrap gap-x-[var(--space-4)] gap-y-0 text-sm md:flex-col md:gap-y-1">
                {[
                  ['Instagram', 'https://instagram.com'],
                  ['Pinterest', 'https://pinterest.com'],
                  ['YouTube', 'https://youtube.com'],
                  ['LinkedIn', 'https://linkedin.com'],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 hover:bg-strong  sm:py-0.5"
                    >
                      {label}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-3">
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[var(--space-2)]">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email for releases
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (state !== 'idle') setState('idle');
                  }}
                  placeholder="Email for releases"
                  autoComplete="email"
                  aria-invalid={state === 'error'}
                  aria-describedby="newsletter-status"
                  className="field"
                />
                <button type="submit" className="btn btn-primary w-full justify-between">
                  Subscribe
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </form>

              <p id="newsletter-status" aria-live="polite" className="mt-[var(--space-1)] min-h-[18px] text-xs">
                {state === 'error' && <span className="font-medium text-error">Invalid email</span>}
                {state === 'done' && (
                  <span className="inline-flex items-center gap-1 bg-accent px-[var(--space-1)] font-semibold text-inverse">
                    <Check className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
                    Subscribed
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="px-[var(--space-3)] pb-[var(--space-4)] lg:pt-[var(--space-7)] lg:pr-[var(--space-7)]">
          <a href="mailto:studio@sonderform.com" className="link-line">
            Contact <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="frame mt-[var(--space-6)] text-xs text-muted uppercase tracking-[0.04em]">
        &copy; 2026 Sonder Form
      </div>

      <div className="frame overflow-hidden pt-[var(--space-3)] pb-[var(--space-2)]">
        <p aria-hidden="true" className="wordmark-footer px-wordmark-rise whitespace-nowrap">
          sonder form
        </p>
      </div>
    </footer>
  );
}
