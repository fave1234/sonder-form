import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) {
      setSent(false);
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
    if (!email.trim().includes('@')) return;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Account sign in"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="animate-scale-in relative w-full max-w-[420px] rounded-[8px] border border-border bg-canvas p-7 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account dialog"
          className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut"
        >
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>

        {sent ? (
          <div className="py-4 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-forest text-white">
              <Check className="h-5 w-5" strokeWidth={2} />
            </span>
            <h2 className="font-editorial mt-4 text-[24px] font-medium text-ink">
              Sign-in link previewed
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-muted">
              In a live store, a one-time access link for{' '}
              <span className="font-medium text-ink">{email}</span> would arrive
              shortly.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-[4px] bg-forest px-6 text-[14px] font-semibold tracking-[0.025em] text-white transition-colors hover:bg-forest-hover"
            >
              Return to Store
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11.5px] font-semibold tracking-[0.16em] text-walnut uppercase">
              SONDER FORM ACCOUNT
            </p>
            <h2 className="font-editorial mt-2 text-[28px] leading-[1.18] font-medium text-ink">
              Welcome back
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-muted">
              Enter your email to manage orders, warranty registrations, and
              saved finishes.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="account-email"
                  className="block text-[13px] font-medium text-ink"
                >
                  Email address
                </label>
                <input
                  id="account-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="mt-1.5 min-h-12 w-full rounded-[4px] border border-border bg-surface px-4 text-[14px] text-ink placeholder:text-muted/70 focus:border-walnut focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-[4px] bg-forest px-6 text-[14px] font-semibold tracking-[0.025em] text-white transition-colors hover:bg-forest-hover"
              >
                Continue with Email
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
