import { useEffect, useRef } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

let locks = 0;

/* Stops the page scrolling and pads it by the scrollbar's width (via
   --glz-sbw), so nothing jumps sideways when the scrollbar disappears. */
function lockScroll() {
  const root = document.documentElement;
  if (locks === 0) {
    root.style.setProperty('--glz-sbw', `${window.innerWidth - root.clientWidth}px`);
    root.style.overflow = 'hidden';
  }
  locks += 1;
  return () => {
    locks -= 1;
    if (locks === 0) {
      root.style.overflow = '';
      root.style.removeProperty('--glz-sbw');
    }
  };
}

/* Behaviour shared by the product modal, gallery lightbox and mobile menu:
   scroll lock, Escape to close, Tab kept inside `ref`, and focus returned to
   whatever opened it (or to `returnFocusId`). */
export function useDialog(open, onClose, { ref, onKey, returnFocusId } = {}) {
  const handlers = useRef({ onClose, onKey });
  useEffect(() => {
    handlers.current = { onClose, onKey };
  });

  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const unlock = lockScroll();
    const items = () => [...(ref?.current?.querySelectorAll(FOCUSABLE) ?? [])];
    (ref?.current?.querySelector('[data-autofocus]') ?? items()[0])?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handlers.current.onClose();
        return;
      }
      if (e.key === 'Tab') {
        const list = items();
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        const inside = ref.current.contains(document.activeElement);
        if (e.shiftKey && (!inside || document.activeElement === first)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
          e.preventDefault();
          first.focus();
        }
        return;
      }
      handlers.current.onKey?.(e);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      unlock();
      const target = document.getElementById(returnFocusId) ?? opener;
      if (target?.isConnected && target !== document.body) target.focus({ preventScroll: true });
    };
  }, [open, ref, returnFocusId]);
}
