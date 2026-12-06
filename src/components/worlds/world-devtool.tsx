"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Gamepad2,
  Mail,
  MoveHorizontal,
  Palette,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { GithubHeatmap } from "@/components/github-heatmap";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { AnimatedGridBackdrop, StackMarquee } from "@/components/magic-effects";
import {
  BlurFade,
  copyToClipboard,
  EASE_OUT,
  SpotlightCard,
} from "@/components/motion-primitives";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  edition: VisualWorld;
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const EDITION_META: Record<
  VisualWorld,
  {
    studioVariant: "cubes" | "gyro" | "monolith";
    kicker: { zh: string; en: string };
    defaultAccent: number;
  }
> = {
  obsidian: {
    studioVariant: "cubes",
    kicker: {
      zh: "OBSIDIAN GRID · AI NATIVE BUILDER · CHINA",
      en: "OBSIDIAN GRID · AI NATIVE BUILDER · CHINA",
    },
    defaultAccent: 0x38bdf8,
  },
  solaris: {
    studioVariant: "gyro",
    kicker: {
      zh: "SOLARIS · AI NATIVE BUILDER · CHINA",
      en: "SOLARIS · AI NATIVE BUILDER · CHINA",
    },
    defaultAccent: 0xf97316,
  },
  blueprint: {
    studioVariant: "monolith",
    kicker: {
      zh: "BLUEPRINT 1060 · AI NATIVE BUILDER · CHINA",
      en: "BLUEPRINT 1060 · AI NATIVE BUILDER · CHINA",
    },
    defaultAccent: 0x10b981,
  },
};

const INSPECTOR_TABS = [
  {
    id: "y2k-agent-themes",
    icon: Palette,
    accentHex: 0x38bdf8,
    title: { zh: "Y2K Agent Themes", en: "Y2K Agent Themes" },
    desc: {
      zh: "把 2026 编程 Agent 开回 2008 网吧：9 套浅深双色皮肤，拖动滑块实时对比。",
      en: "2008 netcafé skins for 2026 coding agents. Drag the scrubber to compare dark & light.",
    },
    scrubber: {
      dark: "/images/y2k_themes_hero.webp",
      light: "/images/y2k_themes_light.webp",
    },
  },
  {
    id: "artifox",
    icon: Sparkles,
    accentHex: 0xf97316,
    title: { zh: "Artifox Studio", en: "Artifox Studio" },
    desc: {
      zh: "让你的审美，成为生产力 — 面向创作者与个人品牌的 AI 视觉生产工作台。",
      en: "Make your taste productive — AI image & video studio for creators and brands.",
    },
    image: "/images/artifox_hero.png",
  },
  {
    id: "game-copycat",
    icon: Gamepad2,
    accentHex: 0x10b981,
    title: { zh: "game-copycat Skill", en: "game-copycat Skill" },
    desc: {
      zh: "一句 Prompt 端到端交付可玩网页游戏：规则推导、数学校验与真实浏览器实玩验收。",
      en: "Single-prompt Agent Skill: rule synthesis, provable level math, and browser verification.",
    },
    image: "/images/game_copycat_pourlab.png",
  },
  {
    id: "agent-protocol",
    icon: Terminal,
    accentHex: 0x818cf8,
    title: { zh: "Agent Native (/llms.txt)", en: "Agent Native (/llms.txt)" },
    desc: {
      zh: "按 M 或点底部 md 键，整站实时切换为 Agent 可直接消费的结构化 Markdown。",
      en: "Press M or click md in the dock to flip the entire site into structured Agent Markdown.",
    },
    code: true,
  },
] as const;

export function WorldDevTool({ edition, locale, telemetry }: WorldProps) {
  const { theme, setAgentMode, setCmdkOpen } = useVisualWorld();
  const [tabIdx, setTabIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(52);
  const [copied, setCopied] = useState(false);
  const zh = locale === "zh";

  const meta = EDITION_META[edition];
  const currentTab = INSPECTOR_TABS[tabIdx];
  const currentProject =
    PROJECTS.find((p) => p.id === currentTab.id) ?? PROJECTS[0];

  const copyLlms = async () => {
    const ok = await copyToClipboard(`curl -s ${PROFILE.url}/llms.txt`);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  const switchLangHref = `/${zh ? "en" : "zh"}/?world=${edition}&theme=${theme}`;

  const content = (
    <div className="relative z-10 min-w-0 bg-[var(--bg)]">
      {/* Native Integrated Header */}
      <header className="h-14 px-5 sm:px-9 border-b border-[var(--border)] flex items-center justify-between gap-4">
        <a
          href={`/${locale}/?world=${edition}&theme=${theme}`}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-tight text-[var(--fg)]"
        >
          <Terminal
            className="size-3.5 text-[var(--accent)]"
            strokeWidth={1.8}
          />
          <span>hellokaton</span>
        </a>

        <nav
          aria-label="Primary"
          className="flex items-center gap-4 text-xs text-[var(--fg-muted)]"
        >
          <a
            href={`/${locale}/projects/?world=${edition}&theme=${theme}`}
            className="py-2 hover:text-[var(--fg)] transition-colors"
          >
            {zh ? "作品" : "Work"}
          </a>
          <a
            href="#telemetry"
            className="hidden sm:inline py-2 hover:text-[var(--fg)] transition-colors"
          >
            {zh ? "数据" : "Pulse"}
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
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[2px] border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <span>{zh ? "搜索" : "Search"}</span>
            <kbd className="font-mono text-xs text-[var(--fg-subtle)]">⌘K</kbd>
          </button>
          <a
            href={switchLangHref}
            className="h-8 px-2.5 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] font-mono text-xs text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
          >
            {zh ? "EN" : "中文"}
          </a>
        </nav>
      </header>

      {/* 01 · Hero with MagicUI Animated Grid + Rewritten Future-Facing Copy + 3D Sculpture */}
      <section className="relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-5 sm:px-9 py-12 sm:py-16 border-b border-[var(--border)]">
        <AnimatedGridBackdrop edition={edition} />

        <div className="relative z-10 lg:col-span-7 space-y-5">
          <BlurFade delay={0.02} yOffset={6}>
            <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)]/85 backdrop-blur-xs px-2.5 py-1">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={20}
                height={20}
                className="size-5 rounded-[2px] object-cover"
              />
              <span className="font-mono text-xs tracking-wider shiny-text">
                {meta.kicker[locale]}
              </span>
            </div>
          </BlurFade>

          <BlurFade delay={0.06} yOffset={8}>
            <h1
              className={`text-3xl sm:text-[44px] font-semibold tracking-[-0.03em] text-[var(--fg)] ${
                zh ? "leading-[1.18]" : "leading-[1.08]"
              }`}
            >
              {zh ? (
                <>
                  软件不再手写。
                  <br />与 Agent 共创有品味的造物。
                </>
              ) : (
                <>
                  Software is no longer hand-written.
                  <br />
                  Crafting what comes next with agents.
                </>
              )}
            </h1>
          </BlurFade>

          <BlurFade delay={0.1} yOffset={8}>
            <p className="text-sm sm:text-[15px] leading-[1.75] text-[var(--fg-muted)] max-w-[50ch]">
              {zh
                ? "我是 Katon（@hellokaton），来自中国（UTC+8）。从 24,300+ Stars 的开源基础设施出发，如今用自主 Agent 管线高频交付下一代软件——视觉工坊 Artifox、2008 网吧风编程皮肤 Y2K Themes，以及一句 Prompt 吐出完整游戏的 game-copycat。"
                : "I'm Katon (@hellokaton), based in China (UTC+8). From 24,300+ GitHub stars in open source to shipping opinionated software with autonomous agents—Artifox, Y2K Agent Themes, and game-copycat."}
            </p>
          </BlurFade>

          <BlurFade delay={0.14} yOffset={8}>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`/${locale}/projects/?world=${edition}&theme=${theme}`}
                className="group inline-flex items-center gap-1.5 h-10 rounded-[2px] bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 text-xs font-semibold hover:opacity-90 active:scale-[0.97] transition-transform"
              >
                {zh ? "浏览全部作品" : "Explore Artifacts"}
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </a>
              <a
                href="https://artifox.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-10 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)]/90 px-4 text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.97] transition-transform"
              >
                Artifox <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
              </a>
              <a
                href="https://github.com/hellokaton"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="size-10 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href="https://x.com/hellokaton"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="size-10 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                <XIcon className="size-3.5" />
              </a>
            </div>
          </BlurFade>
        </div>

        {/* Drag-to-Orbit Studio-Lit PBR 3D Sculpture (Unique per Edition!) */}
        <div className="relative z-10 lg:col-span-5">
          <ThreeStudio
            variant={meta.studioVariant}
            theme={theme}
            accentHex={
              edition === "obsidian" ? currentTab.accentHex : meta.defaultAccent
            }
            className="w-full h-[220px] sm:h-[315px]"
          />
        </div>
      </section>

      {/* Seamless Monochrome Stack Marquee */}
      <StackMarquee />

      {/* 02 · Interactive Artifact Stage with MagicUI BorderBeam + Y2K Scrubber + Live Artifox */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--border)]">
        <div
          role="tablist"
          aria-label="Artifact Inspector"
          className="lg:col-span-5 divide-y divide-[var(--border)] lg:border-r border-[var(--border)]"
        >
          {INSPECTOR_TABS.map((tab, idx) => {
            const active = idx === tabIdx;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTabIdx(idx)}
                className={`relative w-full p-5 text-left transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--surface-alt)]/85"
                    : "hover:bg-[var(--surface-alt)]/40"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="devtool-inspector-bar"
                    transition={{
                      type: "spring",
                      stiffness: 440,
                      damping: 34,
                    }}
                    className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--accent)]"
                  />
                )}
                <div className="flex items-center gap-2.5">
                  <span
                    className={`size-6 rounded-[2px] inline-flex items-center justify-center border ${
                      active
                        ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border)] text-[var(--fg-muted)] bg-[var(--surface)]"
                    }`}
                  >
                    <Icon className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="text-sm font-medium text-[var(--fg)]">
                    {tab.title[locale]}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {tab.desc[locale]}
                </p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 min-w-0 p-5 sm:p-6 bg-[var(--surface)] flex flex-col justify-between min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="min-w-0 flex-1 flex flex-col justify-between gap-4"
            >
              {/* BorderBeam Framed Live Visual */}
              <div className="border-beam-ring p-px rounded-[3px] bg-[var(--border-strong)]">
                <div className="relative z-10 rounded-[2px] overflow-hidden bg-[var(--bg)]">
                  {"scrubber" in currentTab && currentTab.scrubber && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 select-none">
                      <img
                        src={currentTab.scrubber.light}
                        alt="Y2K Agent Themes Light"
                        className="size-full object-cover"
                      />
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{
                          clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                        }}
                      >
                        <img
                          src={currentTab.scrubber.dark}
                          alt="Y2K Agent Themes Dark"
                          className="size-full object-cover"
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.6)]"
                        style={{ left: `${splitPct}%` }}
                      >
                        <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-7 rounded-[2px] bg-white text-zinc-950 shadow-md flex items-center justify-center">
                          <MoveHorizontal
                            className="size-3.5"
                            strokeWidth={1.8}
                          />
                        </span>
                      </div>

                      <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[2px] bg-black/75 text-white font-mono text-xs">
                        {zh ? "2008 暗黑" : "Dark"}
                      </span>
                      <span className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[2px] bg-white/90 text-zinc-950 font-mono text-xs">
                        {zh ? "2008 亮色" : "Light"}
                      </span>

                      <input
                        type="range"
                        min={8}
                        max={92}
                        value={splitPct}
                        aria-label="Compare Dark and Light Y2K Theme"
                        onChange={(e) => setSplitPct(Number(e.target.value))}
                        className="absolute inset-0 size-full opacity-0 cursor-ew-resize"
                      />
                    </div>
                  )}

                  {"image" in currentTab && currentTab.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                      <img
                        src={currentTab.image}
                        alt={currentTab.title[locale]}
                        className="size-full object-cover"
                      />
                    </div>
                  )}

                  {"code" in currentTab && currentTab.code && (
                    <div className="min-w-0 p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto bg-[var(--bg)]">
                      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[var(--border)] text-[var(--fg-subtle)]">
                        <span>agent-manifest.ts</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setAgentMode(true)}
                            className="px-2.5 py-1 rounded-[2px] border border-[var(--border-strong)] text-xs text-[var(--fg)] hover:bg-[var(--surface-alt)] cursor-pointer"
                          >
                            {zh ? "进入 Markdown 视图" : "Open Markdown View"}
                          </button>
                          <button
                            type="button"
                            onClick={copyLlms}
                            aria-label="Copy curl command"
                            className="size-7 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg)] hover:bg-[var(--surface-alt)] cursor-pointer"
                          >
                            {copied ? (
                              <Check className="size-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="size-3.5" strokeWidth={1.65} />
                            )}
                          </button>
                        </div>
                      </div>
                      <pre className="text-[var(--fg)]">
                        <code>
                          {`const res = await fetch('https://hellokaton.me/llms.txt');\n\nexport const katon = {\n  handle: '@hellokaton',\n  origin: 'China · UTC+8',\n  stars: ${telemetry.totalStars},\n  commits12m: ${telemetry.contributions12m},\n  stack: ['Astro 7', 'Agents', 'MCP', 'Three.js'],\n};`}
                        </code>
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border)] text-xs">
                <span className="font-mono text-xs text-[var(--fg-subtle)] tabular truncate">
                  {currentTab.id === "agent-protocol"
                    ? "/llms.txt · /zh.md · /en.md"
                    : `${currentProject.year} · ${currentProject.metric}`}
                </span>
                <a
                  href={
                    currentTab.id === "agent-protocol"
                      ? "/llms.txt"
                      : currentProject.liveUrl || currentProject.repoUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 h-8 px-3 rounded-[2px] border border-[var(--border-strong)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] shrink-0"
                >
                  {currentTab.id === "agent-protocol"
                    ? "/llms.txt"
                    : zh
                      ? "访问"
                      : "Open"}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Dot-Matrix Divider — GITHUB PULSE */}
      <div
        id="telemetry"
        className="dot-matrix-band h-12 border-b border-[var(--border)] flex items-center justify-center"
      >
        <span className="px-3 py-0.5 bg-[var(--bg)] font-mono text-xs tracking-[0.14em] text-[var(--fg-subtle)]">
          GITHUB TELEMETRY
        </span>
      </div>

      {/* 03 · Interactive 52-Week GitHub Contribution Heatmap + Verified Metrics */}
      <GithubHeatmap locale={locale} telemetry={telemetry} />

      {/* Dot-Matrix Divider — OPEN SOURCE */}
      <div
        id="oss"
        className="dot-matrix-band h-12 border-b border-[var(--border)] flex items-center justify-center"
      >
        <span className="px-3 py-0.5 bg-[var(--bg)] font-mono text-xs tracking-[0.14em] text-[var(--fg-subtle)]">
          OPEN SOURCE
        </span>
      </div>

      {/* 04 · 2-Column Flush Spotlight OSS Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--border)]">
        {OSS_LEDGER.slice(0, 6).map((repo, i) => (
          <SpotlightCard
            key={repo.fullName}
            spotlightColor="var(--spotlight)"
            className={`border-[var(--border)] ${
              i % 2 === 0 ? "md:border-r" : ""
            } ${i < 4 ? "border-b" : i === 4 ? "border-b md:border-b-0" : ""}`}
          >
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-5 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-medium text-[var(--fg)] group-hover:underline underline-offset-4">
                  {repo.fullName}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] tabular shrink-0">
                  ★ {repo.stars.toLocaleString()}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {repo.summary[locale]}
              </p>
            </a>
          </SpotlightCard>
        ))}
      </section>

      {/* 05 · Icon-First Architectural Footer */}
      <footer
        id="contact"
        className="px-5 sm:px-9 py-9 flex items-center justify-between gap-4"
      >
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

        <span className="font-mono text-xs text-[var(--fg-subtle)]">
          © 2026 Katon · China · UTC+8
        </span>
      </footer>
    </div>
  );

  // Blueprint edition adds subtle outer 45° diagonal hatched rails around the 1060px column
  if (edition === "blueprint") {
    return (
      <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-28">
        <div className="mx-auto max-w-[1120px] grid grid-cols-1 sm:grid-cols-[30px_1fr_30px] border-x border-[var(--border)]">
          <div
            aria-hidden="true"
            className="hidden sm:block hatched-rail border-r border-[var(--border)]"
          />
          {content}
          <div
            aria-hidden="true"
            className="hidden sm:block hatched-rail border-l border-[var(--border)]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-28">
      <div className="mx-auto max-w-[1060px] border-x border-[var(--border)]">
        {content}
      </div>
    </div>
  );
}
