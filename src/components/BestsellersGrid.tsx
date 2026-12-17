import { useState } from 'react';
import { Check, Star } from 'lucide-react';
import {
  BESTSELLERS,
  FINISHES,
  FINISH_ORDER,
  type FinishId,
  type Product,
} from '../data/catalog';
import { Reveal } from './Reveal';

interface BestsellersGridProps {
  onAddToBag: (product: Product, finish: FinishId) => void;
  onQuickView: (product: Product, finish: FinishId) => void;
}

interface ProductCardProps {
  product: Product;
  onAddToBag: (product: Product, finish: FinishId) => void;
  onQuickView: (product: Product, finish: FinishId) => void;
}

function ProductCard({ product, onAddToBag, onQuickView }: ProductCardProps) {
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
    <article className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-border bg-surface transition-shadow duration-300 hover:shadow-[0_14px_36px_rgba(27,26,23,0.06)]">
      {/* Studio product image area */}
      <div className="relative aspect-[4/5] overflow-hidden bg-studio">
        <button
          type="button"
          onClick={() => onQuickView(product, selectedFinish)}
          aria-label={`View details for ${product.name} in ${finish.label}`}
          className="block h-full w-full text-left focus-visible:outline-offset-[-3px]"
        >
          <img
            src={imageSrc}
            alt={`${product.name} in ${finish.label}`}
            width={926}
            height={1152}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.045]"
          />
        </button>

        {/* Add to Bag revealed smoothly on hover (always accessible on touch devices) */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 transition-all duration-300 ease-out [@media(hover:hover)]:translate-y-2.5 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
          <button
            type="button"
            onClick={handleAdd}
            className={`pointer-events-auto flex min-h-11 w-full items-center justify-center gap-2 rounded-[4px] px-4 py-2.5 text-[14px] font-semibold tracking-[0.025em] text-white shadow-[0_6px_18px_rgba(27,26,23,0.18)] transition-colors duration-200 ${
              justAdded
                ? 'bg-walnut'
                : 'bg-forest hover:bg-forest-hover active:bg-forest-hover'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" strokeWidth={2.2} />
                <span>Added to Bag</span>
              </>
            ) : (
              <span>Add to Bag</span>
            )}
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Material swatch dots */}
        <div className="flex items-center justify-between gap-2">
          <div
            role="radiogroup"
            aria-label={`${product.name} finish`}
            className="-ml-2.5 flex items-center sm:-ml-1.5"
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
                  className="flex h-11 w-10 items-center justify-center rounded-full focus-visible:outline-offset-[-4px] sm:h-8 sm:w-7"
                >
                  <span
                    style={{ backgroundColor: option.swatchHex }}
                    className={`h-4 w-4 rounded-full transition-all duration-150 ${
                      isSelected
                        ? 'ring-1 ring-ink ring-offset-2 ring-offset-surface'
                        : 'border border-ink/15 hover:scale-110'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="text-[12.5px] font-medium text-muted">
            {finish.label}
          </span>
        </div>

        {/* Product title */}
        <h3 className="font-editorial mt-2 text-[20px] leading-[1.28] font-medium tracking-[-0.01em] text-ink xl:text-[22px]">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedFinish)}
            className="text-left transition-colors duration-200 hover:text-walnut"
          >
            {product.name}
          </button>
        </h3>

        {/* Rating & price anchored to bottom baseline */}
        <div className="mt-auto pt-4">
          <div className="flex items-center gap-1.5 text-[13.5px] leading-none">
            <Star
              className="h-3.5 w-3.5 fill-walnut text-walnut"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="font-semibold text-ink">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-muted">
              ({product.reviewsCount} reviews)
            </span>
          </div>

          <p className="mt-2.5 text-[16px] font-semibold tracking-[0.01em] text-ink">
            ${product.price}
          </p>
        </div>
      </div>
    </article>
  );
}

export function BestsellersGrid({
  onAddToBag,
  onQuickView,
}: BestsellersGridProps) {
  return (
    <section
      id="bestsellers"
      className="border-t border-border/70 bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="container-sf">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.16em] text-walnut uppercase">
                THE COLLECTION
              </p>
              <h2 className="font-editorial mt-2.5 text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[40px] lg:leading-[1.14]">
                Bestsellers
              </h2>
            </div>
            <p className="max-w-[340px] text-[14px] leading-[1.6] text-muted sm:text-right">
              Foundational pieces crafted to integrate seamlessly across every finish.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {BESTSELLERS.map((product, index) => (
            <Reveal key={product.id} delayMs={index * 70} className="h-full">
              <ProductCard
                product={product}
                onAddToBag={onAddToBag}
                onQuickView={onQuickView}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
