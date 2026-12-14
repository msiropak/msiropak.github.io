"use client";

import React, { useState } from "react";
import { MoleculeViewer } from "@/components/MoleculeViewer";
import { PROFILE } from "@/data/portfolio";
import { MOLECULES } from "@/data/molecules";

export function ResearchWorkbenchSection() {
  const [selectedMolId, setSelectedMolId] = useState<string>(MOLECULES[0].id);

  const activeMolecule =
    MOLECULES.find((m) => m.id === selectedMolId) ?? MOLECULES[0];

  return (
    <section id="research" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
            Research Interests
          </h2>

          <div className="mt-6 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {PROFILE.researchInterests.map((item) => {
              const linkedMol =
                MOLECULES.find((m) => m.researchTopic === item.title) ?? MOLECULES[0];
              const isSelected = activeMolecule.id === linkedMol.id;

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelectedMolId(linkedMol.id)}
                  aria-pressed={isSelected}
                  className={`pill-interactive block w-full cursor-pointer border-l-2 px-3 py-4 text-left ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--surface)]/80"
                      : "border-transparent hover:border-[var(--accent)]/40 hover:bg-[var(--surface)]/35"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
                    <span
                      className={`font-mono-data rounded px-2 py-0.5 text-xs ${
                        isSelected
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "text-[var(--accent)]"
                      }`}
                    >
                      3D: {linkedMol.name}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-2.5">
              <span className="text-xs font-semibold text-[var(--ink)]">
                Interactive 3D Molecular Workbench
              </span>
              <span className="font-mono-data text-xs text-[var(--muted)]">
                Aligned: {activeMolecule.researchTopic.split(",")[0]}
              </span>
            </div>
            <MoleculeViewer
              selectedId={selectedMolId}
              onSelectId={setSelectedMolId}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
