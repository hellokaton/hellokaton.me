"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Sparkles,
} from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { GithubHeatmap } from "@/components/github-heatmap";
import { GitHubIcon, XIcon } from "@/components/icons";
import { StackMarquee } from "@/components/magic-effects";
import {
  copyToClipboard,
  Magnetic,
  playTick,
  SpotlightCard,
  TextScramble,
} from "@/components/motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { useVisualWorld } from "@/components/style-provider";
import {
  OSS_LEDGER,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
} from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

// Code-split Three.js (~500KB) out of the initial critical path for near-instant LCP/TTI
const ThreeStudio = lazy(() => import("@/components/three-studio"));

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const ATELIER_SCREENS = [
  { id: "artifox", label: "Artifox", image: "/images/artifox_hero.webp" },
  {
    id: "y2k-agent-themes",
    label: "Y2K Themes",
    image: "/images/y2k_themes_hero.webp",
  },
  {
    id: "china-ranking",
    label: "China Ranking",
    image: "/images/ranking_hero.webp",
  },
] as const;

const SELECTED_IDS = [
  "artifox",
  "y2k-agent-themes",
  "china-ranking",
  "namesage",
  "bioify",
  "yingshu",
] as const;

/**
 * Curated 6-repo arc: 3 AI-Era Vanguard (MCP / Daily CI / Go AI CLI)
 * + 3 Classic High-Star Foundations (5.8k★ Blade / 4.8k★ Tale / 2.3k★ Java8).
 */
const CURATED_OSS_ORDER = [
  "hellokaton/unsplash-mcp-server",
  "hellokaton/china-ranking",
  "hellokaton/just-icon",
  "lets-blade/blade",
  "otale/tale",
  "hellokaton/30-seconds-of-java8",
] as const;

const CATEGORY_BADGE: Record<ProjectCategory, { zh: string; en: string }> = {
  "ai-product": { zh: "AI 产品", en: "AI Product" },
  "agent-mcp": { zh: "Agent & MCP", en: "Agent & MCP" },
  "dev-tool": { zh: "开发工具", en: "DevTool" },
  oss: { zh: "开源经典", en: "OSS" },
};

/**
 * ATELIER — Champagne Obsidian Flagship
 * 1060px inner frame bounded by 45° diagonal hatched rails + Instrument Serif italic accent +
 * Lazy-loaded 3D Hardware Display + 6-card Curated Visual Gallery + 52-Week Heatmap + 2-Chapter OSS Arc.
 */
export function WorldAtelier({ locale, telemetry }: WorldProps) {
  const { theme } = useVisualWorld();
  const [screenIdx, setScreenIdx] = useState(0);
  const [mount3d, setMount3d] = useState(false);
  const [ready3d, setReady3d] = useState(false);
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);
  const zh = locale === "zh";

  // Defer heavy Three.js chunk load until after first paint so Hero LCP is instant
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setMount3d(true), {
        timeout: 450,
      });
      return () => win.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setMount3d(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  const selectedCards = SELECTED_IDS.map((id) =>
    PROJECTS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const curatedOss = CURATED_OSS_ORDER.map((fullName) =>
    OSS_LEDGER.find((r) => r.fullName === fullName),
  ).filter((r): r is NonNullable<typeof r> => Boolean(r));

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

  const themeSuffix = theme === "light" ? "?theme=light" : "";

  return (
    <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-24 sm:pb-28">
      <div className="mx-auto max-w-[1120px] grid grid-cols-1 sm:grid-cols-[30px_1fr_30px] border-x border-[var(--border)]">
        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-r border-[var(--border)]"
        />

        <div className="min-w-0 bg-[var(--bg)]">
          <SiteHeader locale={locale} currentPath="home" />

          {/* 01 · Editorial Serif-Accented Split Hero + Instant-Paint Monitor → Seamless 3D Upgrade */}
          <section className="px-4 sm:px-9 py-10 sm:py-16 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border border-[var(--accent-border)] bg-[var(--accent-soft)] font-mono text-xs text-[var(--accent)]">
                  <Sparkles className="size-3.5" strokeWidth={1.8} />
                  <TextScramble
                    text="AI NATIVE ATELIER · @hellokaton"
                    triggerOnHover
                  />
                </span>
              </div>

              <h1 className="text-[28px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.18] text-[var(--fg)]">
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

              <p className="text-sm sm:text-[15px] leading-[1.76] text-[var(--fg-muted)] max-w-[46ch]">
                {zh
                  ? "我是 Katon。24k+ GitHub Stars 开源作者，正用多 Agent 编排持续交付有品味的 AI 产品、Skills 与开源基础设施。"
                  : "I'm Katon—24k+ GitHub stars in open source, now orchestrating autonomous agents to ship opinionated AI products, Skills, and developer tools."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Magnetic intensity={0.2}>
                  <a
                    href={`/${locale}/projects/${themeSuffix}`}
                    className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-[4px] bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-semibold hover:opacity-90 active:scale-[0.97] transition-transform"
                  >
                    {zh ? "浏览全部作品" : "Explore Work"}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </Magnetic>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors"
                >
                  <Mail className="size-3.5 text-[var(--accent)]" />
                  {zh ? "联系我" : "Get in touch"}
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
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <div className="relative w-full h-[245px] sm:h-[325px]">
                {/* Instant 0ms SSR Monitor Underlay (LCP paints immediately with zero JS wait) */}
                <div
                  aria-hidden={ready3d}
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 ${
                    ready3d ? "opacity-0 pointer-events-none" : "opacity-100"
                  }`}
                >
                  <div className="relative w-[84%] max-w-[410px] rounded-[5px] p-[5px] bg-[#22201e] border border-[var(--border-strong)] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65)]">
                    <span
                      aria-hidden="true"
                      className="absolute -top-[1.5px] left-3 right-3 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-zinc-950">
                      <img
                        src={ATELIER_SCREENS[screenIdx].image}
                        alt={ATELIER_SCREENS[screenIdx].label}
                        width={960}
                        height={600}
                        fetchPriority="high"
                        decoding="sync"
                        className="size-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="w-7 h-5 bg-gradient-to-b from-zinc-500/70 to-zinc-600/80" />
                  <div className="w-28 h-1.5 rounded-[2px] bg-zinc-500/70 shadow-md" />
                </div>

                {/* Interactive WebGL 3D Monitor — fades in smoothly ONLY once first textured frame is rendered */}
                {mount3d && (
                  <Suspense fallback={null}>
                    <div
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        ready3d ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <ThreeStudio
                        theme={theme}
                        screenImage={ATELIER_SCREENS[screenIdx].image}
                        onReady={() => setReady3d(true)}
                        className="w-full h-full"
                      />
                    </div>
                  </Suspense>
                )}
              </div>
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

          {/* 02 · 6-Card Curated Visual Gallery (3×2 Balanced Grid) */}
          <section className="px-4 sm:px-9 py-10 border-b border-[var(--border)] space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-0.5">
                <h2 className="font-mono text-xs tracking-wider text-[var(--fg-subtle)]">
                  SELECTED ARTIFACTS
                </h2>
                <p className="text-xs text-[var(--fg-muted)]">
                  {zh
                    ? "精选 6 件最具视觉与工程代表性的 AI 产品、Agent Skills 与工具"
                    : "6 visually selected AI products, Agent Skills, and developer tools"}
                </p>
              </div>
              <a
                href={`/${locale}/projects/${themeSuffix}`}
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors shrink-0"
              >
                {zh ? `全部 ${PROJECTS.length} 件` : `All ${PROJECTS.length}`}{" "}
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {selectedCards.map((item) => {
                const badge = CATEGORY_BADGE[item.category];
                return (
                  <SpotlightCard
                    key={item.id}
                    tilt
                    rotationFactor={3.8}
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
                            width={640}
                            height={400}
                            loading="lazy"
                            decoding="async"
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
                        <p className="text-xs leading-relaxed text-[var(--fg-muted)] line-clamp-2">
                          {item.subtitle[locale]}
                        </p>
                      </div>
                    </a>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>

          {/* 03 · Interactive 52-Week GitHub Heatmap */}
          <GithubHeatmap locale={locale} telemetry={telemetry} />

          {/* 04 · Curated 2-Chapter Open-Source Ledger (AI Vanguard + Classic Foundations) */}
          <section id="oss">
            <div className="px-4 sm:px-9 py-4 border-b border-[var(--border)] flex items-center justify-between gap-3">
              <div>
                <h2 className="font-mono text-xs tracking-wider text-[var(--fg-subtle)]">
                  OPEN SOURCE · 24K+ STARS
                </h2>
                <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                  {zh
                    ? "前沿 AI / MCP 工具链与十年千星底层开源代表作"
                    : "AI-era MCP & CLI tooling alongside foundational high-star open source"}
                </p>
              </div>
              <a
                href="https://github.com/hellokaton"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] shrink-0"
              >
                GitHub <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {curatedOss.map((repo) => {
                const isCopied = copiedRepo === repo.fullName;
                return (
                  <SpotlightCard key={repo.fullName}>
                    <div className="group px-4 sm:px-9 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0 flex-1"
                      >
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-sm font-medium text-[var(--fg)] group-hover:underline underline-offset-4">
                            {repo.fullName}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-[3px] border border-[var(--border)] bg-[var(--surface-alt)] font-mono text-[11px] text-[var(--fg-muted)]">
                            {repo.era}
                          </span>
                        </div>
                        <span className="text-xs text-[var(--fg-muted)] truncate">
                          {repo.summary[locale]}
                        </span>
                      </a>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleCopyClone(repo.fullName)}
                          title={
                            zh
                              ? "复制 git clone 命令"
                              : "Copy git clone command"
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
            </div>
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
