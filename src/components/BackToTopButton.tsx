"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setVisible(window.scrollY > 420);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className={`btn-tactile group fixed bottom-5 right-5 z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-raised)]/95 px-3 py-2 text-xs font-medium text-[var(--ink)] shadow-sm backdrop-blur-sm hover:border-[var(--accent)] hover:bg-white print:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp
        className="h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:-translate-y-0.5"
        strokeWidth={1.8}
      />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}
