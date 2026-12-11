import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, FileDown } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { PrintButton } from "@/components/PrintButton";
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
    "Academic and R&D Curriculum Vitae of Md. Saidul Islam Ropak covering Education, Research Interests, Work Experience, Publications, Honors & Awards, Skills, Training, Leadership, and References.",
};

export default function CvPage() {
  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Back link & utility strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-4">
            <PrintButton />
            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] underline-offset-4 hover:underline"
            >
              <FileDown className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Page Intro (unboxed directly on quartz canvas, inspired by nikyadav002.github.io/cv) */}
        <header className="mb-8 space-y-2.5">
          <h1 className="font-serif-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            Curriculum Vitae
          </h1>
          <p className="max-w-[68ch] text-sm leading-relaxed text-[var(--muted)]">
            <span className="font-semibold text-[var(--ink)]">{PROFILE.name}</span> —{" "}
            {CV_DATA.summary}
          </p>

          <div className="font-mono-data flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-1 text-xs text-[var(--muted)]">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <CopyEmailButton email={PROFILE.email} />
            <span aria-hidden="true">·</span>
            <span>{PROFILE.phone}</span>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] underline-offset-4 hover:underline"
            >
              <span>Google Scholar</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.links.researchgate}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] underline-offset-4 hover:underline"
            >
              <span>ResearchGate</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] underline-offset-4 hover:underline"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] underline-offset-4 hover:underline"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
            </a>
          </div>
        </header>

        {/* Stacked Section Cards */}
        <div className="space-y-4">
          {/* Research Interests */}
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Research Interests
            </h2>
            <p className="max-w-[68ch] text-sm leading-relaxed text-[var(--muted)]">
              {CV_DATA.researchSummary}
            </p>
          </section>

          {/* Education */}
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Education
            </h2>
            <div className="space-y-5">
              {CV_DATA.educationDetails.map((edu) => (
                <div key={edu.degree} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{edu.degree}</h3>
                    <span className="font-mono-data text-xs text-[var(--muted)]">
                      {edu.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[var(--muted)]">
                    <span>{edu.institution}</span>
                    <span className="font-mono-data font-medium text-[var(--accent)]">
                      CGPA {edu.cgpa}
                    </span>
                  </div>
                  <p className="pt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    <span className="font-medium text-[var(--ink)]">Thesis / Project:</span>{" "}
                    {edu.thesis}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--muted)]">{edu.highlights}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Work Experience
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

          {/* Publications */}
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Peer-Reviewed Publications
            </h2>
            <div className="space-y-4">
              {PUBLICATIONS.map((pub, idx) => (
                <div key={pub.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                      {idx + 1}. {pub.title}
                    </h3>
                    <span className="font-mono-data shrink-0 text-xs text-[var(--muted)]">
                      {pub.year}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">{pub.authors}</p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="italic text-[var(--ink)]">
                      {pub.journal} ({pub.year}) {pub.volumePages}
                    </span>
                    <span className="font-mono-data text-[var(--accent)]">{pub.role}</span>
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-data inline-flex items-center gap-1 text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      <span>DOI: {pub.doi}</span>
                      <ExternalLink className="h-3 w-3" strokeWidth={1.6} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills & Languages (clean label/value rows without badge clutter) */}
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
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

          {/* Honors & Awards */}
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Honors &amp; Awards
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
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Leadership
            </h2>
            <div className="space-y-3.5">
              {LEADERSHIP.map((item) => (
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
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Training &amp; Certifications
            </h2>
            <div className="space-y-3.5">
              {CERTIFICATIONS.map((cert) => (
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

          {/* References */}
          <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-raised)] p-5 sm:p-6">
            <h2 className="font-mono-data mb-4 text-xs font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">
              Academic References
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {CV_DATA.references.map((ref) => (
                <div key={ref.email} className="space-y-0.5">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{ref.name}</h3>
                  <p className="text-xs text-[var(--muted)]">
                    {ref.title}, {ref.department}
                  </p>
                  <p className="text-xs text-[var(--muted)]">{ref.institution}</p>
                  <p className="font-mono-data pt-1 text-xs text-[var(--muted)]">
                    {ref.phone} ·{" "}
                    <a
                      href={`mailto:${ref.email}`}
                      className="text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      {ref.email}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <footer className="mt-6 border-t border-[var(--hairline)] bg-[var(--surface)]/55 py-6 print:hidden">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-[var(--muted)] sm:px-6">
          <span>{PROFILE.name} — Curriculum Vitae</span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}
