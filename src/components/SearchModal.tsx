import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-12 pb-8 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="animate-scale-in relative flex max-h-[82vh] w-full max-w-[680px] flex-col overflow-hidden rounded-[8px] border border-border bg-canvas shadow-2xl">
        {/* Input bar */}
        <div className="flex items-center gap-3 border-b border-border bg-surface px-5 py-3">
          <Search className="h-5 w-5 shrink-0 text-muted" strokeWidth={1.6} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search walnut shelves, monitor arms, MagSafe docks..."
            className="h-11 flex-1 bg-transparent text-[15px] text-ink placeholder:text-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="-mr-1 inline-flex h-11 w-11 items-center justify-center rounded-[4px] text-ink transition-colors hover:bg-ink/5 hover:text-walnut"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Suggestions */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border/70 px-5 py-3">
          <span className="text-[11.5px] font-semibold tracking-[0.12em] text-muted uppercase">
            Popular:
          </span>
          {SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-[4px] border border-border bg-surface px-2.5 py-1 text-[12.5px] text-ink/85 transition-colors hover:border-walnut/50 hover:text-walnut"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-5">
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-editorial text-[20px] font-medium text-ink">
                No pieces match &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1.5 text-[14px] text-muted">
                Try searching for walnut, shelf, arm, mat, or cable canal.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {results.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center gap-4 rounded-[8px] border border-border bg-surface p-3 transition-colors hover:border-walnut/40"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product, product.defaultFinish);
                    }}
                    className="h-16 w-16 shrink-0 overflow-hidden rounded-[6px] bg-studio"
                  >
                    <img
                      src={product.images[product.defaultFinish]}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                      {product.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product, product.defaultFinish);
                      }}
                      className="font-editorial block truncate text-left text-[17px] font-medium text-ink transition-colors hover:text-walnut"
                    >
                      {product.name}
                    </button>
                    <p className="mt-0.5 text-[13.5px] font-semibold text-ink">
                      ${product.price}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onAddToBag(product, product.defaultFinish);
                    }}
                    className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-[4px] bg-forest px-3.5 text-[13px] font-semibold tracking-[0.02em] text-white transition-colors hover:bg-forest-hover"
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
