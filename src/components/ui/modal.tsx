"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
};

export function Modal({ open, onClose, labelledBy, className = "", children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    const overflow = document.documentElement.style.overflow;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = overflow;
      if (previousFocus instanceof HTMLElement && previousFocus !== document.body && previousFocus.isConnected && previousFocus.getClientRects().length) {
        previousFocus.focus();
      } else {
        const mobileTrigger = document.querySelector<HTMLElement>(".mobile-menu-trigger");
        const fallback = mobileTrigger?.getClientRects().length ? mobileTrigger : document.querySelector<HTMLElement>(".audience-disclosure summary");
        fallback?.focus();
      }
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={labelledBy}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const items = [...event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((item) => item.getClientRects().length);
        const first = items[0];
        const last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <button className="icon-button modal-close" ref={closeRef} onClick={onClose} aria-label="Close dialog">
        <X size={22} aria-hidden="true" />
      </button>
      <div className="modal-body">{children}</div>
    </dialog>
  );
}
