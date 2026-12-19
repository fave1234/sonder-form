import { useState } from 'react';
import { ArrowUpRight, Star, X } from 'lucide-react';
import { productImage, type FinishId, type Product } from '../data/catalog';
import { formatPrice } from '../lib/store';
import { Dialog } from './Dialog';
import { FinishPicker } from './FinishPicker';

interface ProductDialogProps {
  product: Product | null;
  initialFinish: FinishId;
  onClose: () => void;
  onAdd: (productId: string, finish: FinishId) => void;
}

export function ProductDialog({
  product,
  initialFinish,
  onClose,
  onAdd,
}: ProductDialogProps) {
  const [finish, setFinish] = useState<FinishId>(initialFinish);

  if (!product) return null;

  return (
    <Dialog open label={product.name} onClose={onClose}>
      <div className="relative grid max-h-[90vh] w-[min(900px,100%)] grid-cols-1 overflow-y-auto border border-line bg-canvas md:grid-cols-12 md:overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-[var(--space-2)] right-[var(--space-2)] z-10 inline-flex min-h-11 min-w-11 items-center justify-center border border-line bg-canvas hover:bg-accent"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <div className="bg-strong md:col-span-6">
          <img
            src={productImage(product, finish)}
            alt={product.name}
            className="aspect-[10/11] h-full w-full object-cover md:aspect-auto"
          />
        </div>

        <div className="flex flex-col justify-between p-[var(--space-4)] sm:p-[var(--space-7)] md:col-span-6 md:overflow-y-auto">
          <div>
            <h2 className="pr-[var(--space-8)] text-lg leading-[1.12] font-medium uppercase">
              {product.name}
            </h2>

            <div className="mt-[var(--space-2)] flex items-center gap-[var(--space-3)]">
              <span className="text-md font-medium tabular-nums">
                {formatPrice(product.price)}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted tabular-nums">
                <Star className="h-3 w-3 fill-ink text-ink" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-ink">{product.rating.toFixed(1)}</span>
                ({product.reviews})
              </span>
            </div>

            <p className="mt-[var(--space-4)] text-sm text-ink">
              {product.description}
            </p>

            {product.finishes.length > 1 && (
              <div className="mt-[var(--space-4)] border-t border-line-subtle pt-[var(--space-3)]">
                <FinishPicker
                  label="Select finish"
                  finishes={product.finishes}
                  value={finish}
                  onChange={setFinish}
                  variant="chip"
                />
              </div>
            )}

            <dl className="mt-[var(--space-4)] space-y-[var(--space-2)] border-t border-line-subtle pt-[var(--space-3)] text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] text-muted uppercase">
                  Materials
                </dt>
                <dd>{product.materials}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] text-muted uppercase">
                  Dimensions
                </dt>
                <dd>{product.dimensions}</dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={() => onAdd(product.id, finish)}
            className="btn btn-primary mt-[var(--space-6)] w-full justify-between"
          >
            Add to bag
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </Dialog>
  );
}
