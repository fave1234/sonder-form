import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { isValidEmail } from '../lib/store';
import { Dialog } from './Dialog';

interface AccountDialogProps {
  open: boolean;
  onClose: () => void;
}

export function AccountDialog({ open, onClose }: AccountDialogProps) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'sent'>('idle');

  const handleClose = () => {
    setEmail('');
    setState('idle');
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setState('error');
      return;
    }
    setState('sent');
  };

  return (
    <Dialog open={open} label="Sign in" onClose={handleClose}>
      <div className="relative w-[min(400px,100%)] border border-line bg-canvas p-[var(--space-6)]">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close sign in"
          className="absolute top-[var(--space-2)] right-[var(--space-2)] inline-flex min-h-11 min-w-11 items-center justify-center hover:bg-strong"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        {state === 'sent' ? (
          <div>
            <span className="flex h-11 w-11 items-center justify-center border border-line bg-accent text-inverse">
              <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <h2 className="mt-[var(--space-3)] text-lg font-medium uppercase">Link prepared</h2>
            <p className="mt-[var(--space-1)] break-all text-sm text-muted">
              {email} (demo mode — no email sent).
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn btn-primary mt-[var(--space-4)] w-full justify-between"
            >
              Done
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h2 className="pr-[var(--space-7)] text-lg font-medium uppercase">Sign in</h2>

            <div className="mt-[var(--space-4)]">
              <label htmlFor="account-email" className="sr-only">
                Email address
              </label>
              <input
                id="account-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (state !== 'idle') setState('idle');
                }}
                placeholder="you@studio.com"
                autoComplete="email"
                aria-invalid={state === 'error'}
                aria-describedby="account-error"
                className="field"
              />
              <p id="account-error" aria-live="polite" className="mt-1 min-h-[16px] text-xs">
                {state === 'error' && <span className="font-medium text-error">Invalid email</span>}
              </p>
            </div>

            <button type="submit" className="btn btn-primary mt-[var(--space-3)] w-full justify-between">
              Continue
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </Dialog>
  );
}
