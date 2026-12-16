import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileDown } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PrintButton } from "@/components/PrintButton";
import { BackToTopButton } from "@/components/BackToTopButton";
import {
  AWARDS,
  CERTIFICATIONS,
  CV_DATA,
  LEADERSHIP,
  PROFILE,
  PUBLICATIONS,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Curriculum Vitae — ${PROFILE.name}`,
  description:
    "Academic and R&D Curriculum Vitae of Md. Saidul Islam Ropak covering Research Interests, Education, Research Experience, Publications, Conference Presentation, Professional Experience, Awards, Skills, Leadership, and Training.",
};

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

function renderBoldRopak(authors: string): React.ReactNode {
  const regex = /(M\. Saidul Islam Ropak|Md\. Saidul Islam Ropak|M\. S\. I\. Ropak)/g;
  const parts = authors.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <strong key={i} className="font-semibold text-[var(--ink)]">
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

const CV_EXCLUDED_LEADERSHIP_ROLES = new Set(["Program Volunteer"]);

const CV_EXCLUDED_CERTIFICATION_TITLES = new Set([
  "PowerPoint Mastery with AI — From Basic to Pro",
  "Computer Fundamentals and Office Applications (MS Word, PowerPoint, Excel)",
  "21st Century Employability Skills Development Course (HPGC Preliminary)",
  "Young Professional Smartification (Level 1 to 4)",
]);

export default function CvPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--ink)] focus:px-3.5 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--accent-ink)] focus:shadow-md"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Back link & utility strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="btn-tactile group inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={1.6}
            />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-4">
            <PrintButton />
            <a
              href={PROFILE.cvPath}
              download
              className="btn-tactile group inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] underline-offset-4 hover:underline"
            >
              <FileDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={1.6}
              />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Centered Academic CV Header (phone omitted) */}
        <header className="hero-rise-1 mb-8 border-b border-[var(--hairline)] pb-6 text-center">
          <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            {PROFILE.name}
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">{PROFILE.location}</p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-7 items-center py-1 text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              {PROFILE.email}
            </a>
            <span aria-hidden="true" className="text-[var(--hairline-strong)]">
              |
            </span>
            <a
              href={PROFILE.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              Google Scholar
            </a>
            <span aria-hidden="true" className="text-[var(--hairline-strong)]">
              |
            </span>
            <a
              href={PROFILE.links.orcid}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              ORCID
            </a>
            <span aria-hidden="true" className="text-[var(--hairline-strong)]">
              |
            </span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-[var(--hairline-strong)]">
              |
            </span>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-7 items-center py-1 text-[var(--accent)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
            >
              GitHub
            </a>
          </div>
        </header>

        {/* Stacked Section Cards */}
        <div className="hero-rise-2 space-y-4">
          {/* Research Interests */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Research Interests
            </h2>
            <p className="max-w-[74ch] text-sm leading-relaxed text-[var(--muted)]">
              {CV_DATA.researchSummary}
            </p>
          </section>

          {/* Education */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Education
            </h2>
            <div className="space-y-5">
              {CV_DATA.educationDetails.map((edu) => (
                <div key={edu.degree} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{edu.degree}</h3>
                    <span className="font-mono-data text-xs font-medium text-[var(--accent)]">
                      CGPA {edu.cgpa}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[var(--muted)]">
                    <span>{edu.institution}</span>
                    <span className="font-mono-data text-xs text-[var(--muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="pt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    <span className="font-medium text-[var(--ink)]">Thesis / Project:</span>{" "}
                    {renderChemText(edu.thesis)}{" "}
                    <span className="text-[var(--hairline-strong)]">|</span>{" "}
                    <span className="font-medium text-[var(--ink)]">Supervisor:</span>{" "}
                    {edu.supervisor}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Research Experience */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Research Experience
            </h2>
            <div className="space-y-5">
              {CV_DATA.researchExperience.map((res) => (
                <div key={res.role} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{res.role}</h3>
                    <span className="font-mono-data text-xs text-[var(--muted)]">
                      {res.period}
                    </span>
                  </div>
                  <ul className="list-disc space-y-1 pl-4 pt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    {res.bullets.map((bullet) => (
                      <li key={bullet}>{renderChemText(bullet)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Publications */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Peer-Reviewed Publications
            </h2>
            <div className="space-y-4">
              {PUBLICATIONS.map((pub, idx) => (
                <div key={pub.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                      {idx + 1}. {renderChemText(pub.title)}
                    </h3>
                    <span className="font-mono-data shrink-0 text-xs text-[var(--muted)]">
                      {pub.year}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">{renderBoldRopak(pub.authors)}</p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="italic text-[var(--ink)]">
                      {pub.journal} ({pub.year}) {pub.volumePages}
                    </span>
                    <span className="font-mono-data text-[var(--accent)]">{pub.role}</span>
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-data group inline-flex items-center gap-1 text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      <span>DOI: {pub.doi}</span>
                      <ExternalLink
                        className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.6}
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Conference Presentation */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Conference Presentation
            </h2>
            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--ink)]">
                  {CV_DATA.conferencePresentation.title}
                </h3>
                <span className="font-mono-data text-xs text-[var(--muted)]">
                  {CV_DATA.conferencePresentation.date}
                </span>
              </div>
              <p className="text-xs text-[var(--muted)]">{CV_DATA.conferencePresentation.venue}</p>
            </div>
          </section>

          {/* Work Experience */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Professional Experience
            </h2>
            <div className="space-y-5">
              {CV_DATA.experience.map((exp) => (
                <div key={exp.role} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{exp.role}</h3>
                    <span className="font-mono-data text-xs text-[var(--muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[var(--muted)]">
                    {exp.org} · {exp.location}
                  </p>
                  <ul className="list-disc space-y-1 pl-4 pt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills & Languages (clean label/value rows without badge clutter) */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-3 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Skills, Instrumentation &amp; Languages
            </h2>
            <div className="divide-y divide-[var(--hairline)]">
              {CV_DATA.skillRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 py-2.5 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <div className="shrink-0 text-xs font-semibold text-[var(--accent)] sm:w-44">
                    {row.label}
                  </div>
                  <div className="text-xs leading-relaxed text-[var(--muted)]">{row.values}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Awards & Fellowships */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Awards &amp; Fellowships
            </h2>
            <div className="space-y-3.5">
              {AWARDS.map((aw) => (
                <div key={aw.title} className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{aw.title}</h3>
                    <span className="font-mono-data text-xs text-[var(--muted)]">{aw.date}</span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">
                    {aw.issuer} — {aw.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Leadership
            </h2>
            <div className="space-y-3.5">
              {LEADERSHIP.filter((item) => !CV_EXCLUDED_LEADERSHIP_ROLES.has(item.role)).map((item) => (
                <div key={item.role + item.org} className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">
                      {item.role} — {item.org}
                    </h3>
                    <span className="font-mono-data text-xs text-[var(--muted)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Training & Certifications */}
          <section className="card-interactive rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Training &amp; Certifications
            </h2>
            <div className="space-y-3.5">
              {CERTIFICATIONS.filter((cert) => !CV_EXCLUDED_CERTIFICATION_TITLES.has(cert.title)).map((cert) => (
                <div key={cert.title} className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{cert.title}</h3>
                    <span className="font-mono-data text-xs text-[var(--muted)]">{cert.date}</span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">
                    {cert.issuer}
                    {cert.credentialId ? ` · ID: ${cert.credentialId}` : ""} — {cert.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <BackToTopButton />

      <footer className="mt-6 border-t border-[var(--hairline)] bg-[var(--surface)]/55 py-6 print:hidden">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-[var(--muted)] sm:px-6">
          <span>{PROFILE.name} — Curriculum Vitae</span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}
