import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS, productImage, type FinishId, type Product } from '../data/catalog';
import { formatPrice } from '../lib/store';
import { Dialog } from './Dialog';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onInspect: (product: Product, finish: FinishId) => void;
  onAdd: (productId: string, finish: FinishId) => void;
}

const TERMS = ['Shelf', 'Arm', 'Mat', 'MagSafe', 'System'];

export function SearchDialog({ open, onClose, onInspect, onAdd }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <Dialog open={open} align="top" label="Search catalog" onClose={onClose}>
      <div className="flex max-h-[80vh] w-[min(680px,100%)] flex-col overflow-hidden border border-line bg-canvas">
        <div className="flex items-center gap-[var(--space-2)] border-b border-line bg-strong px-[var(--space-4)] py-[var(--space-1)]">
          <Search className="h-[18px] w-[18px] shrink-0" strokeWidth={1.6} aria-hidden="true" />
          <label htmlFor="catalog-search" className="sr-only">
            Search catalog
          </label>
          <input
            id="catalog-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="min-h-11 flex-1 bg-transparent text-sm text-ink placeholder:text-muted focus-visible:outline-none focus-visible:shadow-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="-mr-[var(--space-1)] inline-flex min-h-11 min-w-11 items-center justify-center hover:bg-accent"
          >
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-wrap gap-[var(--space-1)] border-b border-line-subtle px-[var(--space-4)] py-[var(--space-2)]">
          {TERMS.map((term) => {
            const active = query.trim().toLowerCase() === term.toLowerCase();
            return (
              <button
                key={term}
                type="button"
                aria-pressed={active}
                onClick={() => setQuery(active ? '' : term)}
                className={`min-h-11 border px-[var(--space-2)] py-[var(--space-1)] text-xs font-medium uppercase transition-colors duration-instant sm:min-h-8 ${
                  active
                    ? 'border-line bg-accent'
                    : 'border-line-subtle bg-strong hover:border-line'
                }`}
              >
                {term}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-[var(--space-4)]">
          {results.length === 0 ? (
            <div className="py-[var(--space-7)] text-center">
              <p className="text-md font-medium uppercase">No matches</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="btn btn-ghost mt-[var(--space-3)]"
              >
                Reset
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-line-subtle">
              {results.map((product) => {
                const defaultFinish = product.finishes[0];
                return (
                  <li
                    key={product.id}
                    className="flex items-center gap-[var(--space-3)] py-[var(--space-2)] first:pt-0 last:pb-0"
                  >
                    <button
                      type="button"
                      onClick={() => onInspect(product, defaultFinish)}
                      aria-label={product.name}
                      className="h-14 w-14 shrink-0 overflow-hidden bg-strong"
                    >
                      <img
                        src={productImage(product, defaultFinish)}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onInspect(product, defaultFinish)}
                        className="block max-w-full truncate text-left text-sm font-medium uppercase hover:bg-accent"
                      >
                        {product.name}
                      </button>
                      <p className="text-xs text-muted tabular-nums">
                        {product.category} · {formatPrice(product.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAdd(product.id, defaultFinish)}
                      className="btn btn-primary shrink-0"
                    >
                      Add
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </Dialog>
  );
}
