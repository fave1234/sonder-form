import { useEffect, useState } from 'react';
import { Star, X } from 'lucide-react';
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
  const [finish, setFinish] = useState<FinishId>('walnut');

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="animate-fade-in fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="animate-scale-in relative grid max-h-[90vh] w-full max-w-[880px] grid-cols-1 overflow-y-auto rounded-[8px] border border-border bg-canvas shadow-2xl md:grid-cols-12 md:overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/90 text-ink backdrop-blur-sm transition-colors hover:text-walnut"
        >
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>

        {/* Image */}
        <div className="relative bg-studio md:col-span-6">
          <img
            src={product.images[finish]}
            alt={`${product.name} in ${finishInfo.label}`}
            className="aspect-[4/4.6] h-full w-full object-cover md:aspect-auto"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6 md:overflow-y-auto">
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.16em] text-walnut uppercase">
              {product.category}
            </p>
            <h2 className="font-editorial mt-2 pr-8 text-[28px] leading-[1.18] font-medium text-ink sm:text-[32px]">
              {product.name}
            </h2>

            <div className="mt-3 flex items-center gap-4">
              <p className="text-[20px] font-semibold text-ink">
                ${product.price}
              </p>
              <div className="flex items-center gap-1.5 text-[13.5px]">
                <Star className="h-3.5 w-3.5 fill-walnut text-walnut" strokeWidth={1.5} />
                <span className="font-semibold text-ink">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-muted">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <p className="mt-5 text-[15px] leading-[1.68] text-muted">
              {product.shortDescription}
            </p>

            {/* Finish selector */}
            <div className="mt-6">
              <p className="text-[13px] text-muted">
                Finish:{' '}
                <span className="font-semibold text-ink">
                  {finishInfo.label}
                </span>{' '}
                — {finishInfo.materialNote}
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                {FINISH_ORDER.map((id) => {
                  const option = FINISHES[id];
                  const active = id === finish;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFinish(id)}
                      aria-pressed={active}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-[4px] border px-3 text-[13px] font-medium transition-colors ${
                        active
                          ? 'border-ink bg-surface text-ink'
                          : 'border-border bg-surface/60 text-muted hover:border-ink/30 hover:text-ink'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: option.swatchHex }}
                        className="h-3.5 w-3.5 rounded-full border border-ink/15"
                      />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
              {!hasPhoto && (
                <p className="mt-2 text-[12px] text-muted italic">
                  Shown in primary studio finish; your bag records the{' '}
                  {finishInfo.label} edition.
                </p>
              )}
            </div>

            {/* Specs */}
            <dl className="mt-6 space-y-2.5 border-t border-border pt-5 text-[13.5px]">
              <div>
                <dt className="font-semibold text-ink">Materials</dt>
                <dd className="text-muted">{product.materials}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Dimensions</dt>
                <dd className="text-muted">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Dispatch</dt>
                <dd className="text-muted">{product.leadTime}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onAddToBag(product, finish);
            }}
            className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-[4px] bg-forest px-6 text-[14px] font-semibold tracking-[0.025em] text-white transition-colors hover:bg-forest-hover active:scale-[0.99]"
          >
            Add to Bag — ${product.price}
          </button>
        </div>
      </div>
    </div>
  );
}
