import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Star } from 'lucide-react';
import {
  FEATURED_PRODUCTS,
  PRODUCTS,
  productImage,
  type FinishId,
  type Product,
} from '../data/catalog';
import { syncParallax } from '../lib/scroll';
import { formatPrice } from '../lib/store';
import { FinishPicker } from './FinishPicker';

const FILTERS = ['All', 'Shelves', 'Accessories'] as const;
type Filter = (typeof FILTERS)[number];

interface ProductGridProps {
  onAdd: (productId: string, finish: FinishId) => void;
  onInspect: (product: Product, finish: FinishId) => void;
  onOpenSearch: () => void;
}

function ProductPlate({
  product,
  columnClass,
  onAdd,
  onInspect,
}: {
  product: Product;
  columnClass: string;
  onAdd: (productId: string, finish: FinishId) => void;
  onInspect: (product: Product, finish: FinishId) => void;
}) {
  const [finish, setFinish] = useState<FinishId>(product.finishes[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product.id, finish);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div data-parallax={columnClass ? 'view' : undefined}>
      <article className={`group flex flex-col border border-line-subtle bg-strong ${columnClass}`}>
      <div className="relative overflow-hidden bg-strong">
        <button
          type="button"
          onClick={() => onInspect(product, finish)}
          aria-label={product.name}
          className="block aspect-[10/11] w-full overflow-hidden"
        >
          <img
            src={productImage(product, finish)}
            alt={product.name}
            width={1376}
            height={1712}
            className="h-full w-full object-cover transition-transform duration-instant group-hover:scale-[1.03]"
          />
        </button>

        <div className="plate-action">
          <button
            type="button"
            onClick={handleAdd}
            className={`btn w-full border-x-0 border-b-0 ${added ? 'btn-accent' : 'btn-primary'}`}
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                Added
              </>
            ) : (
              'Add to bag'
            )}
          </button>
        </div>
      </div>

      <div className="px-[var(--space-3)] pt-[var(--space-2)]">
      <div className="flex items-baseline justify-between gap-[var(--space-2)]">
        <h3 className="text-sm font-medium tracking-[0.02em] uppercase">
          <button
            type="button"
            onClick={() => onInspect(product, finish)}
            className="min-h-11 text-left transition-colors duration-instant hover:text-highlight"
          >
            {product.name}
          </button>
        </h3>
        <span className="shrink-0 text-sm font-medium tabular-nums">
          {formatPrice(product.price)}
        </span>
      </div>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-[var(--space-2)] pb-[var(--space-2)]">
        <span className="inline-flex items-center gap-1 text-xs text-muted tabular-nums">
          <Star className="h-2.5 w-2.5 fill-ink text-ink" strokeWidth={1.5} aria-hidden="true" />
          <span className="text-ink">{product.rating.toFixed(1)}</span>
          ({product.reviews} reviews)
        </span>

        <FinishPicker
          label={`${product.name} finish`}
          finishes={product.finishes}
          value={finish}
          onChange={setFinish}
        />
      </div>
      </div>
      </article>
    </div>
  );
}

export function ProductGrid({ onAdd, onInspect, onOpenSearch }: ProductGridProps) {
  const [filter, setFilter] = useState<Filter>('All');

  useEffect(() => {
    const id = window.requestAnimationFrame(() => syncParallax());
    return () => window.cancelAnimationFrame(id);
  }, [filter]);

  const items =
    filter === 'All'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === filter);

  return (
    <section id="objects" aria-label="Objects" className="py-[var(--band-md)]">
      <div className="frame">
        <div data-parallax="enter">
          <div className="px-rise flex flex-wrap items-end justify-between gap-[var(--space-3)]">
            <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] uppercase">
              Objects
            </h2>

            <div role="group" aria-label="Filter objects" className="flex flex-wrap gap-[var(--space-1)]">
              {FILTERS.map((category) => {
                const active = category === filter;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(category)}
                    className={`filter-pill min-h-11 border px-[var(--space-2)] text-xs font-semibold tracking-[0.06em] uppercase transition-colors duration-instant ${
                      active
                        ? 'border-line bg-accent text-inverse'
                        : 'border-line-subtle bg-transparent text-muted hover:border-line hover:bg-strong'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-[var(--space-6)] grid grid-cols-1 gap-x-[var(--space-3)] gap-y-[var(--space-8)] md:grid-cols-2 lg:gap-y-[calc(var(--space-8)*1.5)]">
          {items.map((product, index) => (
            <ProductPlate
              key={product.id}
              product={product}
              columnClass={items.length > 1 ? (index % 2 === 0 ? 'px-col-a' : 'px-col-b') : ''}
              onAdd={onAdd}
              onInspect={onInspect}
            />
          ))}
        </div>

        <div className="mt-[calc(var(--space-8)*1.5)] grid grid-cols-1 gap-[var(--space-3)] md:grid-cols-2">
          <div className="md:col-start-2">
            <button type="button" onClick={onOpenSearch} className="link-line">
              All {PRODUCTS.length} objects
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
