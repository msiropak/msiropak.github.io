"use client";

import React, { useState } from "react";
import { ExternalLink, Copy, Check, FileText, ZoomIn } from "lucide-react";
import { PUBLICATIONS, type Publication } from "@/data/portfolio";
import { MediaLightbox } from "@/components/MediaLightbox";

type FilterMode = "all" | "first" | "elsevier";

export function PublicationsSection() {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [filterSeq, setFilterSeq] = useState(0);
  const [openBibId, setOpenBibId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightboxPub, setLightboxPub] = useState<Publication | null>(null);

  const visible: Publication[] = PUBLICATIONS.filter((pub) => {
    if (filter === "first") return pub.role === "First Author";
    if (filter === "elsevier") return pub.publisher === "Elsevier";
    return true;
  });

  async function handleCopyBibtex(pub: Publication) {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId((prev) => (prev === pub.id ? null : prev)), 2000);
    } catch {
      setOpenBibId(pub.id);
    }
  }

  return (
    <section id="publications" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          Peer-Reviewed Publications
        </h2>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter publications">
          {[
            { id: "all", label: "All (3)" },
            { id: "first", label: "First author (2)" },
            { id: "elsevier", label: "Elsevier (2)" },
          ].map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  const next = btn.id as FilterMode;
                  if (next !== filter) {
                    setFilter(next);
                    setFilterSeq((s) => s + 1);
                  }
                }}
                className={`btn-tactile pill-interactive cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium ${
                  active
                    ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                    : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[#D8E5F0]"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={filterSeq}
        className="mt-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]"
      >
        {visible.map((pub, idx) => {
          const isBibOpen = openBibId === pub.id;
          const isCopied = copiedId === pub.id;
          return (
            <article
              key={pub.id}
              style={filterSeq > 0 ? { animationDelay: `${Math.min(idx * 55, 220)}ms` } : undefined}
              className={`stagger-item py-6 transition-colors duration-200 first:pt-5 last:pb-5 hover:bg-[var(--surface)]/25 ${
                filterSeq > 0 ? "animate-card-enter" : ""
              }`}
            >
              <div
                className={
                  pub.figureImage
                    ? "grid gap-5 md:grid-cols-[240px_1fr] md:items-start lg:grid-cols-[264px_1fr]"
                    : ""
                }
              >
                {/* Left: Graphical Abstract / Primary Paper Figure preview when present */}
                {pub.figureImage ? (
                  <button
                    type="button"
                    onClick={() => setLightboxPub(pub)}
                    aria-label={`Inspect figure: ${pub.figureLabel ?? "Figure"} for ${pub.title}`}
                    className="btn-tactile card-interactive group flex w-full cursor-zoom-in flex-col overflow-hidden rounded-xl border border-[var(--hairline-strong)] bg-white text-left"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-white p-1.5">
                      <img
                        src={pub.figureImage}
                        alt={pub.figureAlt ?? pub.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-[var(--hairline)] bg-[var(--surface)] px-3 py-1.5 text-xs">
                      <span className="font-medium text-[var(--ink)]">
                        {pub.figureLabel ?? "Figure"}
                      </span>
                      <ZoomIn className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.6} />
                    </div>
                  </button>
                ) : null}

                {/* Right: Monograph citation & metrics */}
                <div className="flex min-w-0 flex-col gap-3">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 max-w-[68ch] space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-md bg-[var(--surface)] px-2 py-0.5 font-medium text-[var(--ink)]">
                          {pub.role}
                        </span>
                        <span className="font-mono-data text-[var(--muted)]">{pub.year}</span>
                        <span className="text-[var(--muted)]">
                          {pub.journal} <span className="font-mono-data">{pub.volumePages}</span>
                        </span>
                      </div>

                      <h3 className="font-serif-display text-lg font-semibold leading-snug text-[var(--ink)] sm:text-xl">
                        {pub.title}
                      </h3>

                      <p className="text-xs text-[var(--muted)]">{pub.authors}</p>

                      <p className="text-sm leading-relaxed text-[var(--ink)]/90">{pub.summary}</p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 lg:pt-1">
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-tactile group inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                      >
                        <span>DOI</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.6}
                        />
                      </a>
                      <button
                        type="button"
                        aria-expanded={isBibOpen}
                        onClick={() => setOpenBibId(isBibOpen ? null : pub.id)}
                        className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface-raised)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
                      >
                        <FileText className="h-3.5 w-3.5" strokeWidth={1.6} />
                        <span>{isBibOpen ? "Hide BibTeX" : "BibTeX"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="accordion-grid" data-open={isBibOpen}>
                    <div className="accordion-inner">
                      <div className="mt-2 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-mono-data text-xs font-medium text-[var(--ink)]">
                            BibTeX citation
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyBibtex(pub)}
                            className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[var(--ink)] px-2.5 py-1 text-xs font-medium text-[var(--accent-ink)]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="animate-pop h-3.5 w-3.5" strokeWidth={1.6} />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="font-mono-data overflow-x-auto text-xs leading-relaxed text-[var(--ink)]">
                          {pub.bibtex}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {lightboxPub && lightboxPub.figureImage ? (
        <MediaLightbox
          heading={lightboxPub.figureLabel ?? "Figure"}
          slides={[
            {
              src: lightboxPub.figureImage,
              caption: lightboxPub.figureCaption ?? lightboxPub.title,
              title: lightboxPub.title,
              subtitle: `${lightboxPub.journal} ${lightboxPub.volumePages} (${lightboxPub.year}) · DOI: ${lightboxPub.doi}`,
            },
          ]}
          onClose={() => setLightboxPub(null)}
        />
      ) : null}
    </section>
  );
}
