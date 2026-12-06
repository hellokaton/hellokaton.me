"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Gamepad2,
  MoveHorizontal,
  Palette,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { GithubHeatmap } from "@/components/github-heatmap";
import { GitHubIcon, XIcon } from "@/components/icons";
import { AnimatedGridBackdrop, StackMarquee } from "@/components/magic-effects";
import {
  BlurFade,
  copyToClipboard,
  EASE_OUT,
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

const INSPECTOR_TABS = [
  {
    id: "artifox",
    icon: Sparkles,
    badge: { zh: "Production SaaS", en: "Production SaaS" },
    badgeTone:
      "border-orange-500/30 bg-orange-500/12 text-orange-600 dark:text-orange-400",
    screen: "/images/artifox_hero.png",
    title: { zh: "Artifox Studio", en: "Artifox Studio" },
    desc: {
      zh: "让你的审美，成为生产力 — 面向创作者与个人品牌的 AI 视觉生产工作台。",
      en: "Make your taste productive — AI image & video studio for creators and brands.",
    },
    image: "/images/artifox_hero.png",
  },
  {
    id: "y2k-agent-themes",
    icon: Palette,
    badge: { zh: "T3 & DSH · 9 套皮肤", en: "T3 & DSH · 9 Skins" },
    badgeTone: "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-400",
    screen: "/images/y2k_themes_hero.webp",
    title: { zh: "Y2K Agent Themes", en: "Y2K Agent Themes" },
    desc: {
      zh: "把 2026 编程 Agent 开回 2008 网吧：拖动滑块实时对比暗黑与亮色皮肤。",
      en: "2008 netcafé skins for 2026 coding agents. Drag the scrubber to compare dark & light.",
    },
    scrubber: {
      dark: "/images/y2k_themes_hero.webp",
      light: "/images/y2k_themes_light.webp",
    },
  },
  {
    id: "game-copycat",
    icon: Gamepad2,
    badge: { zh: "Agent Skill", en: "Agent Skill" },
    badgeTone:
      "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400",
    screen: "/images/game_copycat_pourlab.png",
    title: { zh: "game-copycat Skill", en: "game-copycat Skill" },
    desc: {
      zh: "一句 Prompt 端到端交付可玩网页游戏：规则推导、数学校验与真实浏览器验收。",
      en: "Single-prompt Agent Skill: rule synthesis, provable level math, and browser verification.",
    },
    image: "/images/game_copycat_pourlab.png",
  },
  {
    id: "agent-protocol",
    icon: Terminal,
    badge: { zh: "LLM Native", en: "LLM Native" },
    badgeTone:
      "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400",
    screen: "/images/ranking_hero.png",
    title: { zh: "Agent Native (/llms.txt)", en: "Agent Native (/llms.txt)" },
    desc: {
      zh: "交互式 Agent 查询终端：一键测试大模型如何读取本站，或按 M 切整站 Markdown。",
      en: "Interactive Agent sandbox: test how LLMs read this site, or press M for raw Markdown.",
    },
    llmSandbox: true,
  },
] as const;

const LLM_QUERIES = [
  {
    id: "summary",
    label: { zh: "总结 Katon", en: "Summarize Katon" },
    output: {
      zh: "> Katon (@hellokaton) — AI Native Builder\n> 24,300+ GitHub Stars (Blade 5.8k★ / Tale 4.8k★)\n> 近 12 个月 34,888 次贡献，主攻 Artifox、Agent Skills 与 MCP 协议。",
      en: "> Katon (@hellokaton) — AI Native Builder\n> 24,300+ GitHub Stars (Blade 5.8k★ / Tale 4.8k★)\n> 34,888 contributions in 12m — building Artifox, Agent Skills & MCP.",
    },
  },
  {
    id: "mcp",
    label: { zh: "列出 MCP 与 Skill", en: "List MCP & Skills" },
    output: {
      zh: "- game-copycat (Agent Skill): 一句 Prompt 交付可玩游戏\n- unsplash-mcp-server (240★): uvx unsplash-mcp-server\n- y2k-agent-themes: T3 Code / DeepSeek Harness 2008 网吧皮肤",
      en: "- game-copycat (Agent Skill): single-prompt playable web games\n- unsplash-mcp-server (240★): uvx unsplash-mcp-server\n- y2k-agent-themes: 2008 netcafé skins for T3 Code & DSH",
    },
  },
  {
    id: "curl",
    label: { zh: "curl /llms.txt", en: "curl /llms.txt" },
    output: {
      zh: "$ curl -s https://hellokaton.me/llms.txt\n# 200 OK · text/plain; charset=utf-8\n# 完整镜像: /zh.md · /en.md · /llms-full.txt",
      en: "$ curl -s https://hellokaton.me/llms.txt\n# 200 OK · text/plain; charset=utf-8\n# Full mirrors: /en.md · /zh.md · /llms-full.txt",
    },
  },
] as const;

/**
 * Edition 1 · APEX (曜琥珀)
 * Combines A's 1060px layout + B's Solar Obsidian/Amber palette + B's Live-Synced 3D Hardware Display
 * + Precision 6px-10px radii + Interactive LLM Sandbox + 52-Week Peak-Filter Heatmap.
 */
export function WorldApex({ locale, telemetry }: WorldProps) {
  const { theme, setAgentMode } = useVisualWorld();
  const [tabIdx, setTabIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(52);
  const [llmQueryIdx, setLlmQueryIdx] = useState(0);
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);
  const zh = locale === "zh";

  const currentTab = INSPECTOR_TABS[tabIdx];
  const currentProject =
    PROJECTS.find((p) => p.id === currentTab.id) ?? PROJECTS[0];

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
      <div className="mx-auto max-w-[1060px] border-x border-[var(--border)] bg-[var(--bg)]">
        <SiteHeader locale={locale} currentPath="home" />

        {/* 01 · Split Hero: Left Future-Facing Copy | Right Live-Synced 3D Hardware Display */}
        <section className="relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-5 sm:px-9 py-12 sm:py-16 border-b border-[var(--border)]">
          <AnimatedGridBackdrop id="apex" />

          <div className="relative z-10 lg:col-span-6 space-y-5">
            <BlurFade delay={0.02} yOffset={6}>
              <div className="inline-flex items-center gap-2 rounded-[6px] border border-orange-500/25 bg-orange-500/10 px-2.5 py-1">
                <span className="size-1.5 rounded-full bg-[var(--accent)]" />
                <span className="font-mono text-xs tracking-wide text-[var(--accent)]">
                  <TextScramble
                    text="AI NATIVE BUILDER · 24.3K+ STARS"
                    triggerOnHover
                  />
                </span>
              </div>
            </BlurFade>

            <BlurFade delay={0.06} yOffset={8}>
              <h1
                className={`text-3xl sm:text-[38px] font-semibold tracking-[-0.03em] text-[var(--fg)] ${
                  zh ? "leading-[1.2]" : "leading-[1.08]"
                }`}
              >
                {zh ? (
                  <>
                    软件不再手写。
                    <br />与 Agent 共造下一代造物。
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
              <p className="text-sm sm:text-[15px] leading-[1.75] text-[var(--fg-muted)] max-w-[46ch]">
                {zh
                  ? "我是 Katon（@hellokaton）。从 24,300+ Stars 开源基础设施出发，用自主 Agent 管线高频交付下一代软件——右侧 3D 硬件屏随下方作品实时联动，欢迎拖拽检视。"
                  : "I'm Katon (@hellokaton). From 24,300+ open-source stars to shipping opinionated software with autonomous agents—drag the live 3D display on the right."}
              </p>
            </BlurFade>

            <BlurFade delay={0.14} yOffset={8}>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Magnetic intensity={0.2}>
                  <a
                    href={`/${locale}/projects/?world=apex&theme=${theme}`}
                    className="group inline-flex items-center gap-1.5 h-10 rounded-[8px] bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 text-xs font-semibold hover:opacity-90 active:scale-[0.97] transition-transform"
                  >
                    {zh ? "浏览全部作品" : "Explore Artifacts"}
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                    />
                  </a>
                </Magnetic>
                <a
                  href="https://artifox.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 h-10 rounded-[8px] border border-[var(--border-strong)] bg-[var(--surface)]/90 px-4 text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.97] transition-transform"
                >
                  Artifox{" "}
                  <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                </a>
                <a
                  href="https://github.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="size-10 inline-flex items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <GitHubIcon className="size-4" />
                </a>
                <a
                  href="https://x.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="size-10 inline-flex items-center justify-center rounded-[8px] border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <XIcon className="size-3.5" />
                </a>
              </div>
            </BlurFade>
          </div>

          {/* Live-Synced 3D Hardware Product Display (Drag to Orbit + Instant Screen Switch!) */}
          <div className="relative z-10 lg:col-span-6 space-y-2.5">
            <ThreeStudio
              variant="device"
              theme={theme}
              screenImage={currentTab.screen}
              accentHex={0xf97316}
              className="w-full h-[240px] sm:h-[315px]"
            />
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {INSPECTOR_TABS.slice(0, 3).map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTick("switch");
                    setTabIdx(idx);
                  }}
                  className={`h-7 px-2.5 rounded-[6px] font-mono text-xs border active:scale-[0.97] transition-colors cursor-pointer ${
                    tabIdx === idx
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--border)] bg-[var(--surface)]/80 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {tab.title[locale].split(" ")[0]}
                </button>
              ))}
              <span className="font-mono text-xs text-[var(--fg-subtle)] pl-1">
                {zh ? "拖拽旋转 3D" : "Drag to orbit"}
              </span>
            </div>
          </div>
        </section>

        <StackMarquee />

        {/* 02 · Interactive Artifact Stage with Restrained Micro-Badges + Y2K Scrubber + LLM Sandbox */}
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
                  onClick={() => {
                    playTick("switch");
                    setTabIdx(idx);
                  }}
                  className={`relative w-full p-5 text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--surface-alt)]/85"
                      : "hover:bg-[var(--surface-alt)]/40"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="apex-inspector-bar"
                      transition={{
                        type: "spring",
                        stiffness: 440,
                        damping: 34,
                      }}
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-[2px] bg-[var(--accent)]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`size-7 rounded-[6px] inline-flex items-center justify-center border shrink-0 ${
                          active
                            ? "border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)]"
                            : "border-[var(--border)] text-[var(--fg-muted)] bg-[var(--surface)]"
                        }`}
                      >
                        <Icon className="size-3.5" strokeWidth={1.7} />
                      </span>
                      <span className="text-sm font-medium text-[var(--fg)] truncate">
                        {tab.title[locale]}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-[5px] border font-mono text-xs shrink-0 ${tab.badgeTone}`}
                    >
                      {tab.badge[locale]}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">
                    {tab.desc[locale]}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 min-w-0 p-5 sm:p-6 bg-[var(--surface)] flex flex-col justify-between min-h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="min-w-0 flex-1 flex flex-col justify-between gap-4"
              >
                <div className="border-beam-ring p-px rounded-[10px] bg-[var(--border-strong)]">
                  <div className="relative z-10 rounded-[9px] overflow-hidden bg-[var(--bg)]">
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
                          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-8 rounded-[6px] bg-white text-zinc-950 shadow-md flex items-center justify-center">
                            <MoveHorizontal
                              className="size-3.5"
                              strokeWidth={1.8}
                            />
                          </span>
                        </div>

                        <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[5px] bg-black/75 text-white font-mono text-xs">
                          {zh ? "2008 暗黑" : "Dark"}
                        </span>
                        <span className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[5px] bg-white/90 text-zinc-950 font-mono text-xs">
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

                    {"llmSandbox" in currentTab && currentTab.llmSandbox && (
                      <div className="min-w-0 p-5 space-y-4 bg-[var(--bg)] min-h-[290px] flex flex-col justify-between">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {LLM_QUERIES.map((q, i) => (
                              <button
                                key={q.id}
                                type="button"
                                onClick={() => setLlmQueryIdx(i)}
                                className={`h-7 px-2.5 rounded-[6px] font-mono text-xs border transition-colors cursor-pointer ${
                                  llmQueryIdx === i
                                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                                }`}
                              >
                                {q.label[locale]}
                              </button>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setAgentMode(true)}
                            className="h-7 px-2.5 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-fg)] font-mono text-xs font-medium hover:opacity-90 cursor-pointer"
                          >
                            {zh ? "全页 Markdown" : "Full Markdown"}
                          </button>
                        </div>

                        <pre className="font-mono text-xs sm:text-[13px] leading-[1.8] text-[var(--fg)] whitespace-pre-wrap break-words flex-1">
                          <code>{LLM_QUERIES[llmQueryIdx].output[locale]}</code>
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
                    className="inline-flex items-center gap-1 h-8 px-3 rounded-[6px] border border-[var(--border-strong)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] shrink-0"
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
        <div className="dot-matrix-band h-12 border-b border-[var(--border)] flex items-center justify-center">
          <span className="px-3 py-0.5 rounded-[4px] bg-[var(--bg)] font-mono text-xs tracking-[0.14em] text-[var(--fg-subtle)]">
            GITHUB TELEMETRY
          </span>
        </div>

        <GithubHeatmap locale={locale} telemetry={telemetry} />

        {/* Dot-Matrix Divider — OPEN SOURCE */}
        <div
          id="oss"
          className="dot-matrix-band h-12 border-b border-[var(--border)] flex items-center justify-center"
        >
          <span className="px-3 py-0.5 rounded-[4px] bg-[var(--bg)] font-mono text-xs tracking-[0.14em] text-[var(--fg-subtle)]">
            OPEN SOURCE
          </span>
        </div>

        {/* 04 · 2-Column Interactive Spotlight OSS Grid with 1-Click Clone Copy */}
        <section className="grid grid-cols-1 md:grid-cols-2">
          {OSS_LEDGER.slice(0, 6).map((repo, i) => (
            <SpotlightCard
              key={repo.fullName}
              spotlightColor="var(--spotlight)"
              className={`border-[var(--border)] ${
                i % 2 === 0 ? "md:border-r" : ""
              } ${i < 4 ? "border-b" : i === 4 ? "border-b md:border-b-0" : ""}`}
            >
              <div className="group p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-medium text-[var(--fg)] hover:underline underline-offset-4 truncate"
                  >
                    {repo.fullName}
                  </a>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs text-[var(--fg-muted)] tabular">
                      ★ {repo.stars.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyClone(repo.fullName)}
                      aria-label={`Copy git clone for ${repo.fullName}`}
                      title="Copy git clone"
                      className="size-7 inline-flex items-center justify-center rounded-[5px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-subtle)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
                    >
                      {copiedRepo === repo.fullName ? (
                        <Check className="size-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="size-3" strokeWidth={1.7} />
                      )}
                    </button>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {repo.summary[locale]}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </section>

        <SiteFooter locale={locale} />
      </div>
    </div>
  );
}
