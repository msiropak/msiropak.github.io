"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#about", id: "about", label: "About" },
  { href: "#research", id: "research", label: "Research Interests" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#research-experience", id: "research-experience", label: "Research Exp." },
  { href: "#publications", id: "publications", label: "Publications" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#awards", id: "awards", label: "Awards & Fellowships" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#leadership", id: "leadership", label: "Leadership" },
  { href: "#certifications", id: "certifications", label: "Training & Certifications" },
  { href: "#gallery", id: "gallery", label: "Gallery" },
];

export function Navbar() {
  const pathname = usePathname();
  const isCvPage = Boolean(pathname?.startsWith("/cv"));
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(isCvPage ? "cv" : "about");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(pct);
      setScrolled(window.scrollY > 12);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    if (isCvPage) {
      setActiveId("cv");
      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY <= 80) {
          setActiveId("about");
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, [isCvPage]);

  return (
    <header
      data-scrolled={scrolled}
      className={`sticky top-0 z-40 border-b transition-[border-color,box-shadow,background-color] duration-300 print:hidden ${
        scrolled
          ? "border-[var(--hairline-strong)] bg-[var(--bg)]/95 shadow-[0_8px_24px_-16px_rgba(22,48,86,0.18)] backdrop-blur-md"
          : "border-[var(--hairline)] bg-[var(--bg)]/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-4 xl:gap-3 xl:px-6">
        <Link
          href="/"
          className="group flex min-h-7 shrink-0 items-center gap-1.5 py-1 text-xs font-semibold tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--accent)] xl:gap-2 xl:text-sm"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 82 82"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:scale-105"
          >
            <polygon
              points="48,8 66,24 62,68 42,72 34,28"
              fill="#F8FAFC"
              stroke="#0F766E"
              strokeWidth="4"
            />
            <polygon points="28,22 46,32 43,72 20,70 14,38" fill="#163056" />
            <polygon points="44,44 58,50 54,72 40,70" fill="#0F766E" />
          </svg>
          <span>{PROFILE.shortName}</span>
        </Link>

        <nav
          className="hidden items-center justify-end gap-x-1.5 gap-y-1 lg:flex lg:flex-nowrap xl:gap-x-2"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !isCvPage && activeId === item.id;
            const linkClass = `relative inline-flex min-h-7 items-center whitespace-nowrap py-1 text-[11px] font-medium transition-colors duration-200 xl:text-xs ${
              isActive ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`;
            const underline = (
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[var(--accent)] transition-transform duration-300 ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            );
            return isCvPage ? (
              <Link key={item.href} href={`/${item.href}`} className={linkClass}>
                {item.label}
                {underline}
              </Link>
            ) : (
              <a key={item.href} href={item.href} className={linkClass}>
                {item.label}
                {underline}
              </a>
            );
          })}
          <Link
            href="/cv"
            className={`relative inline-flex min-h-7 items-center whitespace-nowrap px-1.5 py-1 text-[11px] font-medium transition-colors duration-200 xl:text-xs ${
              isCvPage ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            CV
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-[var(--accent)] transition-transform duration-300 ${
                isCvPage ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="btn-tactile inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--hairline)] text-[var(--ink)] hover:bg-[var(--surface)] lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Smooth mobile navigation accordion */}
      <div className="accordion-grid lg:hidden" data-open={open}>
        <div className="accordion-inner">
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[var(--hairline)] bg-[var(--bg)] px-4 py-3"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) =>
                isCvPage ? (
                  <Link
                    key={item.href}
                    href={`/${item.href}`}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                  >
                    {item.label}
                  </a>
                )
              )}
              <Link
                href="/cv"
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isCvPage
                    ? "bg-[var(--surface)] text-[var(--accent)]"
                    : "text-[var(--ink)] hover:bg-[var(--surface)]"
                }`}
              >
                CV
              </Link>
            </div>
          </nav>
        </div>
      </div>

      {/* Scroll reading progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)]/85 transition-transform duration-100 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
