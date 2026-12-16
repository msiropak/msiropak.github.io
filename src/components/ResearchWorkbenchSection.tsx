"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";

type ResearchTopicId = "materials" | "aiml" | "compchem";

interface MaterialBenchmark {
  id: string;
  label: string;
  target: string;
  journal: string;
  stats: { label: string; value: string }[];
  highlight: string;
  characterization: string[];
}

const MATERIAL_SYSTEMS: MaterialBenchmark[] = [
  {
    id: "fe3o4-scb",
    label: "Fe₃O₄/Sugarcane Bagasse",
    target: "Rhodamine B remediation",
    journal: "Colloids Surf. A · 2025",
    stats: [
      { label: "Max removal", value: "93.6%" },
      { label: "Langmuir qm", value: "106.38 mg/g" },
      { label: "4-cycle NaOH", value: "78.13%" },
    ],
    highlight:
      "Magnetically separable nanocomposite synthesized via co-precipitation; followed pseudo-second-order kinetics (R² = 0.9997) and Freundlich multilayer adsorption (R² = 0.9998) at pHpzc 4.53.",
    characterization: ["PXRD (FCC Fe₃O₄)", "FT-IR", "FE-SEM", "VSM", "BET N₂", "pHpzc"],
  },
  {
    id: "agro-cv",
    label: "SCB / RH / TW Biosorbents",
    target: "Crystal Violet adsorption",
    journal: "Asian J. Chem. · 2025",
    stats: [
      { label: "SCB qm", value: "61.35 mg/g" },
      { label: "Rice husk qm", value: "58.82 mg/g" },
      { label: "Tea waste qm", value: "53.19 mg/g" },
    ],
    highlight:
      "Comparative agricultural waste biosorption at 40 ppm dye, 1 g/L dose, pH 9, 30 °C; equilibrium matched the Langmuir isotherm with spontaneous negative ΔG°.",
    characterization: ["FTIR", "FE-SEM", "XRD", "BET", "pHpzc", "UV-Vis"],
  },
  {
    id: "peel-metals",
    label: "Banana & Orange Peel",
    target: "Pb(II), Cu(II) & Cr uptake",
    journal: "Desalin. Water Treat. · 2026",
    stats: [
      { label: "Pb(II) (BP)", value: "95.0%" },
      { label: "Cu(II) (BP)", value: "91.8%" },
      { label: "Total Cr (OP)", value: "86.8%" },
    ],
    highlight:
      "Low-cost heavy-metal remediation across pH gradients; pre- and post-adsorption SEM and FTIR confirmed complexation via hydroxyl, carboxyl, and carbonyl groups.",
    characterization: ["AAS", "SEM", "FTIR", "pH profiling"],
  },
];

const AI_PIPELINE_STAGES = [
  {
    step: "01",
    title: "QSAR / ADMET & Structure–Property Modeling",
    summary:
      "Python molecular descriptor pipelines predicting aqueous solubility, blood–brain barrier permeability, toxicity flags, and adsorption performance prior to synthesis.",
    tools: ["Python", "QSAR / ADMET", "Statistical Regression", "Data Cleaning"],
  },
  {
    step: "02",
    title: "DoE & Biopharmaceutics Optimization",
    summary:
      "Design of Experiments (DoE), stability extrapolation, dissolution IVIVC correlation, and PBBM modeling connecting formulation variables with analytical outcomes.",
    tools: ["DoE", "PBBM / IVIVC", "Stability Modeling", "SQL / Power BI"],
  },
  {
    step: "03",
    title: "Scientific Web Platforms & Agentic Workflows",
    summary:
      "Co-developed ACME R&D Intelligence (Django, React, PostgreSQL) and building LangChain + n8n tool-integrated workflows for literature synthesis and excipient compatibility.",
    tools: ["Django", "REST APIs", "LangChain", "n8n", "React"],
  },
];

const COMP_CHEM_PILLARS = [
  {
    title: "Quantum & Electronic Structure (DFT)",
    detail:
      "Molecular geometry optimization, frontier orbital energy analysis, and functional-group reactivity estimation using Gaussian and Avogadro.",
    tags: ["Gaussian", "Avogadro", "DFT"],
  },
  {
    title: "Molecular Docking & MD Simulation",
    detail:
      "Structure-based virtual screening, binding-pose inspection, and molecular dynamics workflows developed during intensive CADD training.",
    tags: ["PyRx", "PyMOL", "Discovery Studio", "Materials Studio"],
  },
  {
    title: "DMPK & Translational Screening",
    detail:
      "Combining pharmacokinetic and drug-metabolism reasoning with computational binding scores to prioritize viable preclinical candidates.",
    tags: ["DMPK", "Virtual Screening", "Binding Affinity"],
  },
];

const TOPIC_MAP: { id: ResearchTopicId; title: string; badge: string }[] = [
  {
    id: "materials",
    title: "Porous Materials, MOFs & Nanocomposites",
    badge: "Materials · 3 Papers",
  },
  {
    id: "aiml",
    title: "AI & Machine Learning for Chemistry",
    badge: "Python · QSAR · Agents",
  },
  {
    id: "compchem",
    title: "Computational Chemistry & Drug Design",
    badge: "DFT · Docking · MD",
  },
];

export function ResearchWorkbenchSection() {
  const [activeTopic, setActiveTopic] = useState<ResearchTopicId>("materials");
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>(MATERIAL_SYSTEMS[0].id);

  const activeMaterial =
    MATERIAL_SYSTEMS.find((m) => m.id === selectedMaterialId) ?? MATERIAL_SYSTEMS[0];

  return (
    <section id="research" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: 3 clickable research interest tracks */}
        <div className="min-w-0 lg:col-span-5">
          <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
            Research Interests
          </h2>

          <div className="mt-6 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
            {PROFILE.researchInterests.map((item) => {
              const topic =
                TOPIC_MAP.find((t) => t.title === item.title) ?? TOPIC_MAP[0];
              const isSelected = activeTopic === topic.id;

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveTopic(topic.id)}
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
                      {topic.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Deep-dive interactive research explorer */}
        <div className="min-w-0 lg:col-span-7">
          <div className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            {activeTopic === "materials" ? (
              <div key="materials" className="animate-panel space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                  <div>
                    <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
                      EXPERIMENTAL BENCHMARKS &amp; TARGET MOFs
                    </span>
                    <h3 className="font-serif-display text-lg font-semibold text-[var(--ink)] sm:text-xl">
                      Porous Adsorbents &amp; MOF Direction
                    </h3>
                  </div>
                  <span className="font-mono-data rounded-md bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]">
                    {activeMaterial.journal}
                  </span>
                </div>

                {/* System switcher pills */}
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select adsorbent benchmark">
                  {MATERIAL_SYSTEMS.map((sys) => {
                    const active = sys.id === activeMaterial.id;
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedMaterialId(sys.id)}
                        className={`btn-tactile pill-interactive cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium ${
                          active
                            ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                            : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[#D8E5F0]"
                        }`}
                      >
                        {sys.label}
                      </button>
                    );
                  })}
                </div>

                {/* Verified experimental metrics */}
                <div key={activeMaterial.id} className="animate-panel space-y-4">
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {activeMaterial.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-xl border border-[var(--hairline)] bg-[var(--bg)] p-3"
                      >
                        <div className="font-mono-data text-base font-semibold text-[var(--ink)] sm:text-lg">
                          {st.value}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--muted)]">{st.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-[var(--ink)]">
                      Target: <span className="font-normal text-[var(--muted)]">{activeMaterial.target}</span>
                    </div>
                    <p className="text-[13px] leading-relaxed text-[var(--muted)]">
                      {activeMaterial.highlight}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeMaterial.characterization.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-data pill-interactive rounded-md bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Next-stage MOF & Aerogel direction */}
                <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)]/55 p-3.5">
                  <div className="text-xs font-semibold text-[var(--ink)]">
                    Current Materials Frontier: Water-Stable MOFs &amp; Biopolymer Aerogels
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                    Extending bio-waste nanocellulose and Fe₃O₄ hybrid composites toward tunable ZIF-8 and Fe/Cr/Zr/Ti-MOFs for high-capacity adsorption and visible-light photocatalysis.
                  </p>
                </div>
              </div>
            ) : null}

            {activeTopic === "aiml" ? (
              <div key="aiml" className="animate-panel space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                  <div>
                    <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
                      SCIENTIFIC AI &amp; CHEMOINFORMATICS
                    </span>
                    <h3 className="font-serif-display text-lg font-semibold text-[var(--ink)] sm:text-xl">
                      AI &amp; Machine Learning for Chemistry
                    </h3>
                  </div>
                  <span className="font-mono-data rounded-md bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]">
                    Python · Django · LangChain
                  </span>
                </div>

                <div className="space-y-3">
                  {AI_PIPELINE_STAGES.map((stage) => (
                    <div
                      key={stage.step}
                      className="rounded-xl border border-[var(--hairline)] bg-[var(--bg)] p-3.5 transition-colors hover:border-[var(--accent)]/40"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono-data text-xs font-semibold text-[var(--accent)]">
                          {stage.step}
                        </span>
                        <h4 className="text-sm font-semibold text-[var(--ink)]">{stage.title}</h4>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                        {stage.summary}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {stage.tools.map((t) => (
                          <span
                            key={t}
                            className="font-mono-data pill-interactive rounded-md bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--ink)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {activeTopic === "compchem" ? (
              <div key="compchem" className="animate-panel space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
                  <div>
                    <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
                      IN SILICO STRUCTURE &amp; REACTIVITY
                    </span>
                    <h3 className="font-serif-display text-lg font-semibold text-[var(--ink)] sm:text-xl">
                      Computational Chemistry &amp; Drug Design
                    </h3>
                  </div>
                  <span className="font-mono-data rounded-md bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink)]">
                    DFT · Docking · DMPK
                  </span>
                </div>

                <div className="space-y-3">
                  {COMP_CHEM_PILLARS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[var(--hairline)] bg-[var(--bg)] p-3.5 transition-colors hover:border-[var(--accent)]/40"
                    >
                      <h4 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h4>
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted)]">
                        {item.detail}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-data pill-interactive rounded-md bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--ink)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
