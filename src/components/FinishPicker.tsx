import { FINISHES, type FinishId } from '../data/catalog';

interface FinishPickerProps {
  label: string;
  finishes: FinishId[];
  value: FinishId;
  onChange: (finish: FinishId) => void;
  variant?: 'swatch' | 'chip';
}

export function FinishPicker({
  label,
  finishes,
  value,
  onChange,
  variant = 'swatch',
}: FinishPickerProps) {
  if (variant === 'chip') {
    return (
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-[var(--space-1)]">
        {finishes.map((id) => {
          const { label: name, token } = FINISHES[id];
          const active = id === value;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(id)}
              className={`inline-flex min-h-11 items-center gap-[var(--space-1)] border px-[var(--space-2)] text-xs font-semibold tracking-[0.04em] uppercase transition-colors duration-instant ${
                active
                  ? 'border-line bg-accent text-ink'
                  : 'border-line-subtle bg-strong text-ink hover:border-line'
              }`}
            >
              <span
                aria-hidden="true"
                style={{ backgroundColor: token }}
                className="h-3 w-3 border border-line-subtle"
              />
              {name}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div role="radiogroup" aria-label={label} className="-mr-[var(--space-2)] flex items-center sm:-mr-[var(--space-1)]">
      {finishes.map((id) => {
        const { label: name, token } = FINISHES[id];
        const active = id === value;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={name}
            title={name}
            onClick={() => onChange(id)}
            className="flex h-11 w-11 items-center justify-center sm:h-8 sm:w-7"
          >
            <span
              aria-hidden="true"
              style={{ backgroundColor: token }}
              className={`h-3.5 w-3.5 transition-transform duration-instant ${
                active
                  ? 'scale-110 ring-1 ring-line ring-offset-2 ring-offset-canvas'
                  : 'border border-line-subtle hover:scale-110'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
