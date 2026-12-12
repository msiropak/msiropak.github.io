import React from "react";
import { COMPETENCIES } from "@/data/portfolio";

export function RndPlatformShowcase() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <div className="max-w-[68ch]">
        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          Experience
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          Executive, Analytical Research &amp; Development at The ACME Laboratories Ltd. (May 2025 – Present).
        </p>
      </div>

      {/* ACME R&D Intelligence Flagship Project */}
      <div className="mt-8 border-t border-[var(--hairline)] py-7">
        <div className="max-w-[78ch] space-y-3">
          <h3 className="font-serif-display text-xl font-semibold text-[var(--ink)]">
            ACME R&amp;D Intelligence Platform
          </h3>

          <p className="text-sm leading-relaxed text-[var(--muted)]">
            Co-developed an internal web application unifying pharmaceutical literature synthesis, API/excipient compatibility assessment, biopharmaceutics modeling (PBBM/IVIVC), stability extrapolation, DoE optimization, and analytical USP column tools.
          </p>
        </div>
      </div>

      {/* Regulated analytical & quality execution */}
      <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] md:grid md:grid-cols-2 md:divide-y-0">
          {COMPETENCIES.map((comp, idx) => (
            <div
              key={comp.title}
              className={`flex flex-col justify-between py-5 ${
                idx % 2 === 0 ? "md:border-r md:border-[var(--hairline)] md:pr-6" : "md:pl-6"
              }`}
            >
              <div>
                <h4 className="text-base font-semibold text-[var(--ink)]">{comp.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{comp.evidence}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {comp.tools.map((t) => (
                  <span
                    key={t}
                    className="font-mono-data rounded-md bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--ink)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
    </section>
  );
}
