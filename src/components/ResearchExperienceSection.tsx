import React from "react";
import { CV_DATA } from "@/data/portfolio";

function renderChemText(text: string): React.ReactNode {
  const parts = text.split(/(Fe3O4)/g);
  return parts.map((part, i) =>
    part === "Fe3O4" ? (
      <React.Fragment key={i}>
        Fe<sub>3</sub>O<sub>4</sub>
      </React.Fragment>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export function ResearchExperienceSection() {
  return (
    <section
      id="research-experience"
      className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16"
    >
      <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
        Research Experience
      </h2>

      <div className="card-interactive mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
        <div className="grid gap-6 divide-y divide-[var(--hairline)] md:grid-cols-2 md:divide-x md:divide-y-0">
          {CV_DATA.researchExperience.map((res, idx) => (
            <div
              key={res.role}
              className={`stagger-item space-y-2.5 ${idx === 0 ? "pt-1 md:pr-6" : "pt-5 md:pl-6 md:pt-1"}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">{res.role}</h3>
                <span className="font-mono-data shrink-0 text-xs font-medium text-[var(--accent)]">
                  {res.period}
                </span>
              </div>
              <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-[var(--muted)]">
                {res.bullets.map((bullet) => (
                  <li key={bullet}>{renderChemText(bullet)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
