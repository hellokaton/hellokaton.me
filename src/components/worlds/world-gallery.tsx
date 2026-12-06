"use client";

import {
  ArrowRight,
  ArrowUpRight,
  MoveHorizontal,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { GithubHeatmap } from "@/components/github-heatmap";
import { StackMarquee } from "@/components/magic-effects";
import {
  BlurFade,
  Magnetic,
  playTick,
  SpotlightCard,
  TextScramble,
} from "@/components/motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { useVisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROJECTS } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const STAGE_SCREENS = [
  {
    id: "artifox",
    label: "Artifox",
    image: "/images/artifox_hero.png",
    tag: { zh: "AI 视觉工坊", en: "AI Visual Studio" },
  },
  {
    id: "y2k-agent-themes",
    label: "Y2K Themes",
    image: "/images/y2k_themes_hero.webp",
    tag: { zh: "2008 网吧皮肤", en: "2008 Netcafé Skins" },
  },
  {
    id: "game-copycat",
    label: "game-copycat",
    image: "/images/game_copycat_pourlab.png",
    tag: { zh: "Agent Skill", en: "Agent Skill" },
  },
  {
    id: "china-ranking",
    label: "Ranking",
    image: "/images/ranking_hero.png",
    tag: { zh: "312★ · Daily CI", en: "312★ · Daily CI" },
  },
] as const;

/**
 * Edition 2 · GALLERY (光幕台)
 * Unified 1060px + Solar Obsidian/Amber + Wide Centerpiece 3D Hardware Display inside a specular glass stage
 * + 10px refined Bento Cards + Y2K Scrubber + 52-Week Peak-Filter Heatmap.
 */
export function WorldGallery({ locale, telemetry }: WorldProps) {
  const { theme } = useVisualWorld();
  const [screenIdx, setScreenIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(50);
  const zh = locale === "zh";

  const currentScreen = STAGE_SCREENS[screenIdx];
  const currentProject =
    PROJECTS.find((p) => p.id === currentScreen.id) ?? PROJECTS[0];

  return (
    <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-28 overflow-x-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1080px] h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 60% 48% at 50% 0%, var(--accent-soft), transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1060px] border-x border-[var(--border)] bg-[var(--bg)]">
        <SiteHeader locale={locale} currentPath="home" />

        {/* 01 · Compact Editorial Opening + Commanding Wide 3D Hardware Display Stage */}
        <section className="px-5 sm:px-9 pt-10 sm:pt-14 pb-10 border-b border-[var(--border)] space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3.5 max-w-2xl">
              <BlurFade delay={0.02} yOffset={6}>
                <div className="inline-flex items-center gap-2 rounded-[6px] border border-orange-500/25 bg-orange-500/10 px-2.5 py-1 font-mono text-xs text-[var(--accent)]">
                  <Sparkles className="size-3.5" strokeWidth={1.8} />
                  <TextScramble
                    text="AI NATIVE BUILDER · 24.3K+ STARS"
                    triggerOnHover
                  />
                </div>
              </BlurFade>
              <BlurFade delay={0.06} yOffset={8}>
                <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.12] text-[var(--fg)]">
                  {zh
                    ? "让审美进入生产，与 Agent 共造下一代软件。"
                    : "Make taste productive. Ship what comes next."}
                </h1>
              </BlurFade>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Magnetic intensity={0.2}>
                <a
                  href={`/${locale}/projects/?world=gallery&theme=${theme}`}
                  className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-[8px] bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-semibold hover:opacity-90 active:scale-[0.97] transition-transform"
                >
                  {zh
                    ? `全部 ${PROJECTS.length} 件作品`
                    : `All ${PROJECTS.length}`}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <a
                href="https://artifox.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-10 px-4 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)]"
              >
                Artifox <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Wide Specular Glass Stage for 3D Hardware Display */}
          <div className="specular-card rounded-[12px] p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {STAGE_SCREENS.map((s, idx) => {
                  const active = idx === screenIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        playTick("switch");
                        setScreenIdx(idx);
                      }}
                      className={`h-8 px-3 rounded-[6px] font-mono text-xs border active:scale-[0.97] transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                          : "bg-[var(--bg)] text-[var(--fg-muted)] border-[var(--border)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-1 rounded-[6px] border border-orange-500/25 bg-orange-500/10 font-mono text-xs text-[var(--accent)]">
                  {currentScreen.tag[locale]}
                </span>
                <a
                  href={currentProject.liveUrl || currentProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 h-8 px-3 rounded-[6px] border border-[var(--border-strong)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)]"
                >
                  {zh ? "在线体验" : "Open Live"}{" "}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <ThreeStudio
              variant="device"
              theme={theme}
              screenImage={currentScreen.image}
              accentHex={0xf97316}
              className="w-full h-[260px] sm:h-[380px]"
            />
          </div>
        </section>

        <StackMarquee />

        {/* 02 · Dual Specular Bento Showcase (Artifox TiltCard + Interactive Y2K Scrubber) */}
        <section className="px-5 sm:px-9 py-10 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpotlightCard
            tilt
            rotationFactor={3.5}
            className="group specular-card rounded-[10px] hover:border-[var(--border-strong)] transition-colors"
          >
            <a
              href="https://artifox.app"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-[5px] border border-orange-500/25 bg-orange-500/10 font-mono text-xs text-[var(--accent)]">
                  Production SaaS
                </span>
                <ArrowUpRight className="size-4 text-[var(--fg-subtle)] group-hover:text-[var(--fg)]" />
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[var(--border)] bg-zinc-950">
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
          </SpotlightCard>

          <div className="specular-card rounded-[10px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-[5px] border border-sky-500/25 bg-sky-500/10 font-mono text-xs text-sky-600 dark:text-sky-400">
                {zh ? "拖动对比 · 9 套皮肤" : "Drag to Compare · 9 Skins"}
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

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[var(--border)] bg-zinc-950 select-none">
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
                <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-8 rounded-[6px] bg-white text-zinc-950 shadow-md flex items-center justify-center">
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
                  : "Drive 2026 coding agents back to a 2008 netcafé—drag above to compare."}
              </p>
            </div>
          </div>
        </section>

        {/* 03 · 52-Week GitHub Heatmap */}
        <GithubHeatmap locale={locale} telemetry={telemetry} />

        {/* 04 · 2-Column Specular Open-Source Cards */}
        <section id="oss" className="px-5 sm:px-9 py-10 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs tracking-wider text-[var(--fg-subtle)]">
              OPEN SOURCE LINEAGE
            </h2>
            <span className="font-mono text-xs text-[var(--fg-subtle)] tabular">
              {telemetry.totalStars.toLocaleString()}+ ★
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OSS_LEDGER.slice(0, 6).map((repo) => (
              <SpotlightCard
                key={repo.fullName}
                className="specular-card rounded-[10px] hover:border-[var(--border-strong)] transition-colors"
              >
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-medium text-[var(--fg)] group-hover:underline underline-offset-4">
                      {repo.fullName}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] tabular shrink-0">
                      ★ {repo.stars.toLocaleString()}
                      <ArrowUpRight className="size-3.5 text-[var(--fg-subtle)] group-hover:text-[var(--fg)]" />
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                    {repo.summary[locale]}
                  </p>
                </a>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <SiteFooter locale={locale} />
      </div>
    </div>
  );
}
