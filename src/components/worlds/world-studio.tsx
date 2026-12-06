"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { GithubHeatmap } from "@/components/github-heatmap";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { BlurFade, SpotlightCard } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const DEVICE_SCREENS = [
  {
    id: "artifox",
    label: "Artifox",
    image: "/images/artifox_hero.png",
    accentHex: 0xf97316,
  },
  {
    id: "y2k-agent-themes",
    label: "Y2K Themes",
    image: "/images/y2k_themes_hero.webp",
    accentHex: 0x38bdf8,
  },
  {
    id: "game-copycat",
    label: "game-copycat",
    image: "/images/game_copycat_pourlab.png",
    accentHex: 0x10b981,
  },
  {
    id: "china-ranking",
    label: "Ranking",
    image: "/images/ranking_hero.png",
    accentHex: 0xeab308,
  },
] as const;

/**
 * Edition 2 · STUDIO (视觉展厅)
 * Bold centered Grok / Apple Pro cinematic typography + full-width 3D Hardware Product Stage
 * rendering Katon's REAL screenshots onto a drag-to-orbit chamfered titanium display!
 */
export function WorldStudio({ locale, telemetry }: WorldProps) {
  const { theme, setCmdkOpen } = useVisualWorld();
  const [screenIdx, setScreenIdx] = useState(0);
  const zh = locale === "zh";

  const activeScreen = DEVICE_SCREENS[screenIdx];
  const activeProj =
    PROJECTS.find((p) => p.id === activeScreen.id) ?? PROJECTS[0];

  const bento = [
    PROJECTS.find((p) => p.id === "artifox") ?? PROJECTS[2],
    PROJECTS.find((p) => p.id === "y2k-agent-themes") ?? PROJECTS[0],
    PROJECTS.find((p) => p.id === "game-copycat") ?? PROJECTS[1],
    PROJECTS.find((p) => p.id === "namesage") ?? PROJECTS[5],
  ];

  const switchLangHref = `/${zh ? "en" : "zh"}/?world=studio&theme=${theme}`;

  return (
    <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-28 overflow-x-hidden">
      {/* Dramatic Solar Horizon Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 58% 48% at 50% 0%, var(--accent-soft), transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1060px] border-x border-[var(--border)]">
        {/* Clean Minimal Header */}
        <header className="h-14 px-5 sm:px-9 border-b border-[var(--border)] flex items-center justify-between gap-4">
          <a
            href={`/${locale}/?world=studio&theme=${theme}`}
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-tight text-[var(--fg)]"
          >
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={22}
              height={22}
              className="size-5 rounded-[2px] object-cover border border-[var(--border-strong)]"
            />
            <span className="font-mono">KATON</span>
          </a>

          <nav
            aria-label="Primary"
            className="flex items-center gap-4 text-xs text-[var(--fg-muted)]"
          >
            <a
              href={`/${locale}/projects/?world=studio&theme=${theme}`}
              className="py-2 hover:text-[var(--fg)] transition-colors"
            >
              {zh ? "作品" : "Work"}
            </a>
            <a
              href="#oss"
              className="py-2 hover:text-[var(--fg)] transition-colors"
            >
              {zh ? "开源" : "OSS"}
            </a>
            <button
              type="button"
              onClick={() => setCmdkOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[2px] border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              <span>{zh ? "搜索" : "Search"}</span>
              <kbd className="text-[var(--fg-subtle)]">⌘K</kbd>
            </button>
            <a
              href={switchLangHref}
              className="h-8 px-2.5 inline-flex items-center rounded-[2px] border border-[var(--border)] font-mono text-xs text-[var(--fg)] hover:border-[var(--border-strong)]"
            >
              {zh ? "EN" : "中文"}
            </a>
          </nav>
        </header>

        {/* 01 · Bold Centered Cinema Hero + Real 3D Hardware Product Display */}
        <section className="px-5 sm:px-9 pt-14 sm:pt-20 pb-10 border-b border-[var(--border)] text-center">
          <BlurFade delay={0.02} yOffset={6}>
            <div className="inline-flex items-center gap-2 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--fg-muted)]">
              <Sparkles
                className="size-3.5 text-[var(--accent)]"
                strokeWidth={1.8}
              />
              <span>AI NATIVE BUILDER · 24.3K+ STARS</span>
            </div>
          </BlurFade>

          <BlurFade delay={0.06} yOffset={8}>
            <h1 className="mt-6 text-4xl sm:text-6xl font-semibold tracking-[-0.04em] leading-[1.06] text-[var(--fg)] max-w-4xl mx-auto">
              {zh ? (
                <>
                  让审美进入生产，
                  <br />与 Agent 共造下一代软件。
                </>
              ) : (
                <>
                  Make taste productive.
                  <br />
                  Ship the next era with agents.
                </>
              )}
            </h1>
          </BlurFade>

          <BlurFade delay={0.1} yOffset={8}>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[var(--fg-muted)] max-w-[56ch] mx-auto">
              {zh
                ? "我是 Katon（@hellokaton）。拖动下方 3D 硬件屏，直接检视我用自主 Agent 管线交付的真实产品。"
                : "I'm Katon (@hellokaton). Drag the 3D display below to inspect live products shipped with autonomous agents."}
            </p>
          </BlurFade>

          {/* Full-Width Interactive 3D Hardware Display rendering REAL product screenshots */}
          <div className="mt-6 relative">
            <ThreeStudio
              variant="device"
              theme={theme}
              screenImage={activeScreen.image}
              accentHex={activeScreen.accentHex}
              className="w-full h-[270px] sm:h-[400px]"
            />

            {/* Crisp Screen Switcher Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {DEVICE_SCREENS.map((s, idx) => {
                const active = idx === screenIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setScreenIdx(idx)}
                    className={`h-9 px-3.5 rounded-[2px] font-mono text-xs border active:scale-[0.97] transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                        : "bg-[var(--surface)] text-[var(--fg-muted)] border-[var(--border-strong)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
              <a
                href={activeProj.liveUrl || activeProj.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-9 px-3.5 rounded-[2px] border border-[var(--accent)] text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
              >
                {zh ? "体验当前作品" : "Open Live"}{" "}
                <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </section>

        {/* 02 · High-Contrast 2x2 Visual Bento Plates */}
        <section className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--border)]">
          {bento.map((item, i) => (
            <a
              key={item.id}
              href={item.liveUrl || item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block p-6 border-[var(--border)] hover:bg-[var(--surface-alt)]/50 transition-colors ${
                i % 2 === 0 ? "md:border-r" : ""
              } ${i < 2 ? "border-b" : ""}`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-strong)] bg-zinc-950">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h2 className="text-base font-semibold text-[var(--fg)] group-hover:underline underline-offset-4">
                  {item.title}
                </h2>
                <span className="font-mono text-xs text-[var(--fg-subtle)] tabular shrink-0">
                  {item.metric}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                {item.subtitle[locale]}
              </p>
            </a>
          ))}
        </section>

        {/* 03 · 52-Week GitHub Contribution Heatmap */}
        <GithubHeatmap locale={locale} telemetry={telemetry} />

        {/* 04 · Clean Full-Width Open-Source Index */}
        <section
          id="oss"
          className="divide-y divide-[var(--border)] border-b border-[var(--border)]"
        >
          <div className="px-5 sm:px-9 py-4 flex items-center justify-between bg-[var(--surface)]/50">
            <span className="font-mono text-xs tracking-wider text-[var(--fg-subtle)]">
              OPEN SOURCE LINEAGE
            </span>
            <a
              href={`/${locale}/projects/?world=studio&theme=${theme}`}
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg)] hover:underline underline-offset-4"
            >
              {zh ? `全部 ${PROJECTS.length} 件作品` : `All ${PROJECTS.length}`}{" "}
              <ArrowRight className="size-3.5" />
            </a>
          </div>
          {OSS_LEDGER.slice(0, 6).map((repo) => (
            <SpotlightCard key={repo.fullName}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-5 sm:px-9 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                  <span className="font-mono text-sm font-medium text-[var(--fg)] shrink-0 group-hover:underline underline-offset-4">
                    {repo.fullName}
                  </span>
                  <span className="text-xs text-[var(--fg-muted)] truncate">
                    {repo.summary[locale]}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg)] tabular shrink-0">
                  ★ {repo.stars.toLocaleString()}
                  <ArrowUpRight className="size-3.5 text-[var(--fg-subtle)] group-hover:text-[var(--fg)]" />
                </span>
              </a>
            </SpotlightCard>
          ))}
        </section>

        {/* 05 · Icon-First Footer */}
        <footer className="px-5 sm:px-9 py-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {[
              {
                href: `mailto:${PROFILE.email}`,
                label: "Email",
                icon: <Mail className="size-4" strokeWidth={1.65} />,
              },
              {
                href: "https://github.com/hellokaton",
                label: "GitHub",
                icon: <GitHubIcon className="size-4" />,
              },
              {
                href: "https://x.com/hellokaton",
                label: "X",
                icon: <XIcon className="size-3.5" />,
              },
              {
                href: "https://youtube.com/@hellokaton",
                label: "YouTube",
                icon: <YouTubeIcon className="size-4" />,
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="size-9 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg-subtle)]">
            <Terminal className="size-3.5 text-[var(--accent)]" />
            <span>© 2026 Katon · UTC+8</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
