"use client";

import { useEffect } from "react";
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
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || "Vergrößerte Vorschau"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-w-md rounded-2xl border border-line bg-surface p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Vorschau schließen"
          className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-ink/85 text-white transition-colors hover:bg-ink"
        >
          <X className="size-4" />
        </button>

        <div className="relative overflow-hidden rounded-xl bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onContextMenu={(e) => e.preventDefault()}
            draggable={false}
            className="max-h-[70vh] w-full object-contain select-none"
          />
          {showGrid && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute top-[11%] right-0 left-0 border-t border-dashed border-copper/80" />
              <div className="absolute top-[42%] right-0 left-0 border-t border-dashed border-cobalt/80" />
              <div className="absolute top-[82%] right-0 left-0 border-t border-dashed border-copper/80" />
              <div className="absolute top-0 bottom-0 left-1/2 border-l border-dashed border-cobalt/40" />
            </div>
          )}
        </div>

        {caption && (
          <p className="mt-3 text-center font-mono text-xs text-slate">{caption}</p>
        )}
      </div>
    </div>
  );
}
