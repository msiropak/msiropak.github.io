"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import {
  AWARDS,
  CERTIFICATIONS,
  LEADERSHIP,
  EVIDENCE_GALLERY,
  type EvidenceEntry,
  type ProofMedia,
} from "@/data/portfolio";
import { MediaLightbox, type LightboxSlide } from "@/components/MediaLightbox";

interface ProofPreviewCardProps {
  title: string;
  proofs: ProofMedia[];
  activeIndex: number;
  singleLabel?: string;
  onCycle: (delta: number) => void;
  onInspect: () => void;
}

function ProofPreviewCard({
  title,
  proofs,
  activeIndex,
  singleLabel = "Verified record",
  onCycle,
  onInspect,
}: ProofPreviewCardProps) {
  const hasMulti = proofs.length > 1;
  const safeIdx = Math.min(activeIndex, Math.max(0, proofs.length - 1));
  const currentMedia = proofs[safeIdx];
  if (!currentMedia) return null;

  return (
    <div className="card-interactive group flex w-full max-w-[220px] flex-col overflow-hidden rounded-xl border border-[var(--hairline-strong)] bg-white sm:max-w-none">
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect record ${safeIdx + 1} of ${proofs.length} for ${title}`}
        className="block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-white p-1 text-left"
      >
        <img
          key={currentMedia.src}
          src={currentMedia.src}
          alt={currentMedia.caption}
          loading="lazy"
          decoding="async"
          className="animate-panel h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </button>
      <div className="flex items-center justify-between gap-1 border-t border-[var(--hairline)] bg-[var(--surface)] px-1.5 py-1 text-xs">
        {hasMulti ? (
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => onCycle(-1)}
              aria-label={`Previous image for ${title}`}
              className="btn-tactile group/prev inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--ink)] transition-colors hover:bg-white"
            >
              <ChevronLeft
                className="icon-spring h-3.5 w-3.5 group-hover/prev:-translate-x-0.5"
                strokeWidth={1.7}
              />
            </button>
            <span className="font-mono-data px-1 text-xs font-medium text-[var(--ink)]">
              {safeIdx + 1}/{proofs.length}
            </span>
            <button
              type="button"
              onClick={() => onCycle(1)}
              aria-label={`Next image for ${title}`}
              className="btn-tactile group/next inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--ink)] transition-colors hover:bg-white"
            >
              <ChevronRight
                className="icon-spring h-3.5 w-3.5 group-hover/next:translate-x-0.5"
                strokeWidth={1.7}
              />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex min-h-7 cursor-pointer items-center truncate pl-1 font-medium text-[var(--ink)]"
          >
            {singleLabel}
          </button>
        )}
        <button
          type="button"
          onClick={onInspect}
          aria-label={`Enlarge ${title} records`}
          className="btn-tactile group/zoom inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-[var(--accent)] transition-colors hover:bg-white"
        >
          <ZoomIn className="icon-spring h-3.5 w-3.5 group-hover/zoom:scale-110" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}

type GalleryCategory = "All" | EvidenceEntry["category"];

const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: "All", label: `All (${EVIDENCE_GALLERY.length})` },
  { id: "ACME R&D Intelligence", label: "ACME R&D Intelligence" },
  { id: "ACME Star Performer", label: "ACME Star Performer" },
  { id: "ACME Unparallel", label: "ACME Unparallel" },
  { id: "Campus and Conference Programs", label: "Campus and Conference Programs" },
];

export function CredentialsShowcase({
  afterAwardsSlot,
}: {
  afterAwardsSlot?: React.ReactNode;
}) {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [gallerySeq, setGallerySeq] = useState(0);
  const [proofImgIndex, setProofImgIndex] = useState<Record<string, number>>({});
  const [lightboxState, setLightboxState] = useState<{
    heading: string;
    slides: LightboxSlide[];
    initialIndex: number;
  } | null>(null);

  const visibleGallery =
    category === "All"
      ? EVIDENCE_GALLERY
      : EVIDENCE_GALLERY.filter((item) => item.category === category);

  function cycleProofImage(key: string, total: number, delta: number) {
    setProofImgIndex((prev) => {
      const current = prev[key] ?? 0;
      return { ...prev, [key]: (current + delta + total) % total };
    });
  }

  function openProofSet(title: string, subtitle: string, items: ProofMedia[], initialIndex = 0) {
    setLightboxState({
      heading: title,
      slides: items.map((m) => ({
        src: m.src,
        caption: m.caption,
        title,
        subtitle,
      })),
      initialIndex,
    });
  }

  function openGalleryAt(idx: number) {
    setLightboxState({
      heading: category === "All" ? "Gallery" : category,
      slides: visibleGallery.map((entry) => ({
        src: entry.src,
        caption: entry.caption,
        title: entry.title,
        subtitle: `${entry.issuer} · ${entry.date}`,
      })),
      initialIndex: idx,
    });
  }

  return (
    <>
      {/* SECTION: Honors & Awards */}
      <section id="awards" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
        <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
          Awards &amp; Fellowships
        </h2>
        <div className="mt-6 grid border-y border-[var(--hairline)] divide-y divide-[var(--hairline)] md:grid-cols-2 md:divide-y-0">
          {AWARDS.map((aw, idx) => {
            const proofs = aw.proofImages ?? [];
            const key = `award:${aw.title}`;
            const currentIdx = Math.min(proofImgIndex[key] ?? 0, Math.max(0, proofs.length - 1));

            return (
              <div
                key={aw.title}
                className={`grid gap-4 py-5 ${
                  proofs.length > 0 ? "sm:grid-cols-[minmax(0,1fr)_168px] sm:items-center" : ""
                } ${
                  idx % 2 === 0 ? "md:border-r md:border-[var(--hairline)] md:pr-6" : "md:pl-6"
                } ${idx < AWARDS.length - 2 ? "md:border-b md:border-[var(--hairline)]" : ""}`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono-data font-medium text-[var(--accent)]">{aw.date}</span>
                    <span aria-hidden="true" className="text-[var(--hairline-strong)]">
                      ·
                    </span>
                    <span className="font-medium text-[var(--muted)]">{aw.issuer}</span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                    {aw.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[var(--muted)]">{aw.detail}</p>
                </div>

                {proofs.length > 0 ? (
                  <ProofPreviewCard
                    title={aw.title}
                    proofs={proofs}
                    activeIndex={currentIdx}
                    singleLabel="Verified record"
                    onCycle={(d) => cycleProofImage(key, proofs.length, d)}
                    onInspect={() =>
                      openProofSet(aw.title, `${aw.issuer} · ${aw.date}`, proofs, currentIdx)
                    }
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {afterAwardsSlot}

      {/* SECTION: Leadership */}
      <section id="leadership" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
        <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
          Leadership
        </h2>
        <div className="mt-6 grid border-y border-[var(--hairline)] divide-y divide-[var(--hairline)] md:grid-cols-2 md:divide-y-0">
          {LEADERSHIP.map((item, idx) => {
            const proofs = item.proofImages ?? [];
            const fullTitle = `${item.role} — ${item.org}`;
            const key = `leadership:${fullTitle}`;
            const currentIdx = Math.min(proofImgIndex[key] ?? 0, Math.max(0, proofs.length - 1));

            return (
              <div
                key={item.role + item.org}
                className={`grid gap-4 py-5 ${
                  proofs.length > 0 ? "sm:grid-cols-[minmax(0,1fr)_168px] sm:items-center" : ""
                } ${
                  idx % 2 === 0 ? "md:border-r md:border-[var(--hairline)] md:pr-6" : "md:pl-6"
                } ${idx < LEADERSHIP.length - 2 ? "md:border-b md:border-[var(--hairline)]" : ""}`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono-data font-medium text-[var(--accent)]">
                      {item.period}
                    </span>
                    <span aria-hidden="true" className="text-[var(--hairline-strong)]">
                      ·
                    </span>
                    <span className="font-medium text-[var(--muted)]">{item.org}</span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                    {item.role}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[var(--muted)]">{item.detail}</p>
                </div>

                {proofs.length > 0 ? (
                  <ProofPreviewCard
                    title={fullTitle}
                    proofs={proofs}
                    activeIndex={currentIdx}
                    singleLabel="Certificate"
                    onCycle={(d) => cycleProofImage(key, proofs.length, d)}
                    onInspect={() => openProofSet(fullTitle, item.period, proofs, currentIdx)}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION: Training & Certifications */}
      <section id="certifications" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
        <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
          Training &amp; Certifications
        </h2>

        <div className="mt-6 grid divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] md:grid-cols-2 md:divide-y-0">
          {CERTIFICATIONS.map((cert, idx) => {
            const proofs = cert.proofImages ?? [];
            const key = `cert:${cert.title}`;
            const currentIdx = Math.min(proofImgIndex[key] ?? 0, Math.max(0, proofs.length - 1));
            const isLastOdd = CERTIFICATIONS.length % 2 === 1 && idx === CERTIFICATIONS.length - 1;

            return (
              <div
                key={cert.title}
                className={`grid gap-4 py-5 ${
                  proofs.length > 0 ? "sm:grid-cols-[minmax(0,1fr)_168px] sm:items-center" : ""
                } ${
                  idx % 2 === 0 ? "md:border-r md:border-[var(--hairline)] md:pr-6" : "md:pl-6"
                } ${
                  idx < CERTIFICATIONS.length - (CERTIFICATIONS.length % 2 === 1 ? 1 : 2)
                    ? "md:border-b md:border-[var(--hairline)]"
                    : ""
                } ${isLastOdd ? "md:border-r md:border-[var(--hairline)]" : ""}`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono-data font-medium text-[var(--accent)]">
                      {cert.date}
                    </span>
                    <span aria-hidden="true" className="text-[var(--hairline-strong)]">
                      ·
                    </span>
                    <span className="font-medium text-[var(--muted)]">{cert.issuer}</span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                    {cert.title}
                  </h3>
                  {cert.credentialId ? (
                    <div className="font-mono-data text-xs text-[var(--muted)]">
                      ID: {cert.credentialId}
                    </div>
                  ) : null}
                  <p className="text-[13px] leading-relaxed text-[var(--muted)]">{cert.detail}</p>
                </div>

                {proofs.length > 0 ? (
                  <ProofPreviewCard
                    title={cert.title}
                    proofs={proofs}
                    activeIndex={currentIdx}
                    singleLabel="Certificate"
                    onCycle={(d) => cycleProofImage(key, proofs.length, d)}
                    onInspect={() =>
                      openProofSet(cert.title, `${cert.issuer} · ${cert.date}`, proofs, currentIdx)
                    }
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION: Gallery (ceremonies, launch milestones, conference plaques & campus programs) */}
      <section id="gallery" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="font-serif-display text-2xl font-semibold text-[var(--ink)] sm:text-3xl">
            Gallery
          </h2>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter gallery">
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    if (cat.id !== category) {
                      setCategory(cat.id);
                      setGallerySeq((s) => s + 1);
                    }
                  }}
                  className={`btn-tactile pill-interactive cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium ${
                    active
                      ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                      : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[#D8E5F0]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={gallerySeq}
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4"
        >
          {visibleGallery.map((entry, idx) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => openGalleryAt(idx)}
              style={
                gallerySeq > 0 ? { animationDelay: `${Math.min(idx * 45, 225)}ms` } : undefined
              }
              className={`btn-tactile card-interactive stagger-item group flex cursor-zoom-in flex-col overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--surface-raised)] text-left ${
                gallerySeq > 0 ? "animate-card-enter" : ""
              }`}
            >
              <div
                className={`aspect-[4/3] w-full overflow-hidden border-b border-[var(--hairline)] ${
                  entry.isBannerStrip ? "bg-white p-1.5 sm:p-2" : "bg-[var(--surface)]"
                }`}
              >
                <img
                  src={entry.src}
                  alt={entry.caption}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                    entry.isBannerStrip ? "object-contain" : "object-cover object-top"
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-1 p-2.5 sm:p-3.5">
                <div>
                  <div className="text-xs font-semibold leading-snug text-[var(--ink)]">
                    {entry.title}
                  </div>
                  <div className="mt-1 text-xs text-[var(--muted)]">{entry.issuer}</div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-data text-[var(--accent)]">{entry.date}</span>
                  <span className="text-[var(--muted)] group-hover:text-[var(--ink)]">Inspect</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightboxState ? (
        <MediaLightbox
          heading={lightboxState.heading}
          slides={lightboxState.slides}
          initialIndex={lightboxState.initialIndex}
          onClose={() => setLightboxState(null)}
        />
      ) : null}
    </>
  );
}
