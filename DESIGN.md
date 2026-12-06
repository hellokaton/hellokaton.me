# DESIGN.md — hellokaton.me Design System (2026)

> Single source of truth for humans and AI coding agents editing `hellokaton.me`.

## 1. Brand & Voice
- **Identity**: Katon (`@hellokaton`) — AI Native Builder from China (`UTC+8`). Never mention any specific city.
- **Voice**: Future-facing, sharp, tactile, human. Never corporate SaaS puffery, never dry resume bullets, never self-congratulatory manifesto blocks.
- **Proof over Claims**: Every statement is anchored by live interactive artifacts (Y2K Before/After scrubber, Artifox studio visual, 52-week GitHub contribution heatmap, live `/llms.txt` Agent Markdown toggle).

## 2. Layout & Geometry
- **Primary Frame**: Unified `max-w-[1060px]` continuous vertical architectural rail (`border-x border-[var(--border)]`) across all 3 editions.
- **Radii Law** (Sharp Architectural Precision):
  - `0px`: Outer rails, section dividers, flush grid cells.
  - `2px`: Buttons, tags, inputs, icon tiles, screenshots inside framed stages.
  - `4px`: Floating dock, Command Palette (`⌘K`), heatmap cells (`1.5px`), modal dialogs.
  - Never use `rounded-2xl` or bubbly `rounded-full` buttons.

## 3. Color & Polarity (Full Light & Dark Parity)
- All surfaces use semantic CSS custom properties (`--bg`, `--surface`, `--surface-alt`, `--fg`, `--fg-muted`, `--fg-subtle`, `--border`, `--border-strong`, `--accent`, `--cta-bg`, `--cta-fg`).
- **WCAG AA Floor**: All readable text >= `4.5:1` contrast; functional UI text >= `12px` (`text-xs`).
- **Three Editions (Same 1060px System, Distinct Atmosphere + 3D + Accent)**:
  1. `obsidian` (**Obsidian Grid / 黑曜网格**): Animated grid hero + BorderBeam inspector + 7-cube PBR cluster + Ice-Cyan (`#38bdf8` / `#0284c7`).
  2. `solaris` (**Solaris / 星际光束**): Perspective horizon beam + PBR titanium orbital gyro sculpture + Solar Amber (`#f97316` / `#d94300`).
  3. `blueprint` (**Blueprint / 建筑蓝图**): 45° diagonal hatched outer gutters + crosshair grid + PBR architectural monolith + Emerald (`#10b981` / `#059669`).

## 4. Typography
- **Display & Body**: `Geist` + `Noto Sans SC` (`text-balance` on headings, `text-pretty` on body).
- **Mono & Data**: `Geist Mono` with `font-variant-numeric: tabular-nums`.
- **Floor**: Minimum `12px` (`text-xs`) for all interactive and informational labels.

## 5. Motion & 3D Craft
- **Compositor Only**: Animate `transform` and `opacity` only (`<= 260ms`, `[0.22, 1, 0.36, 1]`).
- **Tactile Press**: Buttons apply `active:scale-[0.97]`.
- **Keyboard Speed**: `⌘K` Command Palette opens/closes with **zero animation** (Raycast principle).
- **3D Studio**: `PMREMGenerator` + `RoomEnvironment` + chamfered `RoundedBoxGeometry` + real drag-to-orbit inertia + `IntersectionObserver` offscreen pause.
- **Reduced Motion**: Always respect `prefers-reduced-motion`.
