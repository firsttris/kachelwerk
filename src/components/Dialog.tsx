import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';

interface DialogProps {
  label: string;
  onClose: () => void;
  children: ComponentChildren;
}

// A tile's own dialog, shown while it is rendered. The browser's <dialog>
// lies in the top layer: above HA's pop-ups, and not cut off by the card's
// or a pop-up's edges. Escape and a tap beside it close it.
export const Dialog = ({ label, onClose, children }: DialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      className="m-auto w-[min(92vw,340px)] overflow-visible bg-transparent p-0 text-foreground backdrop:bg-black/60"
    >
      {children}
    </dialog>
  );
};
