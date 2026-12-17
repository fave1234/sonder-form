import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FINISHES,
  FREE_SHIPPING_THRESHOLD,
  type FinishId,
  type Product,
} from '../data/catalog';

export interface CartItem {
  key: string;
  product: Product;
  finish: FinishId;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutState, setCheckoutState] = useState<'idle' | 'loading' | 'done'>('idle');

  useEffect(() => {
    if (!open) {
      setCheckoutState('idle');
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

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const qualifiesFree = subtotal >= FREE_SHIPPING_THRESHOLD;

  const handleCheckout = () => {
    setCheckoutState('loading');
    window.setTimeout(() => {
      onClearCart();
      setCheckoutState('done');
    }, 350);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="sf-backdrop-soft animate-fade-in fixed inset-0"
        onClick={onClose}
      />

      <aside className="animate-slide-in-right relative flex h-full w-full max-w-[440px] flex-col border-l border-line bg-canvas">
        {/* Header */}
        <div className="flex min-h-[60px] items-center justify-between border-b border-line px-[var(--space-4)]">
          <div className="flex items-center gap-[var(--space-2)]">
            <h2 className="text-md font-medium tracking-[-0.01em] text-primary uppercase">
              Your Bag
            </h2>
            <span className="sf-tag sf-tag-neutral tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="-mr-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Free shipping progress */}
        {checkoutState !== 'done' && (
          <div className="border-b border-line-subtle bg-strong px-[var(--space-4)] py-[var(--space-3)]">
            <p className="text-xs font-medium tracking-[0.02em] text-primary uppercase">
              {qualifiesFree ? (
                <span className="bg-accent px-[var(--space-1)] py-0.5 font-semibold text-primary">
                  Complimentary carbon-neutral shipping unlocked
                </span>
              ) : (
                <>
                  Add <span className="font-semibold tabular-nums">${remaining}</span> more for
                  free shipping
                </>
              )}
            </p>
            <div className="mt-[var(--space-2)] h-1 w-full overflow-hidden bg-line-subtle">
              <div
                style={{ width: `${progressPct}%` }}
                className={`h-full transition-all duration-instant ${
                  qualifiesFree ? 'bg-accent ring-1 ring-line' : 'bg-primary'
                }`}
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-[var(--space-4)] py-[var(--space-4)]">
          {checkoutState === 'done' ? (
            <div className="flex h-full flex-col items-start justify-center py-[var(--space-8)]">
              <span className="flex h-12 w-12 items-center justify-center border border-line bg-accent text-primary">
                <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <h3 className="mt-[var(--space-4)] text-lg leading-[1.12] font-medium text-primary uppercase">
                Order preview recorded.
              </h3>
              <p className="mt-[var(--space-2)] text-sm leading-[19.6px] text-muted-ink">
                This storefront runs in preview mode, so no payment was charged.
                Your workspace selection has been cleared for this session.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="sf-btn sf-btn-primary mt-[var(--space-6)] w-full justify-between"
              >
                <span>Continue Browsing</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-start justify-center py-[var(--space-8)]">
              <span className="flex h-12 w-12 items-center justify-center border border-line-subtle bg-strong text-primary">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-[var(--space-4)] text-lg leading-[1.12] font-medium text-primary uppercase">
                Your bag is empty
              </h3>
              <p className="mt-[var(--space-2)] text-sm leading-[19.6px] text-muted-ink">
                Explore modular walnut shelves, ergonomic monitor arms, merino
                desk mats, and MagSafe docks.
              </p>
              <a
                href="#bestsellers"
                onClick={onClose}
                className="sf-btn sf-btn-primary mt-[var(--space-6)] w-full justify-between"
              >
                <span>Shop Collection</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-line-subtle">
              {items.map((item) => {
                const finish = FINISHES[item.finish];
                return (
                  <li key={item.key} className="flex gap-[var(--space-3)] py-[var(--space-3)] first:pt-0">
                    <div className="h-24 w-20 shrink-0 overflow-hidden bg-strong">
                      <img
                        src={item.product.images[item.finish]}
                        alt={`${item.product.name} in ${finish.label}`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-[var(--space-2)]">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-medium tracking-[0.01em] text-primary uppercase">
                            {item.product.name}
                          </h3>
                          <p className="mt-1 flex items-center gap-[var(--space-1)] text-xs text-muted-ink">
                            <span
                              style={{ backgroundColor: finish.swatchToken }}
                              className="h-2.5 w-2.5 border border-line-subtle"
                            />
                            <span>{finish.label}</span>
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-medium tabular-nums text-primary">
                          ${item.product.price * item.quantity}
                        </p>
                      </div>

                      <div className="mt-[var(--space-2)] flex items-center justify-between">
                        <div className="inline-flex items-center border border-line bg-canvas">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            disabled={checkoutState === 'loading'}
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums text-primary">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            disabled={checkoutState === 'loading'}
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          disabled={checkoutState === 'loading'}
                          aria-label={`Remove ${item.product.name} from bag`}
                          className="inline-flex h-9 w-9 items-center justify-center text-muted-ink transition-colors duration-instant hover:bg-error-surface hover:text-error disabled:opacity-40"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer totals */}
        {checkoutState !== 'done' && items.length > 0 && (
          <div className="border-t border-line bg-strong px-[var(--space-4)] py-[var(--space-4)]">
            <div className="flex items-center justify-between text-xs font-medium tracking-[0.04em] text-muted-ink uppercase">
              <span>Shipping</span>
              <span className="tabular-nums text-primary">
                {qualifiesFree ? 'Complimentary' : '$15'}
              </span>
            </div>
            <div className="mt-[var(--space-1)] flex items-center justify-between text-md font-medium text-primary uppercase">
              <span>Subtotal</span>
              <span className="tabular-nums">${subtotal}</span>
            </div>
            <p className="mt-[var(--space-1)] text-xs text-muted-ink">
              Taxes calculated at checkout. Includes 30-day in-home trial.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              disabled={checkoutState === 'loading'}
              data-loading={checkoutState === 'loading'}
              className="sf-btn sf-btn-primary mt-[var(--space-3)] w-full justify-between"
            >
              <span>
                {checkoutState === 'loading' ? 'Processing...' : 'Proceed to Checkout'}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
