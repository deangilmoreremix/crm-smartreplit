import { useEffect, useRef } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Open dialogs, newest last. Only the top-most one reacts to Escape and Tab.
const openDialogs: symbol[] = [];

/**
 * Keyboard behaviour shared by modal dialogs: Escape closes the top-most
 * dialog, Tab stays inside it, focus moves in when it opens and returns to
 * the element that opened it when it closes.
 *
 * Put the returned ref on the dialog panel together with role="dialog",
 * aria-modal="true", an accessible name and tabIndex={-1}. Call the hook
 * before any early `return null`.
 */
export const useModalA11y = (open: boolean, onClose: () => void) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const id = Symbol('dialog');
    openDialogs.push(id);
    const opener = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;

    // An autofocused field inside the dialog keeps focus; otherwise focus the panel.
    if (panel && !panel.contains(document.activeElement)) panel.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (openDialogs[openDialogs.length - 1] !== id) return;

      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        // getClientRects is empty for hidden elements but, unlike offsetParent, not for position: fixed ones
        (el) => el.getClientRects().length > 0
      );
      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const index = openDialogs.indexOf(id);
      if (index !== -1) openDialogs.splice(index, 1);
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [open]);

  return panelRef;
};
