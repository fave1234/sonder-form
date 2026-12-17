import { useState } from 'react';
import { ArrowUpRight, Check, Star } from 'lucide-react';
import {
  ALL_PRODUCTS,
  BESTSELLERS,
  FINISHES,
  FINISH_ORDER,
  type FinishId,
  type Product,
} from '../data/catalog';
import { Reveal } from './Reveal';

type CategoryFilter = 'All' | 'Desk Shelves' | 'Accessories';

const FILTERS: CategoryFilter[] = ['All', 'Desk Shelves', 'Accessories'];

interface BestsellersGridProps {
  onAddToBag: (product: Product, finish: FinishId) => void;
  onQuickView: (product: Product, finish: FinishId) => void;
  onOpenCatalog: () => void;
}

interface ProductPlateProps {
  product: Product;
  onAddToBag: (product: Product, finish: FinishId) => void;
  onQuickView: (product: Product, finish: FinishId) => void;
}

function ProductPlate({ product, onAddToBag, onQuickView }: ProductPlateProps) {
  const [selectedFinish, setSelectedFinish] = useState<FinishId>(product.defaultFinish);
  const [justAdded, setJustAdded] = useState(false);

  const finish = FINISHES[selectedFinish];
  const imageSrc = product.images[selectedFinish];

  const handleAdd = () => {
    onAddToBag(product, selectedFinish);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex h-full flex-col">
      {/* Sharp 0px full-bleed studio plate (Format Furniture 2x2 showcase style) */}
      <div className="relative aspect-[10/11] overflow-hidden bg-strong">
        <button
          type="button"
          onClick={() => onQuickView(product, selectedFinish)}
          aria-label={`View details for ${product.name} in ${finish.label}`}
          className="block h-full w-full text-left"
        >
          <img
            src={imageSrc}
            alt={`${product.name} in ${finish.label}`}
            width={1376}
            height={1712}
            className="h-full w-full object-cover object-center transition-transform duration-instant ease-out group-hover:scale-[1.03]"
          />
        </button>

        {/* Bottom-flush Add to Bag bar revealed on hover/focus (always visible on touch devices) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 transition-transform duration-instant [@media(hover:hover)]:translate-y-full [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-hover:translate-y-0">
          <button
            type="button"
            onClick={handleAdd}
            className={`sf-btn pointer-events-auto w-full justify-between border-x-0 border-b-0 px-[var(--space-3)] ${
              justAdded ? 'sf-btn-accent' : 'sf-btn-primary'
            }`}
          >
            {justAdded ? (
              <>
                <span className="inline-flex items-center gap-[var(--space-1)]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                  Added to Bag
                </span>
                <span>{finish.label}</span>
              </>
            ) : (
              <>
                <span>Add to Bag</span>
                <span className="tabular-nums">${product.price}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Flat typographic caption flush beneath image */}
      <div className="mt-[var(--space-2)] flex flex-col gap-[var(--space-1)]">
        <div className="flex items-baseline justify-between gap-[var(--space-2)]">
          <h3 className="text-sm leading-[19.6px] font-medium tracking-[0.02em] text-primary uppercase">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedFinish)}
              className="text-left transition-colors duration-instant hover:bg-accent"
            >
              {product.name}
            </button>
          </h3>
          <p className="shrink-0 text-sm font-medium tabular-nums text-primary">
            ${product.price}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[var(--space-2)]">
          {/* Finish metadata & rating */}
          <p className="flex items-center gap-[var(--space-1)] text-xs text-muted-ink">
            <span>{finish.label}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-0.5 text-primary">
              <Star className="h-2.5 w-2.5 fill-current" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-medium tabular-nums">{product.rating.toFixed(1)}</span>
            </span>
            <span>({product.reviewsCount} reviews)</span>
          </p>

          {/* Square material finish swatches */}
          <div
            role="radiogroup"
            aria-label={`${product.name} finish`}
            className="flex items-center"
          >
            {FINISH_ORDER.map((finishId) => {
              const option = FINISHES[finishId];
              const isSelected = finishId === selectedFinish;
              return (
                <button
                  key={finishId}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={option.label}
                  title={option.label}
                  onClick={() => setSelectedFinish(finishId)}
                  className="flex h-10 w-8 items-center justify-center sm:h-8 sm:w-6"
                >
                  <span
                    style={{ backgroundColor: option.swatchToken }}
                    className={`h-3.5 w-3.5 transition-transform duration-instant ${
                      isSelected
                        ? 'scale-110 ring-1 ring-line ring-offset-2 ring-offset-canvas'
                        : 'border border-line-subtle hover:scale-110'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

export function BestsellersGrid({
  onAddToBag,
  onQuickView,
  onOpenCatalog,
}: BestsellersGridProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const visibleProducts =
    filter === 'All'
      ? BESTSELLERS
      : BESTSELLERS.filter((item) => item.category === filter);

  return (
    <section
      id="bestsellers"
      className="bg-canvas pb-[var(--space-section-md)] lg:pb-[var(--space-section-lg)]"
    >
      <div className="sf-frame">
        <Reveal>
          <div className="flex flex-col justify-between gap-[var(--space-3)] sm:flex-row sm:items-end">
            <h2 className="text-lg leading-[1.12] font-medium tracking-[-0.015em] text-primary uppercase">
              Objects we are
              <br />
              proud of
            </h2>

            {/* Category filter strip */}
            <div
              role="group"
              aria-label="Filter collection by category"
              className="flex flex-wrap items-center gap-[var(--space-1)]"
            >
              {FILTERS.map((cat) => {
                const active = cat === filter;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(cat)}
                    className={`min-h-11 border px-[var(--space-2)] text-xs font-semibold tracking-[0.06em] uppercase transition-colors duration-instant ${
                      active
                        ? 'border-line bg-accent text-primary'
                        : 'border-line-subtle bg-transparent text-primary hover:border-line hover:bg-strong'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Oversized 2x2 architectural showcase grid */}
        <div
          id="desk-shelves"
          className="mt-[var(--space-6)] grid grid-cols-1 gap-x-[var(--space-3)] gap-y-[var(--space-8)] md:grid-cols-2 lg:mt-[var(--space-7)] lg:gap-y-[calc(var(--space-8)*1.5)]"
        >
          {visibleProducts.map((product, index) => (
            <Reveal key={product.id} delayMs={index * 60}>
              <ProductPlate
                product={product}
                onAddToBag={onAddToBag}
                onQuickView={onQuickView}
              />
            </Reveal>
          ))}
        </div>

        {/* Right-column aligned index CTA (Format Furniture alignment) */}
        <div className="mt-[var(--space-8)] grid grid-cols-1 gap-[var(--space-3)] md:grid-cols-2">
          <div className="md:col-start-2">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="sf-link-underline"
            >
              <span>View all our products ({ALL_PRODUCTS.length})</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
