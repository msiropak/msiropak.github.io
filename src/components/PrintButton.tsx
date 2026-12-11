"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--accent)] underline-offset-4 hover:underline print:hidden"
    >
      <Printer className="h-3.5 w-3.5" strokeWidth={1.6} />
      <span>Print</span>
    </button>
  );
}
