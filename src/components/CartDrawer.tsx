import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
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
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!open) {
      setCheckedOut(false);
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
    setCheckedOut(true);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-ink/35 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="animate-slide-in-right relative flex h-full w-full max-w-[430px] flex-col bg-canvas shadow-2xl">
        {/* Header */}
        <div className="flex h-[70px] items-center justify-between border-b border-border px-6">
          <div className="flex items-baseline gap-2.5">
            <h2 className="font-editorial text-[22px] font-medium text-ink">
              Your Bag
            </h2>
            <span className="text-[13px] text-muted">
              ({totalCount} {totalCount === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free shipping progress */}
        {!checkedOut && (
          <div className="border-b border-border bg-surface/80 px-6 py-4">
            <p className="text-[13px] text-ink">
              {qualifiesFree ? (
                <span className="font-medium text-forest">
                  You&apos;ve unlocked complimentary carbon-neutral shipping.
                </span>
              ) : (
                <>
                  Add <span className="font-semibold">${remaining}</span> more for
                  free shipping.
                </>
              )}
            </p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-border">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full rounded-full bg-forest transition-all duration-300"
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
                <Check className="h-5 w-5" strokeWidth={2} />
              </span>
              <h3 className="font-editorial mt-5 text-[24px] font-medium text-ink">
                Thank you for your order.
              </h3>
              <p className="mt-2.5 max-w-[300px] text-[14px] leading-[1.6] text-muted">
                This is a preview storefront, so no payment was charged. Your
                workspace selection has been recorded in this session.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-[4px] bg-forest px-7 text-[14px] font-semibold tracking-[0.025em] text-white transition-colors hover:bg-forest-hover"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-muted">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="font-editorial mt-5 text-[22px] font-medium text-ink">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-[270px] text-[14px] leading-[1.6] text-muted">
                Explore modular walnut shelves, ergonomic arms, and everyday
                workspace objects.
              </p>
              <a
                href="#bestsellers"
                onClick={onClose}
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-[4px] bg-forest px-7 text-[14px] font-semibold tracking-[0.025em] text-white transition-colors hover:bg-forest-hover"
              >
                Shop Bestsellers
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => {
                const finish = FINISHES[item.finish];
                return (
                  <li key={item.key} className="flex gap-4 py-5 first:pt-0">
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-[6px] border border-border bg-studio">
                      <img
                        src={item.product.images[item.finish]}
                        alt={`${item.product.name} in ${finish.label}`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-[16px] leading-[1.3] font-medium text-ink">
                            {item.product.name}
                          </h3>
                          <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted">
                            <span
                              style={{ backgroundColor: finish.swatchHex }}
                              className="h-2.5 w-2.5 rounded-full border border-ink/15"
                            />
                            {finish.label}
                          </p>
                        </div>
                        <p className="text-[14.5px] font-semibold text-ink">
                          ${item.product.price * item.quantity}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-[4px] border border-border bg-surface">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-walnut"
                          >
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
                          </button>
                          <span className="w-7 text-center text-[13px] font-semibold text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:text-walnut"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          aria-label={`Remove ${item.product.name} from bag`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-muted transition-colors hover:text-[#8B3A2B]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.6} />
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
        {!checkedOut && items.length > 0 && (
          <div className="border-t border-border bg-surface px-6 py-5">
            <div className="flex items-center justify-between text-[14px] text-muted">
              <span>Shipping</span>
              <span>{qualifiesFree ? 'Complimentary' : '$15'}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[16px] font-semibold text-ink">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <p className="mt-1.5 text-[12px] text-muted">
              Taxes calculated at checkout. Includes 30-day in-home trial.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-[4px] bg-forest px-6 text-[14px] font-semibold tracking-[0.025em] text-white transition-colors hover:bg-forest-hover active:scale-[0.99]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
