"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  GitBranch,
  Layers,
  Mail,
  Moon,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import {
  BlurFade,
  CountUpNumber,
  EASE_EXPO,
  SpotlightCard,
} from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const PROOF_STRIP = [
  { label: "Blade 5.8k★", href: "https://github.com/lets-blade/blade" },
  { label: "Tale 4.8k★", href: "https://github.com/otale/tale" },
  { label: "Artifox", href: "https://artifox.app" },
  { label: "Y2K Themes", href: "https://y2k-agent-themes.hellokaton.me" },
  { label: "game-copycat", href: "https://github.com/hellokaton/game-copycat" },
  {
    label: "MCP 240★",
    href: "https://github.com/hellokaton/unsplash-mcp-server",
  },
] as const;

const INSPECTOR_TABS = [
  {
    id: "y2k-agent-themes",
    title: { zh: "Y2K Agent Themes", en: "Y2K Agent Themes" },
    desc: {
      zh: "把 2026 编程 Agent 开回 2008 网吧：9 套浅深双色皮肤，支持 T3 Code 与 DeepSeek Harness。",
      en: "2008 Chinese netcafé skins for 2026 coding agents. 9 light & dark themes for T3 Code & DSH.",
    },
    image: "/images/y2k_themes_hero.webp",
  },
  {
    id: "game-copycat",
    title: { zh: "game-copycat Skill", en: "game-copycat Skill" },
    desc: {
      zh: "一句 Prompt 端到端交付可玩游戏：规则推导、数学校验与真实浏览器实玩验收。",
      en: "Single-prompt Agent Skill: rule synthesis, provable level math, and browser verification.",
    },
    image: "/images/game_copycat_pourlab.png",
  },
  {
    id: "artifox",
    title: { zh: "Artifox & just-icon", en: "Artifox & just-icon" },
    desc: {
      zh: "面向创作者的 AI 图像视频工作台，与 144★ Go 单文件图标生成 CLI。",
      en: "AI visual studio for creators paired with the 144★ single-binary Go icon CLI.",
    },
    gallery: [
      "/images/justicon_camera.png",
      "/images/justicon_lens.png",
      "/images/justicon_wave.png",
    ],
  },
  {
    id: "agent-protocol",
    title: { zh: "Agent Native (/llms.txt)", en: "Agent Native (/llms.txt)" },
    desc: {
      zh: "人眼优雅，Agent 原生。支持 /llms.txt 与 Markdown 镜像直读。",
      en: "Tactile for humans, native for models. Direct /llms.txt and Markdown mirrors.",
    },
    code: true,
  },
] as const;

const AGENT_LOGS = [
  {
    tag: "SKILL",
    color: "text-sky-500 border-sky-500/30 bg-sky-500/10",
    time: "14:23:45",
    msg: "game-copycat/SKILL.md · 0 errors",
  },
  {
    tag: "ASTRO",
    color: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
    time: "14:23:48",
    msg: "Static islands built in 0.9s",
  },
  {
    tag: "AUDIT",
    color: "text-amber-500 border-amber-500/30 bg-amber-500/10",
    time: "14:23:52",
    msg: "Headless Chromium check: PASS",
  },
];

export function WorldDevTool({ locale, telemetry }: WorldProps) {
  const { theme, toggleTheme, setAgentCardOpen } = useVisualWorld();
  const [tabIdx, setTabIdx] = useState(0);
  const [activeLog, setActiveLog] = useState(0);
  const [copied, setCopied] = useState(false);
  const zh = locale === "zh";

  useEffect(() => {
    const id = setInterval(() => {
      setActiveLog((v) => (v + 1) % AGENT_LOGS.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const currentTab = INSPECTOR_TABS[tabIdx];
  const currentProject =
    PROJECTS.find((p) => p.id === currentTab.id) ?? PROJECTS[0];

  const copyLlms = () => {
    navigator.clipboard
      ?.writeText(`curl -s ${PROFILE.url}/llms.txt`)
      .catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const starsK = Number((telemetry.totalStars / 1000).toFixed(1));
  const commitsK = Number((telemetry.contributions12m / 1000).toFixed(1));
  const switchLangHref = `/${zh ? "en" : "zh"}?world=devtool&theme=${theme}`;

  return (
    <div className="relative bg-[var(--bg)] text-[var(--fg)] min-h-screen pb-24">
      {/* Continuous Outer Architectural Rails (0px sharp geometry!) */}
      <div className="relative z-10 mx-auto max-w-[1060px] border-x border-[var(--border)]">
        {/* Native Integrated Header Inside Rails */}
        <header className="h-14 px-6 sm:px-9 border-b border-[var(--border)] flex items-center justify-between gap-4">
          <a
            href={`/${locale}`}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-tight text-[var(--fg)]"
          >
            <Terminal
              className="size-3.5 text-[var(--accent)]"
              strokeWidth={1.8}
            />
            <span>hellokaton</span>
          </a>

          <div className="flex items-center gap-1.5">
            <a
              href={`/${locale}/projects`}
              className="h-8 px-2.5 inline-flex items-center text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              {zh ? "作品" : "Work"}
            </a>
            <a
              href="#oss"
              className="h-8 px-2.5 inline-flex items-center text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              {zh ? "开源" : "OSS"}
            </a>
            <span className="w-px h-3.5 bg-[var(--border-strong)] mx-1" />
            <button
              type="button"
              onClick={() => setAgentCardOpen(true)}
              aria-label="Agent Protocol /llms.txt"
              title="/llms.txt"
              className="size-8 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              <Terminal className="size-3.5" strokeWidth={1.65} />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Theme (D)"
              className="size-8 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="size-3.5" strokeWidth={1.65} />
              ) : (
                <Moon className="size-3.5" strokeWidth={1.65} />
              )}
            </button>
            <a
              href={switchLangHref}
              className="h-8 px-2 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] font-mono text-[11px] text-[var(--fg)] hover:border-[var(--border-strong)]"
            >
              {zh ? "EN" : "中"}
            </a>
          </div>
        </header>

        {/* Section 1 — Split Hero with Studio-Lit PBR 3D Obsidian/Titanium Cube Cluster */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-6 sm:px-9 py-12 sm:py-16 border-b border-[var(--border)]">
          <div className="lg:col-span-7 space-y-5">
            <BlurFade delay={0.02} yOffset={6}>
              <div className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 rounded-[2px] font-mono text-[11px] text-[var(--fg-muted)]">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={18}
                  height={18}
                  className="size-4 rounded-[2px] object-cover"
                />
                <span className="text-[var(--fg)] font-medium">
                  {PROFILE.name}
                </span>
                <span>·</span>
                <span>{zh ? "中国 · UTC+8" : "China · UTC+8"}</span>
              </div>
            </BlurFade>

            <BlurFade delay={0.08} yOffset={8}>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.08] text-[var(--fg)]">
                {zh
                  ? "写过 24k★ 开源，现在带 Agent 舰队造东西。"
                  : "24k★ in open source. Now shipping with a fleet of agents."}
              </h1>
            </BlurFade>

            <BlurFade delay={0.14} yOffset={8}>
              <p className="text-sm sm:text-[15px] leading-[1.7] text-[var(--fg-muted)] max-w-[50ch]">
                {zh
                  ? "代码已经免费，贵的是品味、审美和把野想法变成真产品的手速。最近在打磨 Artifox、Y2K Agent Themes 与 game-copycat。"
                  : "Code is free now—taste, craft, and shipping speed aren't. Building Artifox, Y2K Agent Themes, and game-copycat."}
              </p>
            </BlurFade>

            <BlurFade delay={0.18} yOffset={8}>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`/${locale}/projects`}
                  className="group inline-flex items-center gap-1.5 h-10 rounded-[2px] bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  {zh ? "浏览作品" : "Explore Work"}
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </a>
                <a
                  href="https://artifox.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 h-10 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors"
                >
                  Artifox{" "}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                </a>
                <a
                  href="https://github.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="size-10 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                >
                  <GitHubIcon className="size-4" />
                </a>
                <a
                  href="https://x.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="size-10 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                >
                  <XIcon className="size-3.5" />
                </a>
              </div>
            </BlurFade>
          </div>

          {/* Studio-Lit PBR 3D Chamfered Cube Cluster */}
          <div className="lg:col-span-5">
            <ThreeStudio
              variant="cubes"
              theme={theme}
              className="w-full h-[290px] sm:h-[330px]"
            />
          </div>
        </section>

        {/* Section 2 — Flush 6-Column Proof Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-[var(--border)] border-b border-[var(--border)]">
          {PROOF_STRIP.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 px-3 flex items-center justify-center font-mono text-[11.5px] tracking-tight text-[var(--fg-subtle)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)]/60 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Section 3 — Interactive Left-Selector + Right-Live-Stage Inspector */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--border)]">
          <div
            role="tablist"
            aria-label="Artifact Inspector"
            className="lg:col-span-5 divide-y divide-[var(--border)] lg:border-r border-[var(--border)]"
          >
            {INSPECTOR_TABS.map((tab, idx) => {
              const active = idx === tabIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTabIdx(idx)}
                  className={`relative w-full p-5 text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--surface-alt)]/75"
                      : "hover:bg-[var(--surface-alt)]/35"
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
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--fg)]"
                    />
                  )}
                  <div className="text-[13.5px] font-medium text-[var(--fg)]">
                    {tab.title[locale]}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {tab.desc[locale]}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 p-5 sm:p-6 bg-[var(--surface)] flex flex-col justify-between min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
                transition={{ duration: 0.24, ease: EASE_EXPO }}
                className="flex-1 flex flex-col justify-between gap-4"
              >
                {"image" in currentTab && currentTab.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-strong)] bg-zinc-950">
                    <img
                      src={currentTab.image}
                      alt={currentTab.title[locale]}
                      className="size-full object-cover"
                    />
                  </div>
                )}

                {"gallery" in currentTab && currentTab.gallery && (
                  <div className="grid grid-cols-3 gap-3 my-auto py-3">
                    {currentTab.gallery.map((src) => (
                      <motion.div
                        key={src}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2, ease: EASE_EXPO }}
                        className="aspect-square rounded-[2px] overflow-hidden border border-[var(--border-strong)] bg-zinc-950"
                      >
                        <img
                          src={src}
                          alt="Generative asset"
                          className="size-full object-cover"
                        />
                      </motion.div>
                    ))}
                  </div>
                )}

                {"code" in currentTab && currentTab.code && (
                  <div className="rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed overflow-x-auto my-auto">
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[var(--border)] text-[var(--fg-subtle)]">
                      <span>agent-manifest.ts</span>
                      <button
                        type="button"
                        onClick={copyLlms}
                        aria-label="Copy curl command"
                        className="inline-flex items-center gap-1 text-[var(--fg)] hover:opacity-80 cursor-pointer"
                      >
                        {copied ? (
                          <Check className="size-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="size-3.5" strokeWidth={1.65} />
                        )}
                      </button>
                    </div>
                    <pre className="text-[var(--fg)]">
                      <code>
                        {`const res = await fetch('https://hellokaton.me/llms.txt');\n\nexport const katon = {\n  handle: '@hellokaton',\n  origin: 'China · UTC+8',\n  stars: ${telemetry.totalStars},\n  commits12m: ${telemetry.contributions12m},\n  stack: ['Astro', 'Agents', 'MCP', 'Three.js'],\n};`}
                      </code>
                    </pre>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-[var(--border)] text-xs">
                  <span className="font-mono text-[11px] text-[var(--fg-subtle)] tabular">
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
                    aria-label="Open"
                    className="size-7 inline-flex items-center justify-center rounded-[2px] border border-[var(--border-strong)] text-[var(--fg)] hover:bg-[var(--surface-alt)]"
                  >
                    <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Dot-Matrix Divider — USE CASES */}
        <div className="dot-matrix-band h-12 border-b border-[var(--border)] flex items-center justify-center">
          <span className="px-3 py-0.5 bg-[var(--bg)] font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
            CRAFT &amp; CAPABILITIES
          </span>
        </div>

        {/* Section 4 — 3 Flush Animated Micro-UI Cells (Zero Truncation!) */}
        <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] border-b border-[var(--border)]">
          {/* Cell 1: Layered Visual Fan-Out */}
          <SpotlightCard
            spotlightColor="var(--spotlight)"
            className="p-6 flex flex-col justify-between gap-5"
          >
            <div className="group relative h-[168px] flex items-center justify-center">
              <div className="relative w-full max-w-[230px] h-[132px]">
                <div className="absolute inset-0 -translate-y-2 translate-x-2 rotate-[3deg] rounded-[2px] overflow-hidden border border-[var(--border-strong)] bg-zinc-900 transition-transform duration-500 group-hover:translate-x-5 group-hover:-translate-y-4 group-hover:rotate-[6deg]">
                  <img
                    src="/images/namesage_hero.png"
                    alt="NameSage"
                    loading="lazy"
                    className="size-full object-cover opacity-80"
                  />
                </div>
                <div className="absolute inset-0 rounded-[2px] overflow-hidden border border-[var(--border-strong)] bg-black shadow-xl transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-1">
                  <img
                    src="/images/ranking_hero.png"
                    alt="China GitHub Ranking"
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <h2 className="text-[13.5px] font-semibold text-[var(--fg)]">
                {zh ? "高频交付，死磕手感" : "High velocity, zero slop"}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {zh
                  ? "代码免费了，删掉多余九成的审美才是壁垒。"
                  : "Code is free. Cutting 90% of the noise is the moat."}
              </p>
            </div>
          </SpotlightCard>

          {/* Cell 2: Crisp Live Agent Execution Stream (Fits Cleanly, No Clipping!) */}
          <SpotlightCard
            spotlightColor="var(--spotlight)"
            className="p-6 flex flex-col justify-between gap-5"
          >
            <div className="h-[168px] flex flex-col justify-center gap-2">
              {AGENT_LOGS.map((item, i) => {
                const highlighted = activeLog === i;
                return (
                  <motion.div
                    key={item.tag}
                    animate={{
                      opacity: highlighted ? 1 : 0.62,
                      x: highlighted ? 2 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                    className="rounded-[2px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 flex items-center gap-2"
                  >
                    <span
                      className={`rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] shrink-0 ${item.color}`}
                    >
                      {item.tag}
                    </span>
                    <div className="min-w-0 font-mono text-[10.5px] leading-tight text-[var(--fg)] truncate">
                      {item.msg}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <div className="space-y-1">
              <h2 className="text-[13.5px] font-semibold text-[var(--fg)]">
                {zh ? "自动化验证闭环" : "Verified agent loops"}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {zh
                  ? "每条提交过类型、Lint 与真浏览器实测。"
                  : "Every ship passes types, lint, and real browser checks."}
              </p>
            </div>
          </SpotlightCard>

          {/* Cell 3: Concentric Orbital Engineering Rings */}
          <SpotlightCard
            spotlightColor="var(--spotlight)"
            className="p-6 flex flex-col justify-between gap-5"
          >
            <div className="relative h-[168px] flex items-center justify-center overflow-hidden">
              <div className="absolute size-[146px] rounded-full border border-[var(--border-strong)] animate-orbit-slow">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 size-6 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--fg)]">
                  <Terminal className="size-3" strokeWidth={1.7} />
                </span>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 size-6 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center text-sky-500">
                  <GitBranch className="size-3" strokeWidth={1.7} />
                </span>
              </div>
              <div className="absolute size-[90px] rounded-full border border-[var(--border-strong)] animate-orbit-reverse">
                <span className="absolute top-1/2 -right-3 -translate-y-1/2 size-6 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center text-emerald-500">
                  <Layers className="size-3" strokeWidth={1.7} />
                </span>
                <span className="absolute top-1/2 -left-3 -translate-y-1/2 size-6 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center text-amber-500">
                  <Sparkles className="size-3" strokeWidth={1.7} />
                </span>
              </div>
              <div className="relative z-10 size-9 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center text-[var(--fg)]">
                <Cpu className="size-4" strokeWidth={1.7} />
              </div>
            </div>
            <div className="space-y-1">
              <h2 className="text-[13.5px] font-semibold text-[var(--fg)]">
                {zh ? "人眼优雅，Agent 原生" : "Human UX, agent native"}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {zh
                  ? "一套站点同时服务人类与大模型协议。"
                  : "One surface built for both human eyes and LLMs."}
              </p>
            </div>
          </SpotlightCard>
        </section>

        {/* Dot-Matrix Divider — STATISTICS */}
        <div className="dot-matrix-band h-12 border-b border-[var(--border)] flex items-center justify-center">
          <span className="px-3 py-0.5 bg-[var(--bg)] font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
            STATISTICS
          </span>
        </div>

        {/* Section 5 — Giant Architectural Telemetry Numerals */}
        <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] border-b border-[var(--border)]">
          {[
            {
              val: starsK,
              dec: 1,
              suf: "K+",
              caption: zh ? "GitHub 开源 Stars" : "GitHub Stars",
            },
            {
              val: commitsK,
              dec: 1,
              suf: "K",
              caption: zh ? "近 12 个月提交" : "12m Contributions",
            },
            {
              val: 46,
              dec: 0,
              suf: "K+",
              caption: "X · YouTube · XHS",
            },
          ].map((stat) => (
            <div
              key={stat.caption}
              className="py-10 px-6 flex flex-col items-center justify-center text-center"
            >
              <div className="font-mono text-5xl sm:text-[56px] font-bold tracking-tight text-[var(--fg)]/85">
                <CountUpNumber
                  value={stat.val}
                  decimals={stat.dec}
                  suffix={stat.suf}
                />
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
                {stat.caption}
              </div>
            </div>
          ))}
        </section>

        {/* Dot-Matrix Divider — OPEN SOURCE */}
        <div
          id="oss"
          className="dot-matrix-band h-12 border-b border-[var(--border)] flex items-center justify-center"
        >
          <span className="px-3 py-0.5 bg-[var(--bg)] font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--fg-subtle)]">
            OPEN SOURCE
          </span>
        </div>

        {/* Section 6 — 2-Column Flush Spotlight OSS Grid */}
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
                  <span className="font-mono text-[13px] font-medium text-[var(--fg)] group-hover:underline underline-offset-4">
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

        {/* Section 7 — Sharp Icon-First Architectural Footer */}
        <footer
          id="contact"
          className="px-6 sm:px-9 py-10 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-1.5">
            {[
              {
                href: `mailto:${PROFILE.email}`,
                label: "Email",
                icon: <Mail className="size-3.5" strokeWidth={1.65} />,
              },
              {
                href: "https://github.com/hellokaton",
                label: "GitHub",
                icon: <GitHubIcon className="size-3.5" />,
              },
              {
                href: "https://x.com/hellokaton",
                label: "X",
                icon: <XIcon className="size-3" />,
              },
              {
                href: "https://youtube.com/@hellokaton",
                label: "YouTube",
                icon: <YouTubeIcon className="size-3.5" />,
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="size-8 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>

          <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
            China · UTC+8 · Astro 7
          </span>
        </footer>
      </div>
    </div>
  );
}
