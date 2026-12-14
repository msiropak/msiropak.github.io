"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]/50 hover:bg-[var(--surface)]"
    >
      {copied ? (
        <>
          <Check className="animate-pop h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.6} />
          <span>Email copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span className="font-mono-data">{email}</span>
        </>
      )}
    </button>
  );
}
