"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export interface ImageDialogProps {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  caption?: string;
  showGrid?: boolean;
}

export default function ImageDialog({
  open,
  onClose,
  src,
  alt,
  caption,
  showGrid = false,
}: ImageDialogProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "Tab") {
        // Einziges interaktives Element im Dialog ist der Schließen-Button -> Fokus sicher halten
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  // Portal in <body>: entkoppelt den Dialog von den Stacking-Contexts der Seite
  // (PayPal-iFrame, Navbar), damit nichts mehr darüber liegt.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || "Vergrößerte Vorschau"}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-4 ring-1 ring-gray-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Vorschau schließen"
          className="absolute top-3 right-3 z-10 flex size-11 items-center justify-center rounded-full bg-black/85 text-white transition-colors hover:bg-black"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="relative overflow-hidden rounded-xl bg-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onContextMenu={(e) => e.preventDefault()}
            draggable={false}
            className="max-h-[65dvh] w-full object-contain select-none"
          />
          {showGrid && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute top-[11%] right-0 left-0 border-t border-dashed border-amber-500/85" />
              <div className="absolute top-[42%] right-0 left-0 border-t border-dashed border-black/50" />
              <div className="absolute top-[82%] right-0 left-0 border-t border-dashed border-amber-500/85" />
              <div className="absolute top-0 bottom-0 left-1/2 border-l border-dashed border-black/25" />
            </div>
          )}
        </div>

        {caption && (
          <p className="mt-3 text-center font-mono text-xs text-gray-600">{caption}</p>
        )}
      </div>
    </div>,
    document.body
  );
}
