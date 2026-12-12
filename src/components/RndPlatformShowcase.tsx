import React from "react";
import { COMPETENCIES } from "@/data/portfolio";

interface ExperiencePillar {
  index: string;
  title: string;
  description: string;
  tags: string[];
}

const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    index: "01",
    title: "ACME R&D Intelligence Platform",
    description:
      "Co-developed an internal web application unifying pharmaceutical literature synthesis, API/excipient compatibility assessment, biopharmaceutics modeling (PBBM/IVIVC), stability extrapolation, DoE optimization, and analytical USP column tools.",
    tags: ["API Compatibility", "PBBM / IVIVC", "Stability", "DoE", "USP Columns"],
  },
  ...COMPETENCIES.map((comp, idx) => ({
    index: String(idx + 2).padStart(2, "0"),
    title: comp.title,
    description: comp.evidence,
    tags: comp.tools,
  })),
];

export function RndPlatformShowcase() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
        Experience
      </h2>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)]">
        {/* Unified role header tying all three pillars to The ACME Laboratories Ltd. */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-[var(--hairline)] bg-[var(--surface)]/50 px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h3 className="text-base font-semibold text-[var(--ink)]">
              Executive, Analytical Research &amp; Development
            </h3>
            <span aria-hidden="true" className="text-[var(--hairline-strong)]">
              ·
            </span>
            <span className="text-sm font-medium text-[var(--muted)]">
              The ACME Laboratories Ltd.
            </span>
          </div>
          <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
            May 2025 – Present
          </span>
        </div>

        {/* Equal 3-column grid so all three Experience points share the same typography and rhythm */}
        <div className="grid divide-y divide-[var(--hairline)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <div key={pillar.title} className="flex flex-col justify-between gap-5 p-5 sm:p-6">
              <div className="space-y-2">
                <div className="font-mono-data text-xs font-medium text-[var(--accent)]">
                  {pillar.index}
                </div>
                <h4 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                  {pillar.title}
                </h4>
                <p className="text-xs leading-relaxed text-[var(--muted)]">
                  {pillar.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-data rounded-md bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--ink)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
