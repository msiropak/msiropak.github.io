"use client";

import React, { useState } from "react";
import { ZoomIn } from "lucide-react";
import { COMPETENCIES } from "@/data/portfolio";
import { MediaLightbox, type LightboxSlide } from "@/components/MediaLightbox";

type MediaView = "platform" | "presentation" | "launch";

const MEDIA_SLIDES: Record<MediaView, { label: string; button: string; slide: LightboxSlide; objectPos: string }> = {
  platform: {
    label: "Platform module directory (launch screen)",
    button: "Platform UI",
    objectPos: "object-cover object-center",
    slide: {
      src: "/images/acme-rnd-intelligence.jpg",
      title: "ACME R&D Intelligence Platform — Architecture Overview",
      subtitle: "The ACME Laboratories Ltd. · Digital R&D Platform",
      caption:
        "Launch module directory spanning literature review, RLD/API profiling, drug-excipient compatibility, PBBM, IVIVC, stability extrapolation, DoE, USP columns, and scale-up tools.",
    },
  },
  presentation: {
    label: "Live presentation of Drug-Excipient Compatibility module",
    button: "Stage Launch",
    objectPos: "object-cover object-center",
    slide: {
      src: "/images/saidul-ropak-presentation.jpg",
      title: "ACME R&D Intelligence — Live Stage Presentation",
      subtitle: "Md. Saidul Islam Ropak presenting Drug-Excipient Compatibility",
      caption:
        "Demonstrating the Drug-Excipient Compatibility and chemical risk screening workflows live during the ACME R&D Intelligence launch.",
    },
  },
  launch: {
    label: "Official R&D Directorate Web App Go-Live Celebration",
    button: "Go-Live Team",
    objectPos: "object-cover object-top",
    slide: {
      src: "/images/evidence/acme-launch-team.jpg",
      title: "ACME R&D Intelligence — Official Go-Live Launch",
      subtitle: "Co-development team & R&D leadership at The ACME Laboratories Ltd.",
      caption:
        "Go-Live celebration of ACME R&D Intelligence alongside R&D Directorate leadership and platform co-builders.",
    },
  },
};

const MEDIA_KEYS: MediaView[] = ["platform", "presentation", "launch"];

export function RndPlatformShowcase() {
  const [mediaView, setMediaView] = useState<MediaView>("platform");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeMedia = MEDIA_SLIDES[mediaView];

  return (
    <section id="experience" className="scroll-mt-20 border-t border-[var(--hairline)] py-11 sm:py-16">
      <div className="max-w-[68ch]">
        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          Experience
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          Executive, Analytical Research &amp; Development at The ACME Laboratories Ltd. (May 2025 – Present), pairing regulated ICH Q2 method validation with digital R&amp;D platform engineering.
        </p>
      </div>

      {/* ACME R&D Intelligence Flagship Showcase — flattened 5/7 layout onto canvas hairlines */}
      <div className="mt-8 grid items-center gap-8 border-y border-[var(--hairline)] py-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif-display text-xl font-semibold text-[var(--ink)]">
              ACME R&amp;D Intelligence Platform
            </h3>
            <span className="inline-flex items-center rounded-md bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
              Co-built &amp; launched
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--muted)]">
            Co-developed an internal web application unifying pharmaceutical literature synthesis, API/excipient compatibility assessment, biopharmaceutics modeling (PBBM/IVIVC), stability extrapolation, DoE optimization, and analytical USP column tools.
          </p>

          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Co-developed with Nazia Fairooz Alam and Mir Minhaz Uddin (mentored by Md Tayfuzzaman). Platform visuals reflect system architecture only; proprietary company datasets remain private.
          </p>

          <div className="space-y-2 pt-1">
            <div className="text-xs font-medium text-[var(--muted)]">{activeMedia.label}</div>
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Switch platform figure">
              {MEDIA_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={mediaView === key}
                  onClick={() => setMediaView(key)}
                  className={`btn-tactile cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium ${
                    mediaView === key
                      ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                      : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[#D8E5F0]"
                  }`}
                >
                  {MEDIA_SLIDES[key].button}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Enlarge ${activeMedia.label}`}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--surface)] text-left"
          >
            <img
              key={mediaView}
              src={activeMedia.slide.src}
              alt={activeMedia.slide.caption}
              className={`animate-panel aspect-[16/10] w-full ${activeMedia.objectPos} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#0F223F]/85 px-2.5 py-1 text-xs font-medium text-[#F8FAFC] backdrop-blur-xs">
              <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>Inspect</span>
            </span>
          </button>
        </div>
      </div>

      {/* Work Experience responsibilities */}
      <div className="mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif-display text-xl font-medium text-[var(--ink)]">
            Work Experience
          </h3>
          <span className="font-mono-data text-xs text-[var(--muted)]">
            Executive, Analytical R&amp;D · The ACME Laboratories Ltd. · May 2025 – Present
          </span>
        </div>

        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] md:grid md:grid-cols-2 md:divide-y-0">
          {COMPETENCIES.map((comp, idx) => (
            <div
              key={comp.title}
              className={`flex flex-col justify-between py-5 ${
                idx % 2 === 0 ? "md:border-r md:border-[var(--hairline)] md:pr-6" : "md:pl-6"
              }`}
            >
              <div>
                <h4 className="text-base font-semibold text-[var(--ink)]">{comp.title}</h4>
                <div className="mt-0.5 text-xs font-medium text-[var(--accent)]">{comp.category}</div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{comp.evidence}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {comp.tools.map((t) => (
                  <span
                    key={t}
                    className="font-mono-data rounded-md bg-[var(--surface)] px-2 py-0.5 text-xs text-[var(--ink)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxOpen ? (
        <MediaLightbox
          slides={MEDIA_KEYS.map((k) => MEDIA_SLIDES[k].slide)}
          initialIndex={MEDIA_KEYS.indexOf(mediaView)}
          onClose={() => setLightboxOpen(false)}
        />
      ) : null}
    </section>
  );
}
