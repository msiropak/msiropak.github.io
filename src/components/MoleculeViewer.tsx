"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, Play, Pause, Copy, Check } from "lucide-react";
import { MOLECULES, type MoleculeEntry } from "@/data/molecules";

type RenderStyle = "stick" | "ball-stick" | "sphere";

interface MoleculeViewerProps {
  selectedId?: string;
  onSelectId?: (id: string) => void;
}

export function MoleculeViewer({ selectedId: controlledId, onSelectId }: MoleculeViewerProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotionBlockRef = useRef<boolean | null>(null);
  const viewerRef = useRef<{
    clear: () => void;
    addModel: (data: string, format: string) => void;
    setStyle: (sel: object, style: object) => void;
    zoomTo: () => void;
    render: () => void;
    spin: (dir: string | boolean, speed?: number) => void;
  } | null>(null);

  const [internalId, setInternalId] = useState<string>(MOLECULES[0].id);
  const selectedId = controlledId ?? internalId;
  const selectMolecule = (id: string) => {
    setInternalId(id);
    onSelectId?.(id);
  };
  const [renderStyle, setRenderStyle] = useState<RenderStyle>("ball-stick");
  const [spinning, setSpinning] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [copiedFormula, setCopiedFormula] = useState<boolean>(false);

  const activeMol: MoleculeEntry =
    MOLECULES.find((m) => m.id === selectedId) ?? MOLECULES[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionBlockRef.current = mq.matches;
    if (mq.matches) {
      setSpinning(false);
    }
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionBlockRef.current = e.matches;
      if (e.matches) {
        setSpinning(false);
      }
    };
    mq.addEventListener("change", handleMotionChange);
    return () => mq.removeEventListener("change", handleMotionChange);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function initOrUpdate() {
      if (!containerRef.current) return;
      try {
        const $3Dmol = await import("3dmol");
        if (cancelled || !containerRef.current) return;

        if (!viewerRef.current) {
          viewerRef.current = $3Dmol.createViewer(containerRef.current, {
            backgroundColor: "#163056",
          });
        }

        const viewer = viewerRef.current;
        if (!viewer) return;

        viewer.clear();
        viewer.addModel(activeMol.sdf, "sdf");

        if (renderStyle === "stick") {
          viewer.setStyle({}, { stick: { radius: 0.16, colorscheme: "Jmol" } });
        } else if (renderStyle === "sphere") {
          viewer.setStyle({}, { sphere: { scale: 0.72, colorscheme: "Jmol" } });
        } else {
          viewer.setStyle(
            {},
            {
              stick: { radius: 0.13, colorscheme: "Jmol" },
              sphere: { scale: 0.27, colorscheme: "Jmol" },
            }
          );
        }

        if (reducedMotionBlockRef.current === null) {
          reducedMotionBlockRef.current = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
        }
        const shouldSpin = spinning && !reducedMotionBlockRef.current;

        viewer.zoomTo();
        viewer.render();
        viewer.spin(shouldSpin ? "y" : false, 0.45);
        setLoadError(null);
      } catch {
        if (!cancelled) {
          setLoadError("WebGL 3D rendering is unavailable in this browser context.");
        }
      }
    }

    initOrUpdate();
    return () => {
      cancelled = true;
    };
  }, [activeMol, renderStyle, spinning]);

  function handleReset() {
    if (viewerRef.current) {
      viewerRef.current.zoomTo();
      viewerRef.current.render();
    }
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % MOLECULES.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + MOLECULES.length) % MOLECULES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = MOLECULES.length - 1;

    if (next !== -1) {
      e.preventDefault();
      selectMolecule(MOLECULES[next].id);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Molecule selector strip */}
      <div
        className="flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Select 3D molecule"
      >
        {MOLECULES.map((mol, index) => {
          const isActive = mol.id === selectedId;
          return (
            <button
              key={mol.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="molecule-viewport-panel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectMolecule(mol.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`btn-tactile cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium ${
                isActive
                  ? "bg-[var(--ink)] text-[var(--accent-ink)]"
                  : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[#D8E5F0]"
              }`}
            >
              {mol.name}
            </button>
          );
        })}
      </div>

      {/* 3Dmol WebGL canvas inside azurite-deep frame */}
      <div id="molecule-viewport-panel" role="tabpanel" className="relative overflow-hidden rounded-xl border border-[var(--hairline-strong)] bg-[#163056]">
        <div
          ref={containerRef}
          className="h-[270px] w-full sm:h-[300px]"
          aria-label={`Interactive 3D structure of ${activeMol.name}`}
        />
        {loadError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#163056] p-6 text-center text-sm text-[#F8FAFC]">
            <p className="font-medium">{activeMol.name} ({activeMol.formula})</p>
            <p className="mt-1 text-xs text-[#CBD8E4]">{loadError}</p>
          </div>
        ) : null}

        {/* Top-left interactive formula chip */}
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(`${activeMol.name} (${activeMol.formula})`);
              setCopiedFormula(true);
              setTimeout(() => setCopiedFormula(false), 1800);
            } catch {
              setCopiedFormula(false);
            }
          }}
          title="Click to copy molecular formula"
          className="btn-tactile group absolute left-3 top-3 flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0F223F]/85 px-2.5 py-1 text-xs font-medium text-[#F8FAFC] backdrop-blur-xs hover:bg-[#0F223F]"
        >
          <span key={activeMol.id} className="animate-panel inline-flex items-center gap-1.5">
            <span className="font-mono-data">{activeMol.formula}</span>
            <span className="text-[#5EEAD4]">/</span>
            <span className="text-[#CBD8E4]">{activeMol.role}</span>
            {copiedFormula ? (
              <Check className="h-3 w-3 text-[#5EEAD4]" strokeWidth={1.6} />
            ) : (
              <Copy className="h-3 w-3 text-[#CBD8E4] opacity-75 transition-opacity group-hover:opacity-100" strokeWidth={1.6} />
            )}
          </span>
        </button>

        {/* Bottom-right viewer controls */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-[#0F223F]/90 p-1 backdrop-blur-xs">
          {(["ball-stick", "stick", "sphere"] as RenderStyle[]).map((style) => (
            <button
              key={style}
              type="button"
              aria-pressed={renderStyle === style}
              onClick={() => setRenderStyle(style)}
              className={`btn-tactile cursor-pointer rounded px-2 py-1 text-xs font-medium ${
                renderStyle === style
                  ? "bg-[#0F766E] text-[#F8FAFC]"
                  : "text-[#CBD8E4] hover:text-[#F8FAFC]"
              }`}
            >
              {style === "ball-stick" ? "Ball & Stick" : style === "stick" ? "Stick" : "Spacefill"}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={spinning}
            onClick={() => {
              reducedMotionBlockRef.current = false;
              setSpinning((prev) => !prev);
            }}
            aria-label={spinning ? "Pause rotation" : "Resume rotation"}
            title={spinning ? "Pause rotation" : "Resume rotation"}
            className="btn-tactile relative cursor-pointer rounded p-1.5 text-[#CBD8E4] hover:text-[#F8FAFC]"
          >
            {spinning ? <Pause className="h-3.5 w-3.5" strokeWidth={1.6} /> : <Play className="h-3.5 w-3.5" strokeWidth={1.6} />}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset camera view"
            title="Reset camera view"
            className="btn-tactile cursor-pointer rounded p-1.5 text-[#CBD8E4] hover:text-[#F8FAFC]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Caption */}
      <p key={activeMol.id} className="animate-panel text-xs leading-relaxed text-[var(--muted)]">
        <span className="font-medium text-[var(--ink)]">{activeMol.name}:</span>{" "}
        {activeMol.context} Drag to rotate or scroll to zoom.
      </p>
    </div>
  );
}
