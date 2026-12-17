import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ALL_PRODUCTS, type FinishId, type Product } from '../data/catalog';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product, finish: FinishId) => void;
  onAddToBag: (product: Product, finish: FinishId) => void;
}

const SUGGESTIONS = ['Apex Desk Shelf', 'Monitor Arm', 'Desk Mat', 'MagSafe', 'Complete System'];

export function SearchModal({
  open,
  onClose,
  onSelectProduct,
  onAddToBag,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q),
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-[var(--space-3)] pt-[var(--space-8)] sm:pt-[calc(var(--space-8)*2)]"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
    >
      <div
        className="sf-backdrop-soft animate-fade-in fixed inset-0"
        onClick={onClose}
      />

      <div className="animate-scale-in relative flex max-h-[82vh] w-full max-w-[760px] flex-col overflow-hidden border border-line bg-canvas">
        {/* Search header */}
        <div className="flex items-center gap-[var(--space-2)] border-b border-line bg-strong px-[var(--space-4)] py-[var(--space-2)]">
          <Search className="h-[18px] w-[18px] shrink-0 text-primary" strokeWidth={1.6} aria-hidden="true" />
          <label htmlFor="catalog-search-input" className="sr-only">
            Search Sonder Form catalog
          </label>
          <input
            id="catalog-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search walnut shelves, monitor arms, MagSafe docks..."
            className="min-h-11 flex-1 bg-transparent text-sm text-primary placeholder:text-muted-ink focus-visible:outline-none focus-visible:shadow-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalog search"
            className="-mr-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center text-primary transition-colors duration-instant hover:bg-accent"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Popular filters */}
        <div className="flex flex-wrap items-center gap-[var(--space-1)] border-b border-line-subtle px-[var(--space-4)] py-[var(--space-2)]">
          <span className="mr-[var(--space-1)] text-xs font-semibold tracking-[0.06em] text-muted-ink uppercase">
            Index:
          </span>
          {SUGGESTIONS.map((term) => {
            const active = query.trim().toLowerCase() === term.toLowerCase();
            return (
              <button
                key={term}
                type="button"
                aria-pressed={active}
                onClick={() => setQuery(active ? '' : term)}
                className={`border px-[var(--space-2)] py-[var(--space-1)] text-xs font-medium transition-colors duration-instant ${
                  active
                    ? 'border-line bg-accent text-primary'
                    : 'border-line-subtle bg-strong text-primary hover:border-line hover:bg-accent'
                }`}
              >
                {term}
              </button>
            );
          })}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-[var(--space-4)]">
          {results.length === 0 ? (
            <div className="py-[var(--space-8)] text-center">
              <p className="text-md font-medium text-primary uppercase">
                No pieces match &ldquo;{query}&rdquo;
              </p>
              <p className="mt-[var(--space-1)] text-sm text-muted-ink">
                Try searching for walnut, shelf, arm, mat, or cable canal.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="sf-btn sf-btn-secondary mt-[var(--space-4)]"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-line-subtle">
              {results.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center gap-[var(--space-3)] py-[var(--space-2)] first:pt-0 last:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product, product.defaultFinish);
                    }}
                    className="h-16 w-16 shrink-0 overflow-hidden bg-strong"
                  >
                    <img
                      src={product.images[product.defaultFinish]}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-[var(--space-1)]">
                      <span className="sf-tag sf-tag-neutral">{product.category}</span>
                      {product.id === 'complete-apex-system' && (
                        <span className="sf-tag sf-tag-accent">Save $80</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product, product.defaultFinish);
                      }}
                      className="mt-1 inline-flex max-w-full items-center gap-1 truncate text-left text-sm font-medium tracking-[0.01em] text-primary uppercase transition-colors duration-instant hover:bg-accent"
                    >
                      <span className="truncate">{product.name}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    <p className="text-xs font-medium tabular-nums text-muted-ink">
                      ${product.price} · {product.dimensions}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onAddToBag(product, product.defaultFinish);
                    }}
                    className="sf-btn sf-btn-primary shrink-0"
                  >
                    Add
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
