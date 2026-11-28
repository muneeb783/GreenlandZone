import { useEffect } from 'react';

/* Locks page scroll and closes on Escape while a dialog is open. */
export function useDialog(open, onClose, onKey) {
  useEffect(() => {
    if (!open) return undefined;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      else if (onKey) onKey(e);
    };
    window.addEventListener('keydown', handler);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', handler);
    };
  }, [open, onClose, onKey]);
}
