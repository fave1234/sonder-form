import { useEffect, useState } from 'react';
import { ArrowUpRight, Star, X } from 'lucide-react';
import {
  FINISHES,
  FINISH_ORDER,
  type FinishId,
  type Product,
} from '../data/catalog';

interface ProductQuickViewProps {
  selection: { product: Product; finish: FinishId } | null;
  onClose: () => void;
  onAddToBag: (product: Product, finish: FinishId) => void;
}

export function ProductQuickView({
  selection,
  onClose,
  onAddToBag,
}: ProductQuickViewProps) {
  const [finish, setFinish] = useState<FinishId>(selection?.finish ?? 'walnut');

  useEffect(() => {
    if (!selection) return;
    setFinish(selection.finish);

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
  }, [selection, onClose]);

  if (!selection) return null;

  const { product } = selection;
  const finishInfo = FINISHES[finish];
  const hasPhoto = product.hasDedicatedImage[finish];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-[var(--space-3)] sm:p-[var(--space-4)]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="sf-backdrop-soft animate-fade-in fixed inset-0"
        onClick={onClose}
      />

      <div className="animate-scale-in relative grid max-h-[90vh] w-full max-w-[920px] grid-cols-1 overflow-y-auto border border-line bg-canvas md:grid-cols-12 md:overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-[var(--space-2)] right-[var(--space-2)] z-10 inline-flex min-h-11 min-w-11 items-center justify-center border border-line bg-canvas text-primary transition-colors duration-instant hover:bg-accent"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        {/* Image */}
        <div className="relative bg-strong md:col-span-6">
          <img
            src={product.images[finish]}
            alt={`${product.name} in ${finishInfo.label}`}
            className="aspect-[4/4.5] h-full w-full object-cover md:aspect-auto"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-[var(--space-4)] sm:p-[var(--space-7)] md:col-span-6 md:overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-[var(--space-1)] pr-[var(--space-8)]">
              <span className="sf-tag sf-tag-accent">{product.category}</span>
              {product.tags.map((tag) => (
                <span key={tag} className="sf-tag sf-tag-neutral">
                  {tag}
                </span>
              ))}
            </div>

            <h2 className="mt-[var(--space-3)] text-lg leading-[1.12] font-medium tracking-[-0.015em] text-primary uppercase">
              {product.name}
            </h2>

            <div className="mt-[var(--space-2)] flex items-center gap-[var(--space-3)]">
              <p className="text-md font-medium tabular-nums text-primary">
                ${product.price}
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-ink">
                <Star className="h-3 w-3 fill-primary text-primary" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-semibold tabular-nums text-primary">
                  {product.rating.toFixed(1)}
                </span>
                <span>({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <p className="mt-[var(--space-4)] text-sm leading-[19.6px] text-primary">
              {product.shortDescription}
            </p>

            {/* Finish selector */}
            <div className="mt-[var(--space-4)] border-t border-line-subtle pt-[var(--space-3)]">
              <p className="text-xs font-medium text-muted-ink">
                <span className="font-semibold text-primary uppercase">
                  Finish: {finishInfo.label}
                </span>{' '}
                — {finishInfo.materialNote}
              </p>
              <div
                role="radiogroup"
                aria-label="Select finish"
                className="mt-[var(--space-2)] flex flex-wrap items-center gap-[var(--space-1)]"
              >
                {FINISH_ORDER.map((id) => {
                  const option = FINISHES[id];
                  const active = id === finish;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setFinish(id)}
                      className={`inline-flex min-h-11 items-center gap-[var(--space-1)] border px-[var(--space-2)] text-xs font-semibold tracking-[0.04em] uppercase transition-colors duration-instant ${
                        active
                          ? 'border-line bg-accent text-primary'
                          : 'border-line-subtle bg-strong text-primary hover:border-line'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: option.swatchToken }}
                        className="h-3 w-3 border border-line-subtle"
                      />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
              {!hasPhoto && (
                <p className="mt-[var(--space-1)] text-xs text-muted-ink">
                  Shown in primary studio finish; your bag records the{' '}
                  {finishInfo.label} edition.
                </p>
              )}
            </div>

            {/* Technical specs */}
            <dl className="mt-[var(--space-4)] space-y-[var(--space-2)] border-t border-line-subtle pt-[var(--space-3)] text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] text-muted-ink uppercase">
                  Materials
                </dt>
                <dd className="text-primary">{product.materials}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] text-muted-ink uppercase">
                  Dimensions
                </dt>
                <dd className="text-primary">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] text-muted-ink uppercase">
                  Dispatch
                </dt>
                <dd className="text-primary">{product.leadTime}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onAddToBag(product, finish);
            }}
            className="sf-btn sf-btn-primary mt-[var(--space-6)] w-full justify-between"
          >
            <span>Add to Bag — ${product.price}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
