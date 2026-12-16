"use client";

import React from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Tracks cursor coordinates to drive a subtle Azurite radial highlight
 * behind card content via `.spot-surface` CSS custom properties.
 */
export function SpotlightCard({
  children,
  className = "",
  onMouseMove,
  ...props
}: SpotlightCardProps) {
  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  }

  return (
    <div {...props} onMouseMove={handleMouseMove} className={`spot-surface ${className}`}>
      {children}
    </div>
  );
}
