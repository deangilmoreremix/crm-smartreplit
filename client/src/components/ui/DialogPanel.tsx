import React from 'react';
import { useModalA11y } from '../../hooks/useModalA11y';

type DialogPanelProps = {
  onClose: () => void;
  label: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * The panel of a modal that is rendered only while it is open. Adds the
 * dialog role, an accessible name, Escape to close, a Tab focus loop and
 * focus return. The overlay and backdrop stay with the caller.
 */
export const DialogPanel = ({ onClose, label, className = '', children }: DialogPanelProps) => {
  const panelRef = useModalA11y(true, onClose);
  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      className={`outline-none ${className}`}
    >
      {children}
    </div>
  );
};
