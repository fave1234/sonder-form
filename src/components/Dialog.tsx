import { useEffect, useRef, type ReactNode } from 'react';
import { setScrollLocked } from '../lib/scroll';

interface DialogProps {
  open: boolean;
  label: string;
  align?: 'center' | 'top' | 'left' | 'right';
  dark?: boolean;
  onClose: () => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  children: ReactNode;
}

const WRAP: Record<NonNullable<DialogProps['align']>, string> = {
  center: 'items-center justify-center p-[var(--space-3)] sm:p-[var(--space-4)]',
  top: 'items-start justify-center p-[var(--space-3)] pt-[var(--space-8)] sm:pt-[var(--band-sm)]',
  left: 'justify-start',
  right: 'justify-end',
};

export function Dialog({
  open,
  label,
  align = 'center',
  dark = false,
  onClose,
  onKeyDown,
  children,
}: DialogProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setScrollLocked(true);

    // Move focus inside only if a child hasn't already claimed it (e.g. search input).
    const frame = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (panel && !panel.contains(document.activeElement)) {
        panel.focus();
      }
    });

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      onKeyDown?.(event);
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      setScrollLocked(false);
      window.removeEventListener('keydown', handleKey);
      previous?.focus();
    };
  }, [open, onClose, onKeyDown]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      data-lenis-prevent
      className={`fixed inset-0 z-50 flex ${WRAP[align]}`}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 ${dark ? 'backdrop-dark' : 'backdrop'}`}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`pointer-events-none relative flex max-h-full w-full justify-center focus:shadow-none focus:outline-none [&>*]:pointer-events-auto ${
          align === 'left' || align === 'right' ? 'h-full w-auto max-w-full' : ''
        } ${dark ? 'on-dark' : ''}`}
      >
        {children}
      </div>
    </div>
  );
}
