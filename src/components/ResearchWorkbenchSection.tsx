import React from "react";
import { PROFILE } from "@/data/portfolio";
import { SpotlightCard } from "@/components/SpotlightCard";

export function ResearchWorkbenchSection() {
  return (
    <section id="research" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
        Research Interests
      </h2>

      <div className="card-interactive mt-6 overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)]">
        <div className="grid divide-y divide-[var(--hairline)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PROFILE.researchInterests.map((item) => (
            <SpotlightCard
              key={item.title}
              className="stagger-item space-y-2 p-5 transition-colors duration-200 sm:p-6"
            >
              <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
