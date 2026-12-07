<div align="center">

# hellokaton.me

**Personal Homepage of Katon (`@hellokaton`)**

[Live Site](https://hellokaton.me) · [简体中文](./README.zh-CN.md) · [`/llms.txt`](https://hellokaton.me/llms.txt) · [`/en.md`](https://hellokaton.me/en.md)

</div>

---

## Overview

`hellokaton.me` is my personal homepage — built as an **Agent-Native, static-first** web experience with an architectural Champagne Obsidian design system (`#090807` + `#d4a359`), interactive 3D hardware display, live GitHub telemetry, and first-class machine-readable mirrors for LLMs and coding agents.

## Highlights

- **Champagne Obsidian Atelier Design System** — Architectural `45°` diagonal hatched rails, `Instrument Serif` editorial accent, precision `3px / 4px / 6px` micro-chamfer radii, and full Light / Dark mode support (`D`).
- **Interactive PBR 3D Hardware Display** — Lazy-loaded Three.js brushed-titanium monitor rendering live product screens (`Artifox`, `Y2K Themes`, `China Ranking`) with pointer drag-to-orbit inertia and `IntersectionObserver` offscreen pausing.
- **Agent-Native by Default** — Static [`/llms.txt`](https://hellokaton.me/llms.txt), [`/llms-full.txt`](https://hellokaton.me/llms-full.txt), [`/zh.md`](https://hellokaton.me/zh.md), and [`/en.md`](https://hellokaton.me/en.md) endpoints, plus an instant Human ↔ Agent Markdown view toggle (`M`).
- **Command Palette & Tactile Micro-Interactions** — Zero-latency `⌘K` search across all projects, open-source repositories, and actions; spring-physics magnetic CTAs, 3D tilt cards, and a 52-week interactive GitHub contribution heatmap.
- **Bilingual & Performance-First** — Full Chinese (`/zh`) and English (`/en`) routes with automatic language routing, 0ms static SSR HTML, async-split Three.js chunk, and WebP-optimized media.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Astro 7](https://astro.build) (`output: "static"`) + [React 19](https://react.dev) Islands |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) (`@tailwindcss/vite`) |
| 3D & Motion | [Three.js](https://threejs.org) (lazy-loaded PBR) · [Motion](https://motion.dev) |
| Command Menu | [cmdk](https://cmdk.paco.me) · [Lucide Icons](https://lucide.dev) |
| Quality | [TypeScript](https://www.typescriptlang.org) · [Biome](https://biomejs.dev) |
| Analytics | [Umami](https://umami.is) (privacy-friendly, optional via env) |

## Project Structure

```text
├── public/
│   ├── favicons/                 # App icons
│   └── images/                   # WebP-optimized visual assets
└── src/
    ├── components/
    │   ├── worlds/world-atelier.tsx  # Main Atelier homepage
    │   ├── three-studio.tsx          # Lazy-loaded PBR 3D hardware display
    │   ├── github-heatmap.tsx        # 52-week interactive contribution graph
    │   ├── command-menu.tsx          # ⌘K command palette
    │   ├── agent-markdown-view.tsx   # Live Human ↔ Agent Markdown view
    │   ├── site-chrome.tsx           # Unified header & footer
    │   ├── floating-dock.tsx         # Theme / sound / md / ⌘K dock
    │   └── motion-primitives.tsx     # Tilt, Magnetic, Scramble & tactile audio
    ├── data/profile.ts           # Profile, projects & open-source catalog
    ├── layouts/BaseLayout.astro  # SEO, JSON-LD, fonts & Umami
    ├── lib/
    │   ├── github.ts             # Build-time GitHub telemetry fetcher
    │   └── llms.ts               # /llms.txt & Markdown mirror generator
    └── pages/
        ├── index.astro           # Locale auto-router
        ├── zh/ & en/             # Bilingual homepage & /projects routes
        └── llms*.txt.ts / *.md.ts # Static Agent-Native endpoints
```

## Local Development

```bash
# 1. Install dependencies
pnpm install

# 2. Start local dev server
pnpm dev

# 3. Lint & typecheck
pnpm lint
pnpm typecheck

# 4. Build & preview static output
pnpm build
pnpm preview
```

### Environment Variables (Optional)

Copy `.env.example` if you want Umami analytics enabled in production builds:

```bash
PUBLIC_UMAMI_WEBSITE_ID=your_website_id
PUBLIC_UMAMI_HOST=https://umami.hellokaton.me
```

## License

[MIT](./LICENSE) © Katon (`@hellokaton`)

## Community & Links

- [LINUX DO](https://linux.do) — 真诚、友善、团结、专业，共建你我引以为荣之社区。
