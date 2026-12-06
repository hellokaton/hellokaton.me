"use client";

import { ArrowRight, ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";
import { useState } from "react";
import { GithubHeatmap } from "@/components/github-heatmap";
import { GitHubIcon, XIcon } from "@/components/icons";
import { StackMarquee } from "@/components/magic-effects";
import {
  BlurFade,
  copyToClipboard,
  Magnetic,
  playTick,
  SpotlightCard,
  TextScramble,
} from "@/components/motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROJECTS, type ProjectCategory } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const ATELIER_SCREENS = [
  { id: "artifox", label: "Artifox", image: "/images/artifox_hero.png" },
  {
    id: "y2k-agent-themes",
    label: "Y2K Themes",
    image: "/images/y2k_themes_hero.webp",
  },
  {
    id: "game-copycat",
    label: "game-copycat",
    image: "/images/game_copycat_pourlab.png",
  },
] as const;

const WORLD_ACCENT_HEX: Record<VisualWorld, number> = {
  champagne: 0xd4a359,
  jade: 0x34d399,
  cobalt: 0x60a5fa,
};

const CATEGORY_BADGE: Record<ProjectCategory, { zh: string; en: string }> = {
  "ai-product": { zh: "AI 产品", en: "AI Product" },
  "agent-mcp": { zh: "Agent & MCP", en: "Agent & MCP" },
  "dev-tool": { zh: "开发工具", en: "DevTool" },
  oss: { zh: "开源经典", en: "OSS" },
};

/**
 * ATELIER — Architectural Hatched-Rail Flagship
 * 1060px inner frame bounded by 45° diagonal hatched rails + Instrument Serif italic accent +
 * Live-synced 3D Hardware Display + 3-Column Tilt Gallery + 52-Week Heatmap + OSS Ledger.
 * Precision micro-chamfer radii (3px / 4px / 6px) with 3 curated color palettes.
 */
export function WorldAtelier({ locale, telemetry }: WorldProps) {
  const { world, theme } = useVisualWorld();
  const [screenIdx, setScreenIdx] = useState(0);
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);
  const zh = locale === "zh";

  const cards = [
    PROJECTS.find((p) => p.id === "artifox") ?? PROJECTS[2],
    PROJECTS.find((p) => p.id === "y2k-agent-themes") ?? PROJECTS[0],
    PROJECTS.find((p) => p.id === "game-copycat") ?? PROJECTS[1],
  ];

  const handleCopyClone = async (fullName: string) => {
    playTick("tap");
    const ok = await copyToClipboard(
      `git clone https://github.com/${fullName}.git`,
    );
    if (ok) {
      setCopiedRepo(fullName);
      setTimeout(() => setCopiedRepo(null), 1500);
    }
  };

  return (
    <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-28">
      <div className="mx-auto max-w-[1120px] grid grid-cols-1 sm:grid-cols-[30px_1fr_30px] border-x border-[var(--border)]">
        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-r border-[var(--border)]"
        />

        <div className="min-w-0 bg-[var(--bg)]">
          <SiteHeader locale={locale} currentPath="home" />

          {/* 01 · Editorial Serif-Accented Split Hero + Interactive 3D Hardware Display */}
          <section className="px-5 sm:px-9 py-12 sm:py-16 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <BlurFade delay={0.02} yOffset={6}>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs text-[var(--accent)]">
                  <Sparkles className="size-3.5" strokeWidth={1.8} />
                  <TextScramble
                    text="AI NATIVE ATELIER · @hellokaton"
                    triggerOnHover
                  />
                </span>
              </BlurFade>

              <BlurFade delay={0.06} yOffset={8}>
                <h1 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.16] text-[var(--fg)]">
                  {zh ? (
                    <>
                      代码归于无限，
                      <br />用
                      <span className="font-serif italic font-normal text-[var(--accent)] mx-1.5">
                        Taste
                      </span>
                      雕刻下一代造物。
                    </>
                  ) : (
                    <>
                      Code is infinite.
                      <br />
                      Sculpting what&apos;s next with{" "}
                      <span className="font-serif italic font-normal text-[var(--accent)]">
                        taste
                      </span>
                      .
                    </>
                  )}
                </h1>
              </BlurFade>

              <BlurFade delay={0.1} yOffset={8}>
                <p className="text-sm sm:text-[15px] leading-[1.76] text-[var(--fg-muted)] max-w-[46ch]">
                  {zh
                    ? "我是 Katon。24,300+ GitHub Stars 开源作者，正用多 Agent 编排打磨 Artifox、Y2K Agent Themes 与 game-copycat。"
                    : "I'm Katon—24,300+ GitHub stars in open source, now orchestrating autonomous agents to craft Artifox, Y2K Agent Themes, and game-copycat."}
                </p>
              </BlurFade>

              <BlurFade delay={0.14} yOffset={8}>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Magnetic intensity={0.2}>
                    <a
                      href={`/${locale}/projects/?world=${world}&theme=${theme}`}
                      className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-[4px] bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-semibold hover:opacity-90 active:scale-[0.97] transition-transform"
                    >
                      {zh ? "浏览作品" : "Explore Work"}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </Magnetic>
                  <a
                    href="https://artifox.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 h-10 px-4 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors"
                  >
                    Artifox <ArrowUpRight className="size-3.5" />
                  </a>
                  <a
                    href="https://github.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="size-10 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <GitHubIcon className="size-4" />
                  </a>
                  <a
                    href="https://x.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="size-10 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <XIcon className="size-3.5" />
                  </a>
                </div>
              </BlurFade>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <ThreeStudio
                variant="device"
                theme={theme}
                screenImage={ATELIER_SCREENS[screenIdx].image}
                accentHex={WORLD_ACCENT_HEX[world]}
                className="w-full h-[240px] sm:h-[310px]"
              />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {ATELIER_SCREENS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      playTick("switch");
                      setScreenIdx(idx);
                    }}
                    className={`h-7 px-3 rounded-[4px] font-mono text-xs border active:scale-[0.97] transition-colors cursor-pointer ${
                      screenIdx === idx
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
                <span className="font-mono text-xs text-[var(--fg-subtle)] pl-1">
                  {zh ? "拖拽旋转 3D" : "Drag to orbit"}
                </span>
              </div>
            </div>
          </section>

          <StackMarquee />

          {/* 02 · 3-Column Curated Tactile Showcase */}
          <section className="px-5 sm:px-9 py-10 border-b border-[var(--border)] space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs tracking-wider text-[var(--fg-subtle)]">
                SELECTED ARTIFACTS
              </h2>
              <a
                href={`/${locale}/projects/?world=${world}&theme=${theme}`}
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
              >
                {zh ? `全部 ${PROJECTS.length} 件` : `All ${PROJECTS.length}`}{" "}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {cards.map((item) => {
                const badge = CATEGORY_BADGE[item.category] ?? {
                  zh: "作品",
                  en: "Artifact",
                };
                return (
                  <SpotlightCard
                    key={item.id}
                    tilt
                    rotationFactor={4.2}
                    className="group specular-card rounded-[6px] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <a
                      href={item.liveUrl || item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3.5 space-y-3"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-[var(--border)] bg-zinc-950">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[var(--fg)] truncate">
                            {item.title}
                          </h3>
                          <span className="px-1.5 py-0.5 rounded-[3px] border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs text-[var(--accent)] shrink-0">
                            {badge[locale]}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                          {item.subtitle[locale]}
                        </p>
                      </div>
                    </a>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* 03 · Interactive 52-Week Heatmap */}
          <GithubHeatmap locale={locale} telemetry={telemetry} />

          {/* 04 · Clean Hairline Open-Source Index with 1-Click git clone */}
          <section id="oss" className="divide-y divide-[var(--border)]">
            {OSS_LEDGER.slice(0, 6).map((repo) => {
              const isCopied = copiedRepo === repo.fullName;
              return (
                <SpotlightCard key={repo.fullName}>
                  <div className="group px-5 sm:px-9 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0 flex-1"
                    >
                      <span className="font-mono text-sm font-medium text-[var(--fg)] shrink-0 group-hover:underline underline-offset-4">
                        {repo.fullName}
                      </span>
                      <span className="text-xs text-[var(--fg-muted)] truncate">
                        {repo.summary[locale]}
                      </span>
                    </a>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleCopyClone(repo.fullName)}
                        title={
                          zh ? "复制 git clone 命令" : "Copy git clone command"
                        }
                        className="inline-flex items-center gap-1 h-7 px-2 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] active:scale-[0.97] transition-all cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="size-3 text-[var(--accent)]" />
                            <span className="text-[var(--accent)]">
                              {zh ? "已复制" : "Copied"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" />
                            <span>clone</span>
                          </>
                        )}
                      </button>

                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] tabular min-w-[68px] justify-end"
                      >
                        ★ {repo.stars.toLocaleString()}
                        <ArrowUpRight className="size-3.5 text-[var(--fg-subtle)] group-hover:text-[var(--fg)]" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </section>

          <SiteFooter locale={locale} />
        </div>

        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-l border-[var(--border)]"
        />
      </div>
    </div>
  );
}
