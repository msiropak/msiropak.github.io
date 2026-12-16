import React from "react";
import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ResearchWorkbenchSection } from "@/components/ResearchWorkbenchSection";
import { ResearchExperienceSection } from "@/components/ResearchExperienceSection";
import { PublicationsSection } from "@/components/PublicationsSection";
import { RndPlatformShowcase } from "@/components/RndPlatformShowcase";
import { CredentialsShowcase } from "@/components/CredentialsShowcase";
import { SkillsSection } from "@/components/SkillsSection";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BackToTopButton } from "@/components/BackToTopButton";
import { PROFILE } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--ink)] focus:px-3.5 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--accent-ink)] focus:shadow-md"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* HERO / ABOUT ME: Editorial Profile + Portrait */}
        <section id="about" className="scroll-mt-20 py-8 sm:py-14 lg:py-20">
          <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Name, specialty, bio paragraphs, actions & academic links */}
            <div className="hero-rise-1 min-w-0 space-y-4 sm:space-y-5 lg:col-span-7">
              <div className="space-y-1.5 sm:space-y-2">
                <h1 className="font-serif-display text-3xl font-semibold leading-[1.12] tracking-tight text-[var(--ink)] sm:text-5xl">
                  {PROFILE.name}
                </h1>
                <p className="text-sm font-medium text-[var(--accent)] sm:text-base">
                  Analytical R&amp;D Scientist · MS in Chemistry · AI/ML in Chemistry
                </p>
              </div>

              <div className="hero-rise-2 max-w-[68ch] space-y-3 text-[15px] leading-relaxed text-[var(--muted)] sm:space-y-4 sm:text-base">
                <p>
                  I am an Executive in Analytical Research &amp; Development at <span className="font-medium text-[var(--ink)]">The ACME Laboratories Ltd.</span>, working in regulated pharmaceutical R&amp;D on analytical method validation under GLP and QMS standards.
                </p>
                <p>
                  Alongside laboratory R&amp;D, I focus on AI-driven scientific software, machine learning, and workflow automation for preformulation and method development, including co-developing <span className="font-medium text-[var(--ink)]">ACME R&amp;D Intelligence</span>. I hold an MS in Chemistry from MBSTU, with published research on nanocomposites and adsorption.
                </p>
              </div>

              {/* Verified profile anchors */}
              <div className="hero-rise-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[var(--hairline)] pt-3.5 text-xs font-medium text-[var(--muted)] sm:pt-4">
                <a
                  href={PROFILE.links.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-7 items-center gap-1 py-1 transition-colors hover:text-[var(--ink)]"
                >
                  <span>Google Scholar</span>
                  <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                </a>
                <a
                  href={PROFILE.links.orcid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-7 items-center gap-1 py-1 transition-colors hover:text-[var(--ink)]"
                >
                  <span>ORCID</span>
                  <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-7 items-center gap-1 py-1 transition-colors hover:text-[var(--ink)]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-7 items-center gap-1 py-1 transition-colors hover:text-[var(--ink)]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
                </a>
                <CopyEmailButton email={PROFILE.email} />
              </div>
            </div>

            {/* Right column: Prominent Formal Studio Portrait */}
            <div className="hero-rise-2 order-first flex flex-col items-center lg:order-last lg:col-span-5">
              <div className="h-44 w-44 overflow-hidden rounded-full border border-[var(--hairline-strong)] bg-white p-1.5 shadow-sm transition-all duration-500 ease-out hover:border-[var(--accent)]/45 hover:shadow-md sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                <div className="h-full w-full overflow-hidden rounded-full bg-white">
                  <img
                    src="/images/saidul-ropak-portrait.jpg"
                    alt="Md. Saidul Islam Ropak, formal portrait"
                    width={1254}
                    height={1254}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: Research Interests */}
        <ScrollReveal>
          <ResearchWorkbenchSection />
        </ScrollReveal>

        {/* SECTION: Education */}
        <ScrollReveal>
          <section id="education" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
            <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
              Education
            </h2>

            <div className="card-interactive mt-6 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
              <div className="grid gap-6 divide-y divide-[var(--hairline)] md:grid-cols-2 md:divide-x md:divide-y-0">
                {PROFILE.education.map((edu, idx) => (
                  <div
                    key={edu.degree}
                    className={`stagger-item space-y-2 ${idx === 0 ? "pt-1 md:pr-6" : "pt-5 md:pl-6 md:pt-1"}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[var(--ink)]">{edu.degree}</h3>
                      <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
                        CGPA {edu.gpa}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                      <span>{edu.institution}</span>
                      <span className="font-mono-data">{edu.period}</span>
                    </div>
                    {edu.rank ? (
                      <p className="text-xs font-medium text-[var(--ink)]">{edu.rank}</p>
                    ) : null}
                    <p className="text-[13px] leading-relaxed text-[var(--muted)]">
                      <span className="font-medium text-[var(--ink)]">Research:</span> {edu.thesis}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* SECTION: Research Experience */}
        <ScrollReveal>
          <ResearchExperienceSection />
        </ScrollReveal>

        {/* SECTION: Publications */}
        <ScrollReveal>
          <PublicationsSection />
        </ScrollReveal>

        {/* SECTION: Experience — Pharmaceutical R&D & Scientific Software */}
        <ScrollReveal>
          <RndPlatformShowcase />
        </ScrollReveal>

        {/* SECTIONS: Awards & Fellowships (#awards), Skills (#skills), Leadership (#leadership), Training & Certs (#certifications), Gallery (#gallery) */}
        <ScrollReveal>
          <CredentialsShowcase
            afterAwardsSlot={
              <ScrollReveal>
                <SkillsSection />
              </ScrollReveal>
            }
          />
        </ScrollReveal>
      </main>

      <BackToTopButton />

      {/* Quiet Academic Footer */}
      <footer className="border-t border-[var(--hairline)] bg-[var(--surface)]/55 py-8 sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="font-serif-display text-base font-semibold text-[var(--ink)]">
              {PROFILE.name}
            </div>
            <p className="mt-0.5 text-xs text-[var(--muted)]">
              {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--muted)]">
            <CopyEmailButton email={PROFILE.email} />
            <a
              href={PROFILE.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 transition-colors hover:text-[var(--ink)]"
            >
              Google Scholar
            </a>
            <a
              href={PROFILE.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 transition-colors hover:text-[var(--ink)]"
            >
              ORCID
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 transition-colors hover:text-[var(--ink)]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 transition-colors hover:text-[var(--ink)]"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
