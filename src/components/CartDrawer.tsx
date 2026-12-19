import { useState } from 'react';
import { ArrowUpRight, Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { FINISHES, productImage } from '../data/catalog';
import { cartTotals, formatPrice, resolveProduct, type CartItem } from '../lib/store';
import { Dialog } from './Dialog';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onStep: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onStep,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);
  const totals = cartTotals(items);

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  const handleCheckout = () => {
    onClear();
    setCheckedOut(true);
  };

  return (
    <Dialog open={open} align="right" label="Bag" onClose={handleClose}>
      <aside className="flex h-full w-[min(420px,100vw)] flex-col border-l border-line bg-canvas">
        <div className="flex min-h-[56px] items-center justify-between border-b border-line px-[var(--space-4)]">
          <h2 className="text-md font-medium uppercase tabular-nums">
            Bag ({totals.count})
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="-mr-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center hover:bg-strong"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {!checkedOut && items.length > 0 && (
          <div className="border-b border-line-subtle bg-strong px-[var(--space-4)] py-[var(--space-2)]">
            <p className="text-xs font-semibold tracking-[0.04em] uppercase tabular-nums">
              {totals.freeShipping
                ? 'Free shipping'
                : `${formatPrice(totals.remainingForFree)} to free shipping`}
            </p>
            <div className="mt-[var(--space-1)] h-1 w-full bg-line-subtle">
              <div
                style={{ width: `${totals.progressPct}%` }}
                className={`h-full transition-all duration-instant ${
                  totals.freeShipping ? 'bg-accent ring-1 ring-line' : 'bg-ink'
                }`}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-[var(--space-4)]">
          {checkedOut ? (
            <div className="flex h-full flex-col justify-center">
              <span className="flex h-11 w-11 items-center justify-center border border-line bg-accent text-inverse">
                <Check className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <h3 className="mt-[var(--space-3)] text-lg font-medium uppercase">
                Order recorded
              </h3>
              <p className="mt-[var(--space-1)] text-sm text-muted">
                Demo checkout — no charge.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="btn btn-primary mt-[var(--space-4)] w-full justify-between"
              >
                Continue
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col justify-center">
              <p className="text-lg font-medium uppercase">Bag is empty</p>
              <a
                href="#objects"
                onClick={handleClose}
                className="btn btn-primary mt-[var(--space-4)] w-full justify-between"
              >
                Browse objects
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-line-subtle">
              {items.map((item) => {
                const product = resolveProduct(item.productId);
                if (!product) return null;
                const finish = FINISHES[item.finish];
                return (
                  <li key={item.key} className="flex gap-[var(--space-3)] py-[var(--space-3)] first:pt-0">
                    <img
                      src={productImage(product, item.finish)}
                      alt={product.name}
                      className="h-24 w-20 shrink-0 bg-strong object-cover"
                    />

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-[var(--space-2)]">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-medium uppercase">
                            {product.name}
                          </h3>
                          <p className="mt-1 flex items-center gap-[var(--space-1)] text-xs text-muted">
                            <span
                              aria-hidden="true"
                              style={{ backgroundColor: finish.token }}
                              className="h-2.5 w-2.5 border border-line-subtle"
                            />
                            {finish.label}
                          </p>
                        </div>
                        <span className="shrink-0 text-sm font-medium tabular-nums">
                          {formatPrice(product.price * item.quantity)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center border border-line">
                          <button
                            type="button"
                            onClick={() => onStep(item.key, -1)}
                            aria-label={`Decrease ${product.name}`}
                            className="inline-flex h-11 w-11 items-center justify-center hover:bg-strong"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onStep(item.key, 1)}
                            aria-label={`Increase ${product.name}`}
                            className="inline-flex h-11 w-11 items-center justify-center hover:bg-strong"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          aria-label={`Remove ${product.name}`}
                          className="inline-flex h-11 w-11 items-center justify-center text-muted hover:bg-error-bg hover:text-error"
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

        {!checkedOut && items.length > 0 && (
          <div className="border-t border-line bg-strong p-[var(--space-4)]">
            <div className="flex justify-between text-xs uppercase text-muted">
              <span>Shipping</span>
              <span className="tabular-nums text-ink">
                {totals.freeShipping ? 'Free' : formatPrice(totals.shipping)}
              </span>
            </div>
            <div className="mt-[var(--space-1)] flex justify-between text-md font-medium uppercase">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(totals.subtotal)}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="btn btn-primary mt-[var(--space-3)] w-full justify-between"
            >
              Checkout
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </Dialog>
  );
}
