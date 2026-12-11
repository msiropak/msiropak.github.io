---
name: Md. Saidul Islam Ropak Portfolio
description: Azurite-quartz single-page scientific monograph, 3D molecular workbench, and analytical R&D portfolio for Chemistry PhD review.
colors:
  malachite-teal: "#0F766E"
  malachite-deep: "#0C5F59"
  mint-on-dark: "#5EEAD4"
  quartz-ground: "#F8FAFC"
  mist-feldspar: "#E6EEF4"
  mist-feldspar-hover: "#D8E5F0"
  pure-quartz: "#FFFFFF"
  azurite-ink: "#163056"
  azurite-deep: "#0F223F"
  muted-slate: "#475E78"
  accent-ink: "#F8FAFC"
  mist-on-dark: "#CBD8E4"
  hairline-subtle: "rgba(22, 48, 86, 0.11)"
  hairline-strong: "rgba(22, 48, 86, 0.22)"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Public Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "40px"
  section-y: "44px"
components:
  button-primary:
    backgroundColor: "{colors.malachite-teal}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.malachite-deep}"
  button-secondary:
    backgroundColor: "{colors.pure-quartz}"
    textColor: "{colors.azurite-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "6px 12px"
  button-secondary-hover:
    backgroundColor: "{colors.mist-feldspar}"
  button-compact-accent:
    backgroundColor: "{colors.malachite-teal}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "6px 12px"
  button-compact-accent-hover:
    backgroundColor: "{colors.malachite-deep}"
  button-compact-dark:
    backgroundColor: "{colors.azurite-ink}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
  tab-pill:
    backgroundColor: "{colors.mist-feldspar}"
    textColor: "{colors.azurite-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "6px 12px"
  tab-pill-active:
    backgroundColor: "{colors.azurite-ink}"
    textColor: "{colors.accent-ink}"
  webgl-toggle-active:
    backgroundColor: "{colors.malachite-teal}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  chip-metric:
    backgroundColor: "{colors.pure-quartz}"
    textColor: "{colors.azurite-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "2px 10px"
  card-outer:
    backgroundColor: "{colors.pure-quartz}"
    textColor: "{colors.azurite-ink}"
    rounded: "{rounded.2xl}"
    padding: "24px"
  card-inner:
    backgroundColor: "{colors.pure-quartz}"
    textColor: "{colors.azurite-ink}"
    rounded: "{rounded.xl}"
    padding: "16px"
  card-dark:
    backgroundColor: "{colors.azurite-ink}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.xl}"
    padding: "16px"
  nav-bar:
    backgroundColor: "{colors.quartz-ground}"
    textColor: "{colors.azurite-ink}"
    typography: "{typography.body}"
    padding: "14px 24px"
---

# Design System: Md. Saidul Islam Ropak Portfolio

## Overview

**Creative North Star: "The Azurite Monograph"**

This system frames a single-page Chemistry PhD and R&D portfolio pairing an editorial About-Me portrait hero, a 3D molecular conformer workbench paired directly with research interests, peer-reviewed publication monographs, regulated pharmaceutical R&D experience, academic education, and separate honors, leadership, training certifications, and gallery sections inside a quiet, light-first monograph. Cool quartz surfaces hold biographical narrative and hairline-divided parameter ledgers directly on the canvas without card-in-card clutter, while deep azurite ink structures the WebGL viewport, modals, and focal readouts.

Motion and browser chrome follow a calibrated mineral cadence (`cubic-bezier(0.22, 1, 0.36, 1)` via `--ease-mineral`): root containers use `overflow-x: clip` to preserve sticky navigation without horizontal bleed, hero blocks rise in three staggered steps (420ms at 0ms, 70ms, and 140ms offsets), panel switches and modal frames settle over 280ms, expandable drawers use 300ms grid-row transitions, interactive buttons compress tactilely on press (`0.98` scale over 150ms), and scroll-activated section reveals preserve initial full opacity (`opacity: 1`) until scroll occurs. Text selection highlights in malachite teal, focus rings trace a 2px malachite outline with a 2px offset, links inherit a 4px underline offset, scrollbars narrow to 8px translucent azurite thumbs, and every animation, transition, hover transform, smooth scroll, and 3D molecular spin disables automatically under `prefers-reduced-motion: reduce`.

**Key Characteristics:**
- Light mineral canvas (#F8FAFC) stepped with mist feldspar (#E6EEF4) and pure quartz (#FFFFFF) on single-plane hairline ledgers instead of nested boxes or elevation shadows.
- Single chromatic accent in malachite teal (#0F766E) reserved for primary CTAs, active scrollspy underlines, the reading progress hairline, active WebGL style switches, selected module borders, and modal proof triggers.
- Three-voice academic typography pairing editorial serif headings (Source Serif 4), neutral sans prose (Public Sans) capped at 68ch, and tabular monospace data (JetBrains Mono) with a strict 12px minimum size floor.
- Continuous nine-section single-page architecture linking About, Research, Publications, Experience, Education, Honors & Awards, Academic & community leadership, Training & Certs, and a non-duplicate 14-item visual Gallery via a ten-item sticky scrollspy header.
- Verified real-world photography, graphical abstracts, and primary-source document scans across all 32 active rasters traced cleanly to `Supplementary documents/`.

## Colors

A cool mineral azurite-quartz palette pairing a single malachite-teal action accent with deep azurite ink, muted slate prose, and translucent azurite hairlines.

### Primary
- **Malachite Teal** (#0F766E): Primary compact buttons (`CV` in navbar/drawer, `DOI` links), hero role subtitle, active navigation section underline, reading progress hairline (85% opacity), active research-interest 2px left indicator and `3D:` molecule tag, active WebGL render-style toggle inside the 3D viewer HUD, selected ACME module tile borders, inline modal triggers (View certificate, View recognition records, View verified record, Full CV link, zoom icon), section heading accents, degree GPA highlights, timeline/domain metadata, and text selection background.
- **Malachite Deep** (#0C5F59): Hover state fill for primary and compact accent buttons.
- **Mint on Dark** (#5EEAD4): High-legibility teal separator, copied-formula confirmation check, and domain tag inside dark azurite containers (#0F223F WebGL HUD and #163056 module inspector) where standard malachite teal lacks contrast.

### Neutral
- **Quartz Ground** (#F8FAFC): Default page canvas, HTML and body background, flat hairline ledger ground, and sticky header surface at 95% opacity.
- **Mist Feldspar** (#E6EEF4): Secondary fill for inactive tabs and filter pills, BibTeX drawers, tool chips, role badges, selected research-interest rows (`55%` opacity; `30%` on hover), selected ACME module tiles (and 60%-opaque unselected tile hover), publication figure footer strips, lightbox stage backing (70% opacity), hover row tints (25% opacity), photograph container resting ground, and the footer surface at 55% opacity.
- **Mist Feldspar Hover** (#D8E5F0): Hover background for inactive molecule tabs, platform media switches, publication filters, module domain filters, and gallery category pills.
- **Pure Quartz** (#FFFFFF): Raised enclosure fill for the Interactive 3D Molecular Workbench, Education ledger panel, Technical training & certifications card, lightbox dialog, circular portrait double-bezel ring, figure/certificate scan stages, gallery cards, unselected module tiles, secondary outlined buttons, and publication metric chips.
- **Azurite Ink** (#163056): Primary headings and body ink, active molecule/media/publication/domain/gallery pills, compact dark BibTeX copy buttons, the 3Dmol.js WebGL viewport background, and the dark R&D module inspector panel.
- **Azurite Deep** (#0F223F): Translucent dark overlay backdrop for the full-screen `MediaLightbox` modal (88% opacity with 8px backdrop blur) as well as floating HUD badges and camera controls inside the 3D molecule and ACME media frames (85% to 90% opacity).
- **Muted Slate** (#475E78): Secondary prose, journal citations, captions, inactive navigation links, and metadata labels.
- **Accent Ink** (#F8FAFC): High-contrast foreground text on malachite teal buttons, compact dark copy buttons, and active azurite-ink pills.
- **Mist on Dark** (#CBD8E4): Secondary labels, copy icon hints, inactive WebGL controls, and method-scope notes inside dark #163056 and #0F223F containers.
- **Hairline Subtle** (rgba(22, 48, 86, 0.11)): 1px structural dividers across sections, flat ledger grids, outer card borders, gallery card borders, and metric chips.
- **Hairline Strong** (rgba(22, 48, 86, 0.22)): 1px borders on secondary outlined buttons, publication figure preview, portrait frame, lightbox dialog/arrows, and interactive 3Dmol WebGL frames.

### Named Rules
**The Restraint-of-Teal Rule.** Reserve malachite teal (#0F766E) strictly for primary actions, active WebGL render-style controls, reading/section indicators, selected module borders, and inline verification triggers; use azurite ink (#163056) for molecule, media, publication, domain, and gallery filter toggles so secondary controls never compete with primary CTAs.
**The Tonal Azurite Ink Rule.** Never use pure black (#000000) or neutral warm grays for text, UI icons, or borders; derive every ink, divider, and modal backdrop from the cool azurite hue family.

## Typography

**Display Font:** Source Serif 4 (with Georgia, serif fallback)
**Body Font:** Public Sans (with system-ui, -apple-system, sans-serif fallback)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, monospace fallback)

**Character:** Editorial monograph poise meets laboratory precision—Source Serif 4 anchors the researcher's name in the hero, primary section headings, publication titles, and lightbox headers, Public Sans sustains readable biographical and scientific prose constrained to 68ch, and JetBrains Mono locks chemical formulas, DOIs, overall MS (`3.84 / 4.00`) and BSc (`3.65 / 4.00`) GPAs, contact addresses (`ropak41432@gmail.com`), and dates onto aligned tabular columns.

### Hierarchy
- **Display** (600, 2.25rem mobile / 3rem tablet-up, line-height 1.12, tracking -0.025em): Primary `<h1>` hero title (`Md. Saidul Islam Ropak`) only.
- **Headline** (600, 1.5rem mobile / 1.875rem desktop, line-height 1.2, tracking -0.025em): Primary section headings (`Research interests`, `Peer-reviewed publications`, `Experience — Pharmaceutical R&D & scientific software`, `Education`, `Honors & awards`, `Academic & community leadership`, `Technical training & certifications`, `Gallery`).
- **Title** (600 dominant / 500 sub-heading, 1.125rem–1.25rem, line-height 1.375): Publication article titles, lightbox header titles, and ACME platform sub-headings (`500` on the competencies sub-heading).
- **Body** (400, 1rem hero bio paragraphs / 0.875rem section copy, line-height 1.65 base / 1.625 relaxed): Biographical paragraphs, narrative abstracts, research interests, and R&D platform descriptions constrained to 576px–68ch line measure, with global 4px link underline offset.
- **Label** (500–600, 0.75rem minimum across controls, line-height 1.33): Top navigation links and `CV` button (`0.75rem`), buttons, tabs, filter pills, proof inspection triggers, WebGL overlay controls, and captions—no sub-12px interface text.
- **Mono Data** (400–500, 0.75rem minimum, line-height 1.4, tabular-nums): Chemical formulas, DOIs, BibTeX blocks, degree GPAs, dates, gallery/slide counters, email address (`ropak41432@gmail.com`), and credential IDs. Individual course grades and test sub-scores are omitted to keep degree standing high-signal.

### Named Rules
**The Tabular Measurement Rule.** Apply JetBrains Mono with tabular-nums only to quantitative measurements, chemical formulas, DOIs, dates, slide counters, contact chips, and code identifiers—never as decorative styling on prose headings, and never below 12px (`0.75rem`).

## Layout

Content lives inside a centered single-track container (1152px max width) with 16px horizontal padding on mobile and 24px from 640px upward (`overflow-x: clip` on `html` and `body`). Major sections stack vertically with 44px top and bottom padding on mobile and 64px from 640px upward (`#about` uses 48px mobile / 64px tablet / 80px desktop; footer uses 32px mobile / 40px tablet-up), separated by continuous 1px top hairlines rather than full-bleed background bands, and enter below the fold through scroll-activated Web Animations API reveals (`420ms` `cubic-bezier(0.22, 1, 0.36, 1)`) that leave initial and static snapshots at full opacity.

Horizontal splits rely on a 12-column grid: the About Me hero (`#about`) uses an asymmetric 7/5 split (`40px` gap mobile, `48px` gap desktop) ordering the circular portrait first on mobile and last on desktop with external scholarly anchors and email copy control placed directly below the two bio paragraphs; `#research` uses a 6/6 split (`40px` gap) pairing `Research interests` with `MoleculeViewer`; `#experience` uses a 6/6 split (`32px` gap) above the 2-column competencies ledger; `#education` follows directly as a horizontal 2-column degree card; `#awards` and `#leadership` each stack as full-width 2-column hairline-divided grids (`md:grid-cols-2`); and `#certifications` splits 7 training entries across 2 columns (`md:grid-cols-2`, spanning the final entry across both columns). On Paper 1, the publication monograph pairs a 240px–264px Graphical Abstract column with a `1fr` citation column (`20px` gap), while `#gallery` arranges its 14 non-duplicate items across 2 columns on mobile (`12px` gap), 3 columns at 640px (`16px` gap), and 4 columns at 1024px. Every grid column sets zero minimum width (`min-width: 0`) so long DOIs, BibTeX blocks, and WebGL canvases never overflow mobile viewports.

## Elevation & Depth

This design system uses **zero box shadows**. Depth is constructed entirely through flat tonal stepping between Quartz Ground (#F8FAFC), Mist Feldspar (#E6EEF4), Pure Quartz (#FFFFFF), and Azurite Ink (#163056), bounded by single-plane 1px azurite hairlines (rgba(22, 48, 86, 0.11) for structural dividers/cards and 0.22 for interactive frames, photo borders, and secondary buttons).

Backdrop blur appears in three functional places: an 8px blur behind the sticky 95%-opaque header so scrolled text remains legible underneath, an 8px blur behind the full-screen `#0F223F/88` `MediaLightbox` overlay, and a 4px blur behind floating dark HUD badges inside the 3Dmol and ACME media frames. Motion clarifies layer state without lifting shadows: `0.98` active tactile compression (`150ms`), 280ms panel/modal entrance (`translateY(6px)` to `0`), and 300ms grid-row accordions, with hover translation and active scaling forced flat (`transform: none`) under reduced-motion preferences.

### Named Rules
**The Flat-By-Default Rule.** Surfaces stay flat with zero box-shadow at rest and on hover, avoiding card-in-card wrappers in favor of hairline-divided ledgers; state transitions communicate strictly through tonal background shifts, hairline border changes, and calibrated `--ease-mineral` motion over 150ms–420ms.

## Shapes

Corners follow a clean stepped radius hierarchy anchored by 1px hairline boundaries:
- **Outer Workbench, Education, Certifications & Modal Enclosures (16px radius):** 3D Molecular Workbench enclosure, Education panel, Technical training & certifications card, and `MediaLightbox` dialog (`max-w-4xl`, `max-h-[92vh]`).
- **Inner Media, Publication Previews, Gallery Cards & Dark Focal Frames (12px radius):** 3Dmol WebGL viewport, BibTeX drawer, publication Graphical Abstract preview card (`16:10`), ACME platform/stage/team frame (`16:10`), 4:3 `#gallery` photo cards, module selector tiles, and dark module inspector panel.
- **Buttons, Tab Pills & Lightbox Document Frames (8px radius):** Primary and secondary buttons, molecule/filter/gallery category pills, lightbox image viewport frame and close button (`32px × 32px`), mobile nav links, and floating WebGL control strip.
- **Micro Badges, Media/Domain Switches & Chips (6px radius):** Publication metrics, instrumentation tags, role/domain pills, platform-figure and domain toggles, compact dark BibTeX copy button, media `Inspect` badge, and WebGL clickable formula chip.
- **Micro Segmented Controls (4px radius):** Render-style, spin-toggle, and camera-reset controls inside the dark WebGL overlay bar.
- **Circular Portrait Ring, Reading Indicators, Lightbox Arrows & Scrollbar Thumb (9999px circle/pill radius):** Hero formal portrait double-bezel circle (`208px` mobile / `256px` tablet / `288px` desktop diameter with `6px` white frame padding), 2px active navigation underline, `36px × 36px` floating circular lightbox arrows, and 8px custom scrollbar thumb.

A custom 20×20 geometric polyhedral crystal mark in the navigation bar echoes this faceted azurite-and-quartz geometry (`1.05` hover scale), while all Lucide icons standardize on a `1.6` stroke weight.

## Components

### Buttons
Refined, low-profile tactile controls (`0.98` active scale over `150ms` `--ease-mineral`, flat under `prefers-reduced-motion: reduce`) that communicate action cleanly without shadow lift.
- **Shape:** Gently rounded corners (8px radius), tightening to 6px on platform-figure switches, domain filters, and BibTeX copy controls, 4px inside the dark WebGL overlay, and full circle (`36px`) on lightbox carousel navigation arrows.
- **Primary:** Malachite Teal (#0F766E) fill, Accent Ink (#F8FAFC) text; compact variants use 6px vertical by 10px horizontal padding (`CV` button in desktop navbar) or 6px × 12px (`DOI` links with 2px diagonal hover nudge on external icon) at 12px medium weight, while the mobile drawer `CV` button expands to 10px × 16px at 14px medium weight.
- **Hover / Focus:** 180ms color transition to Malachite Deep (#0C5F59); keyboard focus applies a 2px #0F766E outline with 2px offset.
- **Secondary:** Pure Quartz (#FFFFFF) fill with a 1px strong azurite hairline (rgba(22, 48, 86, 0.22)) and Azurite Ink (#163056) text (`6px × 12px`, 12px medium), shifting to Mist Feldspar (#E6EEF4) with subtle malachite hairline tint (`45%`) on hover (`BibTeX` toggle, `CopyEmailButton`).
- **Compact Dark:** Azurite Ink (#163056) fill with Accent Ink (#F8FAFC) text (`4px × 10px`, 6px radius, 12px medium) for the BibTeX drawer `Copy` button.
- **Tab & Filter Pills:** Molecule tabs (`role="tab"` with `ArrowLeft`/`ArrowRight`/`Home`/`End` roving focus), publication filters, platform media switches, module domain filters, and gallery category pills invert from Mist Feldspar (#E6EEF4, `#D8E5F0` on hover) to Azurite Ink (#163056) when selected (`aria-pressed` or `aria-selected`), while WebGL render-style controls use #0F766E when pressed.

### Chips
Quiet inline metadata containers without uppercase styling or heavy borders.
- **Style:** Publication metric chips use Pure Quartz (#FFFFFF) with a 1px subtle hairline and JetBrains Mono 12px text (2px × 10px padding, 6px radius); instrumentation tool tags use Mist Feldspar (#E6EEF4) with 12px mono text (2px × 8px padding, 6px radius); author role badges and ACME launch status chips use #E6EEF4 with 12px medium sans text.

### Cards / Containers, Accordions & Lightbox
Single-plane enclosures, hairline-divided ledgers, grid-row disclosures, and a focus-trapped full-screen document/figure lightbox.
- **Corner Style:** 16px outer enclosures and modals, 12px inner viewports/inspectors/figure previews/gallery cards, while research interests, awards, leadership items, and competency ledgers sit directly on hairline dividers without enclosing boxes.
- **Accordions:** Smooth `grid-template-rows: 0fr -> 1fr` (`300ms` `--ease-mineral`) plus `opacity` (`220ms ease-out`) disclosures (`data-open="true"`) power mobile navigation drawers and collapsible BibTeX citations.
- **MediaLightbox (`MediaLightbox.tsx`):** Full-screen `role="dialog"` (`aria-modal="true"`) on `#0F223F` (88% opacity, 8px blur) framing a `16px`-radius `#FFFFFF` container (`max-w-4xl`, `max-h-[92vh]`), trapping `Tab`/`Shift+Tab` focus across interactive elements, auto-focusing the close button and restoring `previousFocusRef` on close, locking body scroll, supporting `Escape` / `ArrowLeft` / `ArrowRight` keys, rendering unclipped `object-contain` media inside a `max-h-[68vh]` translucent `#E6EEF4` stage (`#FFFFFF` backing), and displaying slide count + caption footer.
- **Border & Shadow:** Zero `box-shadow`; 1px rgba(22, 48, 86, 0.11) structural hairlines strengthening to 0.22 around WebGL viewports, publication graphics, and portrait frames, and #0F766E on selected module tiles or hovered clickable cards (with `motion-reduce` suppressing `-2px` hover lift).

### Navigation
Sticky single-page academic bar with nine-section `IntersectionObserver` scrollspy, reading progress bar, and smooth mobile accordion.
- **Header:** Sticky top bar (`z-index: 40`), 95%-opaque Quartz Ground (#F8FAFC) with 8px backdrop blur and 1px bottom hairline; 14px vertical by 24px horizontal container padding. A 2px malachite-teal bottom progress bar scales horizontally with scroll ratio via `requestAnimationFrame`.
- **Links & Mobile:** Desktop nav (`1024px`+) renders 10 items—9 hash links (`About`, `Research`, `Publications`, `Experience`, `Education`, `Honors & Awards`, `Leadership`, `Training & Certifications`, `Highlights`, updating to `/#...` when viewed on `/cv`) plus the built-in `/cv` route tab (`CV`), driving a 2px malachite underline (`scale-x-100`) via `IntersectionObserver` (`about` active when scrollY `<= 80`, `cv` active on `/cv`); viewports below `1024px` swap to a 40px square hairline toggle expanding the 300ms grid-row drawer.

### Interactive 3D Molecular Workbench (Signature Component)
Bidirectional `#research` explorer (`ResearchWorkbenchSection.tsx` + `MoleculeViewer.tsx`) pairing three research-interest buttons directly with their aligned 3D conformers.
- **Anatomy:** Left 6-column ledger renders the three `Research Interests` items as full-width `<button aria-pressed>` triggers (`75%` `#E6EEF4` tonal fill and `#0F766E` / `#FFFFFF` pill `3D: {name}` tag when active, preserving uniform `1px` `rgba(22, 48, 86, 0.11)` hairline dividers with zero side-border stripes >1px) paired 1-to-1 with the right 6-column `16px`-radius `#FFFFFF` workbench (`Interactive 3D Molecular Workbench` | `Aligned: {topic}`): `2-Methylimidazole` (`C4H6N2`) for Porous Materials, MOFs & Nanocomposites; `Caffeine` (`C8H10N4O2`) for AI & Machine Learning for Chemistry; and `Acetaminophen` (`C8H9NO2`) for Computational Chemistry & Drug Design. Selecting any left topic updates the controlled `MoleculeViewer`, while clicking or keyboard-navigating (`ArrowLeft`/`ArrowRight`/`Home`/`End`) its `role="tab"` strip updates the active topic. Inside `role="tabpanel"`, the 270px–300px tall `3Dmol.js` WebGL canvas sits on #163056 with a top-left clickable translucent #0F223F formula HUD copying `"Name (Formula)"` (#5EEAD4 slash separator, `12px`), bottom-right `aria-pressed` style/spin/reset bar, 280ms caption transitions, and automatic `prefers-reduced-motion: reduce` spin suppression.

### Visual Publications Monograph (Signature Component)
Editorial publication list (`PublicationsSection.tsx`) presenting clickable Graphical Abstracts with lightbox inspection across all three peer-reviewed articles.
- **Anatomy:** Filterable list (`All (3)`, `First author (2)`, `Elsevier (2)` with `aria-pressed`) dividing each article with 1px hairlines; all three peer-reviewed articles feature a crisp `cursor-zoom-in` `16:10` Graphical Abstract preview (`240px–264px` column, `#FFFFFF` stage with `object-contain`, `#E6EEF4` footer bar, `ZoomIn` icon launching `MediaLightbox`) alongside role/journal metadata, `Source Serif 4` bold titles, summaries, mono metric chips, `DOI` link, `BibTeX` grid-row drawer, and compact dark copy control.
- **Verified Active Publication Graphics:**
  - `public/images/publications/pub-rhb-graphical-abstract.png` (1048×600 PNG) — Graphical Abstract (*Colloids Surf. A* 704, 2025, 135477).
  - `public/images/publications/pub-cv-graphical-abstract.png` (1048×600 PNG) — Graphical Abstract synthesized from FE-SEM micrographs (Fig. 2) and Langmuir/PSO findings (*Asian J. Chem.* 37, 2025, 2781–2793).
  - `public/images/publications/pub-heavy-metals-graphical-abstract.png` (1048×600 PNG) — Graphical Abstract synthesized from biosorbent photography (Fig. 1), metal-loaded SEM (Fig. 12), and AAS removal results (*Desalination and Water Treatment* 325, 2026, 101660).

### ACME Experience, Education, Integrated Credentials & Built-In `/cv` (`#experience`, `#education`, `#awards`, `#leadership`, `#certifications`, `#highlights`, `/cv`)
Flattened ACME platform showcase (`RndPlatformShowcase.tsx` at `#experience`), horizontal `#education` ledger, four cleanly separated credential/event sections (`CredentialsShowcase.tsx`), and a dedicated built-in `Curriculum Vitae` page (`src/app/cv/page.tsx`) adapted from `nikyadav002.github.io/cv` — with zero icons preceding any section headings or subheadings.
- **Anatomy:** `#experience` places a 5/7 editorial block pairing ACME R&D Intelligence narrative + 3-mode media switcher (`Platform UI`, `Stage Launch`, `Go-Live Team`) with an enlarged clickable `16:10` figure frame (`Inspect` pill launching the 3-slide `MediaLightbox`) and 2-column Competency ledger. Directly below, `#education` presents the 2-column horizontal MS/BSc ledger (`16px` `#FFFFFF` enclosure). Beneath `#education`, `#awards` (`Honors & Awards`, 4 items), `#leadership` (`Leadership`, 4 roles — 3 with proof records), and `#certifications` (`Training & Certifications`, 7 verified trainings) all share the unified `ProofPreviewCard` pattern inside open 2-column hairline-divided grids directly on `#F8FAFC`: compact right-side `168px` `16:10` preview frames (`object-contain`, `#E6EEF4` footer bar with inline `ChevronLeft`/`ChevronRight` image switching `1/N` on multi-record entries plus `ZoomIn` launching `MediaLightbox` at the current frame); `#highlights` presents the 14-item non-duplicate ceremony, launch, plaque, and campus program photo grid (`All (14)`, `ACME Awards & Launches`, `Campus & Conference Programs`) excluding certificate scans already linked in `#certifications`; and `/cv` renders nine single-column hairline cards (`Research Interests`, `Education`, `Work Experience`, `Peer-Reviewed Publications`, `.cv-skill-row` table without pills, `Honors & Awards`, `Leadership`, `Training & Certifications`, and `Academic References`) plus `Print` and `Download PDF` utilities (`print:hidden`).
- **Dual-Mode Raster Framing & Provenance (32 Active Files):** Certificate scans, publication graphical abstracts, and the 3 multi-event campus banner strips (`isBannerStrip: true`) render unclipped via `object-contain` on pure white (`#FFFFFF`, `6px–8px` padding) to preserve seals and signatures, whereas ceremony, lab team, and the circular `#about` studio portrait (`208–288px` double-bezel circle) render via `object-cover object-top`. All primary assets derive from `Supplementary documents/`:
  - `public/images/saidul-ropak-portrait.jpg` (1254×1254 JPEG, 104,034 bytes, SHA-256 `63fc761d9d067133652371a076741841d9fa031690a64327d44834658da47ff7`) ← `Supplementary documents/Formal Photo/993aae5e-b374-45dc-b201-ae07087da6ef.jpg` (framed in the circular `#about` portrait bezel).
  - `public/images/acme-rnd-intelligence.jpg` (1280×720 JPEG, 133,336 bytes, SHA-256 `94c91c834ce799799ca47a96c1bab80576764d58b931900a8b1888517d16aba3`) ← `Supplementary documents/ACME/Web Application Launch/1791217890650.jpg`.
  - `public/images/saidul-ropak-presentation.jpg` (1447×1087 JPEG, 141,890 bytes, SHA-256 `20a1c0143a6d8adb9191b01b7d9b6997483e965cb3c7d58ce04ccf16520a858c`) ← `Supplementary documents/Formal Photo/26cdc29d-683a-43d7-a379-7a32afd8690c.jpg`.
  - `public/images/saidul-ropak-award.jpg` (1086×1448 JPEG, 211,218 bytes, SHA-256 `352dea823119fb7c1e7d5fd154ea4838edf1b1580baa767969067121134a4717`) ← `Supplementary documents/Formal Photo/b7d29b66-f958-4832-93ca-c20bf921ca92.jpg` (linked inside `Star Performer Award — Q3 2026` recognition records).
  - `public/images/evidence/acme-launch-team.jpg` (1280×853 JPEG, 182,322 bytes, SHA-256 `effe0e6b436c52c2eb4537ef3ba9af23b8aab220334237b4506969616d8aa95a`) plus 26 additional verified certificate, award, conference, and program scans in `public/images/evidence/` shared across `#awards`, `#certifications`, and the 14-item `#gallery` grid.

### Named Rules
**The Scoped Raster Provenance Rule.** Every raster asset shipped in `public/images/` must trace to a verified primary source document in `Supplementary documents/` rather than placeholder stock or generative imagery, using unclipped `object-contain` framing for document scans, banner strips, and graphics and `object-cover object-top` for human portraits.

## Do's and Don'ts

### Do:
- **Do** use JetBrains Mono with tabular numerals at 12px (`0.75rem`) or larger for chemical formulas, DOIs, overall degree GPAs, slide counters, contact emails (`ropak41432@gmail.com`), credential IDs, and dates.
- **Do** keep `#gallery` strictly focused on non-duplicate ceremony, launch, conference plaque, and campus program photography while keeping formal certificate scans attached inline to `#awards` and `#certifications` modal triggers.
- **Do** frame graphical abstracts, campus banner strips, and signed certificate scans with `object-contain` on `#FFFFFF` so signatures and seals never clip, and pair them with focus-trapped keyboard-accessible `MediaLightbox` inspection (`Escape`, `Tab`/`Shift+Tab`, `ArrowLeft`/`ArrowRight`, focus restoration).
- **Do** gate all CSS transitions, `--ease-mineral` entrances, hover transforms, scroll reveals (keeping initial `opacity: 1`), and 3D WebGL spin behind `prefers-reduced-motion: reduce`, paired with `overflow-x: clip`, nine-section scrollspy navigation (`#about` through `#gallery`), Left/Right/Home/End roving focus, and uniform `1.6` icon strokes.
- **Do** flatten multi-item research interests, awards, leadership roles, and competency grids onto single-plane `1px` hairline ledgers and trace every shipped image in `public/images/` to `Supplementary documents/`.

### Don't:
- **Don't** add box shadows, drop shadows, gradient fills, or nested card-in-card wrappers onto containers or typography.
- **Don't** place kickers or eyebrows above headings, drop UI label sizes below 12px (`0.75rem`), or hide scrolled sections at `opacity: 0` before user scroll.
- **Don't** substitute pure black (#000000) or warm neutral grays for azurite ink (#163056) or muted slate (#475E78).
- **Don't** crop signed certificates, graphical abstracts, or faces awkwardly—never apply `object-cover` to certificate scans or graphical abstracts, and never include unverified claims, per-course numeric grades, or synthetic photography.
- **Don't** apply monospace styling to narrative headings, bio paragraphs, or decorative marketing labels.