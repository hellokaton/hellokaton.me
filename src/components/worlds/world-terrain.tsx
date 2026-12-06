"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MoveHorizontal,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { GithubHeatmap } from "@/components/github-heatmap";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { BlurFade, SpotlightCard } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROFILE } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

/**
 * Edition 3 · TERRAIN (数据地形)
 * Swiss Editorial bold architectural masthead + 45° diagonal hatched outer gutters +
 * REAL 3D Extruded GitHub Contribution City (34,888 commits in 3D!) + Asymmetric Bento Matrix.
 */
export function WorldTerrain({ locale, telemetry }: WorldProps) {
  const { theme, setCmdkOpen } = useVisualWorld();
  const [splitPct, setSplitPct] = useState(50);
  const zh = locale === "zh";

  const switchLangHref = `/${zh ? "en" : "zh"}/?world=terrain&theme=${theme}`;

  return (
    <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-28">
      {/* 1060px Inner Frame Bounded by Iconic 45° Hatched Architectural Gutters */}
      <div className="mx-auto max-w-[1120px] grid grid-cols-1 sm:grid-cols-[30px_1fr_30px] border-x border-[var(--border)]">
        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-r border-[var(--border)]"
        />

        <div className="min-w-0 bg-[var(--bg)]">
          {/* Swiss Masthead Header */}
          <header className="h-14 px-5 sm:px-9 border-b border-[var(--border)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="font-semibold text-[var(--fg)]">
                KATON // 2026
              </span>
              <span className="hidden sm:inline text-[var(--fg-subtle)]">
                UTC+8 · AI NATIVE BUILDER
              </span>
            </div>

            <nav
              aria-label="Primary"
              className="flex items-center gap-4 text-xs text-[var(--fg-muted)]"
            >
              <a
                href={`/${locale}/projects/?world=terrain&theme=${theme}`}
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

          {/* 01 · Bold Swiss Editorial Masthead + Real 3D Extruded GitHub Commit Terrain */}
          <section className="border-b border-[var(--border)]">
            <div className="px-5 sm:px-9 pt-10 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[var(--border)]">
              <div className="lg:col-span-8 space-y-4">
                <BlurFade delay={0.02} yOffset={6}>
                  <h1 className="text-4xl sm:text-[54px] font-bold tracking-[-0.04em] leading-[1.04] text-[var(--fg)]">
                    {zh
                      ? "用工程密度，雕刻未来。"
                      : "Engineering density, sculpted."}
                  </h1>
                </BlurFade>
                <BlurFade delay={0.06} yOffset={8}>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--fg-muted)] max-w-[54ch]">
                    {zh
                      ? "下方是过去半年真实 GitHub 提交生成的 3D 地形——34,888 次年度脉冲、24,300+ 开源星标，与自主 Agent 一起高频交付 Artifox、Y2K Themes 与 game-copycat。"
                      : "Below is a real 3D relief sculpted from 34,888 annual commits and 24,300+ open-source stars—shipping Artifox, Y2K Themes, and game-copycat with autonomous agents."}
                  </p>
                </BlurFade>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
                <a
                  href={`/${locale}/projects/?world=terrain&theme=${theme}`}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[2px] bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-semibold hover:opacity-90 active:scale-[0.97] transition-transform"
                >
                  {zh ? "全部 14 件作品" : "All 14 Artifacts"}{" "}
                  <ArrowRight className="size-3.5" />
                </a>
                <a
                  href="https://artifox.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 h-10 px-4 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)]"
                >
                  Artifox <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Real 3D Extruded GitHub Contribution Terrain Canvas */}
            <div className="relative bg-[var(--surface)]/65">
              <div className="pointer-events-none absolute top-3 left-5 sm:left-9 z-10 font-mono text-xs text-[var(--fg-subtle)]">
                3D COMMIT TERRAIN · DRAG TO ORBIT ·{" "}
                <span className="text-[var(--accent)]">
                  {telemetry.contributions12m.toLocaleString()} / 12M
                </span>
              </div>
              <ThreeStudio
                variant="terrain"
                theme={theme}
                days={telemetry.days}
                accentHex={0x10b981}
                className="w-full h-[250px] sm:h-[340px]"
              />
            </div>
          </section>

          {/* 02 · High-Contrast Dual Flagship Bento (Artifox + Interactive Y2K Scrubber) */}
          <section className="grid grid-cols-1 lg:grid-cols-2 border-b border-[var(--border)]">
            {/* Left: Artifox Live Chinese Homepage */}
            <a
              href="https://artifox.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border-b lg:border-b-0 lg:border-r border-[var(--border)] hover:bg-[var(--surface-alt)]/40 transition-colors space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent)]">
                  01 · FLAGSHIP SAAS
                </span>
                <ArrowUpRight className="size-4 text-[var(--fg-subtle)] group-hover:text-[var(--fg)]" />
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-strong)] bg-zinc-950">
                <img
                  src="/images/artifox_hero.png"
                  alt="Artifox Studio"
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[var(--fg)]">
                  Artifox Studio
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {zh
                    ? "让你的审美，成为生产力 — 面向创作者与个人品牌的 AI 图像视频工作台。"
                    : "Make your taste productive — AI image & video studio for creators."}
                </p>
              </div>
            </a>

            {/* Right: Interactive Y2K Dark/Light Scrubber */}
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent)]">
                  02 · INTERACTIVE SKIN
                </span>
                <a
                  href="https://y2k-agent-themes.hellokaton.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  Live <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-strong)] bg-zinc-950 select-none">
                <img
                  src="/images/y2k_themes_light.webp"
                  alt="Y2K Light"
                  className="size-full object-cover"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <img
                    src="/images/y2k_themes_hero.webp"
                    alt="Y2K Dark"
                    className="size-full object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/90"
                  style={{ left: `${splitPct}%` }}
                >
                  <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-7 rounded-[2px] bg-white text-zinc-950 shadow-md flex items-center justify-center">
                    <MoveHorizontal className="size-3.5" strokeWidth={1.8} />
                  </span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={splitPct}
                  aria-label="Compare Y2K Dark and Light"
                  onChange={(e) => setSplitPct(Number(e.target.value))}
                  className="absolute inset-0 size-full opacity-0 cursor-ew-resize"
                />
              </div>

              <div>
                <h2 className="text-base font-semibold text-[var(--fg)]">
                  Y2K Agent Themes
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {zh
                    ? "把 2026 编程 Agent 开回 2008 网吧，拖动上方滑块实时切换暗黑与亮色。"
                    : "Drive 2026 coding agents back to a 2008 netcafé—drag above to compare dark & light."}
                </p>
              </div>
            </div>
          </section>

          {/* 03 · 2D Interactive 52-Week Heatmap */}
          <GithubHeatmap locale={locale} telemetry={telemetry} />

          {/* 04 · Swiss Tabular Open-Source Ledger */}
          <section
            id="oss"
            className="divide-y divide-[var(--border)] border-b border-[var(--border)]"
          >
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

        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-l border-[var(--border)]"
        />
      </div>
    </div>
  );
}
