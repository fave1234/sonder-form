import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'sent'>('idle');

  useEffect(() => {
    if (!open) {
      setStatus('idle');
      setEmail('');
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('sent');
    }, 300);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-[var(--space-3)]"
      role="dialog"
      aria-modal="true"
      aria-label="Account and studio contact"
    >
      <div
        className="sf-backdrop-soft animate-fade-in fixed inset-0"
        onClick={onClose}
      />

      <div className="animate-scale-in relative w-full max-w-[440px] border border-line bg-canvas p-[var(--space-6)] sm:p-[var(--space-7)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account dialog"
          className="absolute top-[var(--space-2)] right-[var(--space-2)] inline-flex min-h-11 min-w-11 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        {status === 'sent' ? (
          <div className="py-[var(--space-3)]">
            <span className="flex h-11 w-11 items-center justify-center border border-line bg-accent text-primary">
              <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <h2 className="mt-[var(--space-4)] text-lg leading-[1.12] font-medium text-primary uppercase">
              Access link previewed
            </h2>
            <p className="mt-[var(--space-2)] text-sm leading-[19.6px] text-muted-ink">
              In a live store, a one-time sign-in link for{' '}
              <span className="font-semibold text-primary">{email}</span> would
              arrive shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="sf-btn sf-btn-primary mt-[var(--space-6)] w-full justify-between"
            >
              <span>Return to Store</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <>
            <span className="sf-tag sf-tag-accent">Studio Access</span>
            <h2 className="mt-[var(--space-3)] pr-[var(--space-6)] text-lg leading-[1.12] font-medium text-primary uppercase">
              Welcome back
            </h2>
            <p className="mt-[var(--space-2)] text-sm leading-[19.6px] text-muted-ink">
              Enter your email to manage orders, warranty registrations, trade
              inquiries, and saved finishes.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-[var(--space-4)] space-y-[var(--space-4)]">
              <div>
                <label
                  htmlFor="account-email"
                  className="block text-xs font-semibold tracking-[0.06em] text-primary uppercase"
                >
                  Email address
                </label>
                <input
                  id="account-email"
                  type="email"
                  value={email}
                  disabled={status === 'loading'}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@studio.com"
                  aria-invalid={status === 'error'}
                  aria-describedby="account-feedback"
                  className="sf-input mt-[var(--space-1)]"
                />
                <p id="account-feedback" aria-live="polite" className="mt-1 min-h-[16px] text-xs">
                  {status === 'error' && (
                    <span className="font-medium text-error">
                      Enter a valid email address.
                    </span>
                  )}
                </p>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                data-loading={status === 'loading'}
                className="sf-btn sf-btn-primary w-full justify-between"
              >
                <span>
                  {status === 'loading' ? 'Sending link...' : 'Continue with Email'}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
