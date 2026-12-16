import React from "react";
import { CV_DATA } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
        Skills
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {CV_DATA.skillRows.map((row) => (
          <SpotlightCard
            key={row.label}
            className="card-interactive stagger-item rounded-2xl border border-[var(--hairline)] border-l-2 border-l-[var(--accent)] bg-[var(--surface-raised)] p-5 sm:p-6"
          >
            <h3 className="text-sm font-semibold text-[var(--ink)]">{row.label}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted)]">{row.values}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
