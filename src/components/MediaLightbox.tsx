"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxSlide {
  src: string;
  caption: string;
  title?: string;
  subtitle?: string;
}

interface MediaLightboxProps {
  slides: LightboxSlide[];
  initialIndex?: number;
  heading?: string;
  onClose: () => void;
}

export function MediaLightbox({
  slides,
  initialIndex = 0,
  heading,
  onClose,
}: MediaLightboxProps) {
  const [index, setIndex] = useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, slides.length - 1))
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const current = slides[index];
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && hasMultiple) {
        setIndex((i) => (i + 1) % slides.length);
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        setIndex((i) => (i - 1 + slides.length) % slides.length);
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [hasMultiple, onClose, slides.length]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={heading ?? current.title ?? "Document and figure viewer"}
      onClick={onClose}
      className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0F223F]/88 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="animate-panel relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface-raised)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h3 className="truncate font-serif-display text-base font-semibold text-[var(--ink)] sm:text-lg">
              {current.title ?? heading ?? "Visual Record"}
            </h3>
            {current.subtitle ? (
              <p className="truncate text-xs text-[var(--muted)]">{current.subtitle}</p>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {hasMultiple ? (
              <span className="font-mono-data text-xs font-medium text-[var(--muted)]">
                {index + 1} / {slides.length}
              </span>
            ) : null}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="btn-tactile inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--hairline)] text-[var(--ink)] hover:bg-[var(--surface)]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Image viewport */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--surface)]/70 p-3 sm:p-5">
          <img
            key={current.src}
            src={current.src}
            alt={current.caption}
            decoding="async"
            className="animate-panel max-h-[68vh] w-auto max-w-full rounded-lg border border-[var(--hairline)] bg-white object-contain"
          />

          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
                aria-label="Previous image"
                className="btn-tactile group absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-raised)]/95 text-[var(--ink)] hover:bg-white sm:h-10 sm:w-10"
              >
                <ChevronLeft
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.6}
                />
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % slides.length)}
                aria-label="Next image"
                className="btn-tactile group absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-raised)]/95 text-[var(--ink)] hover:bg-white sm:h-10 sm:w-10"
              >
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                />
              </button>
            </>
          ) : null}
        </div>

        {/* Footer caption */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] bg-[var(--surface-raised)] px-4 py-3 text-xs text-[var(--muted)] sm:px-5">
          <span>{current.caption}</span>
          {hasMultiple ? (
            <span className="font-mono-data text-[var(--muted)]">
              Use Left / Right arrows or Esc
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
