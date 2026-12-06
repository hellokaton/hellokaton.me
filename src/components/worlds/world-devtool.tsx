"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  GitBranch,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import {
  BlurFade,
  CountUpNumber,
  EASE_EXPO,
  SpotlightCard,
} from "@/components/motion-primitives";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import type { GithubTelemetry } from "@/lib/github";

const ObsidianCubes = dynamic(
  () => import("@/components/obsidian-cubes").then((m) => m.ObsidianCubes),
  { ssr: false },
);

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
      en: "Drive 2026 coding agents back to a 2008 netcafé. 9 light & dark themes for T3 Code & DeepSeek Harness.",
    },
    image: "/images/y2k_themes_hero.webp",
  },
  {
    id: "game-copycat",
    title: { zh: "game-copycat Skill", en: "game-copycat Skill" },
    desc: {
      zh: "一句 Prompt 端到端交付可玩网页游戏：规则推导、数学校验与真实浏览器实玩验收。",
      en: "Single-prompt Agent Skill: rule synthesis, provable level math, and real browser verification.",
    },
    image: "/images/game_copycat_pourlab.png",
  },
  {
    id: "artifox",
    title: { zh: "Artifox & just-icon", en: "Artifox & just-icon" },
    desc: {
      zh: "面向创作者的 AI 图像视频工作台，与 144★ Go 单文件图标生成 CLI。",
      en: "Creator AI image & video workspace paired with the 144★ single-binary Go icon CLI.",
    },
    gallery: [
      "/images/justicon_camera.png",
      "/images/justicon_lens.png",
      "/images/justicon_wave.png",
    ],
  },
  {
    id: "agent-protocol",
    title: { zh: "Agent Native Protocol", en: "Agent Native Protocol" },
    desc: {
      zh: "对人类优雅，对 Agent 原生。支持 /llms.txt 与 Markdown 镜像直读。",
      en: "Tactile for humans, native for models. Direct /llms.txt and Markdown endpoints.",
    },
    code: true,
  },
] as const;

const AGENT_LOGS = [
  {
    tag: "SKILL",
    color: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    time: "14:23:45",
    msg: "Loaded game-copycat/SKILL.md · 0 warnings",
  },
  {
    tag: "BUILD",
    color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    time: "14:23:48",
    msg: "Turbopack standalone bundle ready (1.4s)",
  },
  {
    tag: "VERIFY",
    color: "text-amber-300 bg-amber-300/10 border-amber-300/20",
    time: "14:23:52",
    msg: "Headless browser visual audit: PASS",
  },
  {
    tag: "SHIP",
    color: "text-zinc-200 bg-white/10 border-white/20",
    time: "14:23:56",
    msg: "Published artifact -> hellokaton.me",
  },
];

export function WorldDevTool({ locale, telemetry }: WorldProps) {
  const tHero = useTranslations("hero");
  const tSec = useTranslations("sections");
  const tBeliefs = useTranslations("beliefs");

  const [tabIdx, setTabIdx] = useState(0);
  const [activeLog, setActiveLog] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveLog((v) => (v + 1) % AGENT_LOGS.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const currentTab = INSPECTOR_TABS[tabIdx];
  const currentProject =
    PROJECTS.find((p) => p.id === currentTab.id) ?? PROJECTS[0];

  const beliefs = [0, 1, 2].map((i) => ({
    title: tBeliefs(`${i}.title`),
    body: tBeliefs(`${i}.body`),
  }));

  const copyLlms = () => {
    navigator.clipboard
      ?.writeText(`curl -s ${PROFILE.url}/llms.txt`)
      .catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const starsK = Number((telemetry.totalStars / 1000).toFixed(1));
  const commitsK = Number((telemetry.contributions12m / 1000).toFixed(1));

  return (
    <div className="relative bg-[#09090b] text-zinc-100">
      {/* Subtle optical top rim glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[360px]"
        style={{
          background:
            "radial-gradient(ellipse 64% 50% at 50% 0%, rgba(255,255,255,0.06), transparent 72%)",
        }}
      />

      {/* Continuous Outer Architectural Vertical Rails */}
      <div className="relative z-10 mx-auto max-w-[1060px] border-x border-white/[0.08]">
        {/* Section 1 — Split Hero with Interactive 3D Obsidian Cube Cluster */}
        <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 px-6 sm:px-10 py-14 sm:py-20 border-b border-white/[0.08]">
          <div className="lg:col-span-7 space-y-6">
            <BlurFade delay={0.02} yOffset={8}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={20}
                  height={20}
                  priority
                  className="size-5 rounded-full object-cover"
                />
                <span className="font-medium text-white">{PROFILE.name}</span>
                <span className="text-zinc-500">·</span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {locale === "zh" ? "中国 · UTC+8" : "China · UTC+8"}
                </span>
              </div>
            </BlurFade>

            <BlurFade delay={0.08} yOffset={10}>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.06] bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                {tHero("devtoolHeadline")}
              </h1>
            </BlurFade>

            <BlurFade delay={0.14} yOffset={10}>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-400 max-w-[50ch]">
                {tHero("intro")}
              </p>
            </BlurFade>

            <BlurFade delay={0.2} yOffset={10}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 min-h-[42px] rounded-lg bg-white text-zinc-950 px-5 py-2 text-sm font-semibold hover:bg-zinc-200 transition-colors"
                >
                  {tHero("primaryCta")}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="https://artifox.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[42px] rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-white/[0.07] transition-colors"
                >
                  Artifox Studio <ArrowUpRight className="size-4" />
                </a>
              </div>
              <p className="mt-4 font-mono text-[11px] text-zinc-500 tabular">
                {telemetry.totalStars.toLocaleString()}+ GitHub Stars ·{" "}
                {telemetry.contributions12m.toLocaleString()} commits / 12m ·{" "}
                @hellokaton
              </p>
            </BlurFade>
          </div>

          <div className="lg:col-span-5">
            <ObsidianCubes />
          </div>
        </section>

        {/* Section 2 — Flush 6-Column Proof Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y lg:divide-y-0 divide-white/[0.08] border-b border-white/[0.08]">
          {PROOF_STRIP.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="h-14 px-4 flex items-center justify-center font-mono text-xs tracking-tight text-zinc-500 hover:text-white hover:bg-white/[0.025] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Section 3 — Interactive Left-Selector + Right-Live-Stage Inspector (Ref 1 Signature) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/[0.08]">
          <div
            role="tablist"
            aria-label="Artifact Inspector"
            className="lg:col-span-5 divide-y divide-white/[0.08] lg:border-r border-white/[0.08]"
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
                  className={`relative w-full p-5 sm:p-6 text-left transition-colors cursor-pointer ${
                    active ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="devtool-inspector-rail"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-white"
                    />
                  )}
                  <div className="text-sm font-medium text-white">
                    {tab.title[locale]}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {tab.desc[locale]}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 p-5 sm:p-7 bg-[#0b0b0e] flex flex-col justify-between min-h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                transition={{ duration: 0.28, ease: EASE_EXPO }}
                className="flex-1 flex flex-col justify-between gap-4"
              >
                {"image" in currentTab && currentTab.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                    <Image
                      src={currentTab.image}
                      alt={currentTab.title[locale]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 580px"
                      className="object-cover"
                    />
                  </div>
                )}

                {"gallery" in currentTab && currentTab.gallery && (
                  <div className="grid grid-cols-3 gap-3.5 my-auto py-4">
                    {currentTab.gallery.map((src) => (
                      <motion.div
                        key={src}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.22, ease: EASE_EXPO }}
                        className="relative aspect-square rounded-xl overflow-hidden border border-white/[0.12] bg-black"
                      >
                        <Image
                          src={src}
                          alt="Generative asset"
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                      </motion.div>
                    ))}
                  </div>
                )}

                {"code" in currentTab && currentTab.code && (
                  <div className="rounded-xl border border-white/[0.1] bg-[#070709] p-5 font-mono text-xs leading-relaxed overflow-x-auto my-auto">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08] text-zinc-500">
                      <span>agent-manifest.ts</span>
                      <button
                        type="button"
                        onClick={copyLlms}
                        className="inline-flex items-center gap-1 text-zinc-300 hover:text-white cursor-pointer"
                      >
                        {copied ? (
                          <Check className="size-3 text-emerald-400" />
                        ) : (
                          <Copy className="size-3" />
                        )}
                        {copied ? tSec("copied") : "curl /llms.txt"}
                      </button>
                    </div>
                    <pre className="text-zinc-300">
                      <code>
                        <span className="text-sky-400">const</span> builder ={" "}
                        <span className="text-amber-300">await</span> fetch(
                        <span className="text-emerald-400">
                          {"'https://hellokaton.me/llms.txt'"}
                        </span>
                        );
                        {"\n\n"}
                        <span className="text-zinc-500">
                          {"// Agent-native builder profile"}
                        </span>
                        {"\n"}
                        <span className="text-sky-400">export const</span> katon
                        = {"{\n"}
                        {"  "}handle:{" "}
                        <span className="text-emerald-400">
                          {"'@hellokaton'"}
                        </span>
                        ,{"\n"}
                        {"  "}origin:{" "}
                        <span className="text-emerald-400">
                          {"'China · UTC+8'"}
                        </span>
                        ,{"\n"}
                        {"  "}stars:{" "}
                        <span className="text-amber-300">
                          {telemetry.totalStars}
                        </span>
                        ,{"\n"}
                        {"  "}commits12m:{" "}
                        <span className="text-amber-300">
                          {telemetry.contributions12m}
                        </span>
                        ,{"\n"}
                        {"  "}focus: [
                        <span className="text-emerald-400">{"'Artifox'"}</span>,{" "}
                        <span className="text-emerald-400">
                          {"'Agent Skills'"}
                        </span>
                        , <span className="text-emerald-400">{"'MCP'"}</span>],
                        {"\n"}
                        {"};"}
                      </code>
                    </pre>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.08] text-xs">
                  <span className="font-mono text-zinc-400 tabular">
                    {currentTab.id === "agent-protocol"
                      ? 'HTTP Link: rel="describedby" · /en.md · /zh.md'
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
                    className="inline-flex items-center gap-1 text-white hover:underline underline-offset-4"
                  >
                    {currentTab.id === "agent-protocol"
                      ? "/llms.txt"
                      : tSec("openLive")}{" "}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Dot-Matrix Section Divider Band — CAPABILITIES (Ref 1 Signature) */}
        <div className="dot-matrix-band h-14 border-b border-white/[0.08] flex items-center justify-center">
          <span className="px-3 py-1 bg-[#09090b] font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            {locale === "zh" ? "工程切片 · USE CASES" : "SHIPPED CAPABILITIES"}
          </span>
        </div>

        {/* Section 4 — 3 Flush Animated Micro-UI Capability Cells (Ref 1 Signature) */}
        <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] border-b border-white/[0.08]">
          {/* Cell 1: Layered Visual Artifacts with Hover Fan-Out */}
          <SpotlightCard className="p-6 flex flex-col justify-between gap-6">
            <div className="group relative h-[180px] flex items-center justify-center">
              <div className="relative w-full max-w-[240px] h-[140px]">
                <div className="absolute inset-0 -translate-y-2 translate-x-2 rotate-[3deg] rounded-xl overflow-hidden border border-white/15 bg-zinc-900 transition-transform duration-500 group-hover:translate-x-5 group-hover:-translate-y-4 group-hover:rotate-[6deg]">
                  <Image
                    src="/images/namesage_hero.png"
                    alt="NameSage"
                    fill
                    sizes="240px"
                    className="object-cover opacity-80"
                  />
                </div>
                <div className="absolute inset-0 rounded-xl overflow-hidden border border-white/20 bg-black shadow-2xl transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-1">
                  <Image
                    src="/images/ranking_hero.png"
                    alt="China GitHub Ranking"
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <h2 className="text-sm font-semibold text-white">
                {beliefs[0].title}
              </h2>
              <p className="text-xs leading-relaxed text-zinc-400">
                {beliefs[0].body}
              </p>
            </div>
          </SpotlightCard>

          {/* Cell 2: Live Animated Agent Activity Stream */}
          <SpotlightCard className="p-6 flex flex-col justify-between gap-6">
            <div className="h-[180px] flex flex-col justify-center gap-2">
              {AGENT_LOGS.slice(0, 3).map((item, i) => {
                const highlighted = activeLog % 3 === i;
                return (
                  <motion.div
                    key={item.tag}
                    animate={{
                      borderColor: highlighted
                        ? "rgba(255,255,255,0.24)"
                        : "rgba(255,255,255,0.08)",
                      backgroundColor: highlighted
                        ? "rgba(255,255,255,0.05)"
                        : "rgba(255,255,255,0.015)",
                    }}
                    transition={{ duration: 0.35 }}
                    className="rounded-lg border px-3 py-2.5 flex items-start gap-2.5"
                  >
                    <span
                      className={`mt-0.5 rounded border px-1.5 py-0.5 font-mono text-[9.5px] shrink-0 ${item.color}`}
                    >
                      {item.tag}
                    </span>
                    <div className="min-w-0 font-mono text-[11px] leading-snug">
                      <div className="text-zinc-500 text-[10px]">
                        {item.time}
                      </div>
                      <div className="text-zinc-200 truncate">{item.msg}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <div className="space-y-1.5">
              <h2 className="text-sm font-semibold text-white">
                {beliefs[1].title}
              </h2>
              <p className="text-xs leading-relaxed text-zinc-400">
                {beliefs[1].body}
              </p>
            </div>
          </SpotlightCard>

          {/* Cell 3: Concentric Orbiting Engineering Stack */}
          <SpotlightCard className="p-6 flex flex-col justify-between gap-6">
            <div className="relative h-[180px] flex items-center justify-center overflow-hidden">
              {/* Outer orbit */}
              <div className="absolute size-[154px] rounded-full border border-white/[0.09] animate-orbit-slow">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 size-6 rounded-full border border-white/15 bg-[#111115] flex items-center justify-center text-zinc-200">
                  <Terminal className="size-3" />
                </span>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 size-6 rounded-full border border-white/15 bg-[#111115] flex items-center justify-center text-sky-400">
                  <GitBranch className="size-3" />
                </span>
              </div>
              {/* Inner orbit */}
              <div className="absolute size-[96px] rounded-full border border-white/[0.12] animate-orbit-reverse">
                <span className="absolute top-1/2 -right-3 -translate-y-1/2 size-6 rounded-full border border-white/15 bg-[#111115] flex items-center justify-center text-emerald-400">
                  <Layers className="size-3" />
                </span>
                <span className="absolute top-1/2 -left-3 -translate-y-1/2 size-6 rounded-full border border-white/15 bg-[#111115] flex items-center justify-center text-amber-300">
                  <Sparkles className="size-3" />
                </span>
              </div>
              {/* Center Core */}
              <div className="relative z-10 size-10 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center text-white shadow-lg">
                <Cpu className="size-4" />
              </div>
            </div>
            <div className="space-y-1.5">
              <h2 className="text-sm font-semibold text-white">
                {beliefs[2].title}
              </h2>
              <p className="text-xs leading-relaxed text-zinc-400">
                {beliefs[2].body}
              </p>
            </div>
          </SpotlightCard>
        </section>

        {/* Dot-Matrix Section Divider Band — TELEMETRY */}
        <div className="dot-matrix-band h-14 border-b border-white/[0.08] flex items-center justify-center">
          <span className="px-3 py-1 bg-[#09090b] font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            {locale === "zh" ? "真实数据 · STATISTICS" : "STATISTICS"}
          </span>
        </div>

        {/* Section 5 — Giant Architectural Dimmed-Gradient Telemetry Numerals (Ref 1 Signature) */}
        <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] border-b border-white/[0.08]">
          {[
            {
              val: starsK,
              dec: 1,
              suf: "K+",
              caption:
                locale === "zh"
                  ? "GitHub 累计开源 Stars"
                  : "Cumulative GitHub Stars",
            },
            {
              val: commitsK,
              dec: 1,
              suf: "K",
              caption:
                locale === "zh"
                  ? "近 12 个月工程提交"
                  : "Contributions in Past 12m",
            },
            {
              val: 46,
              dec: 0,
              suf: "K+",
              caption:
                locale === "zh"
                  ? "X · YouTube · 小红书订阅"
                  : "X · YouTube · XHS Reach",
            },
          ].map((stat) => (
            <div
              key={stat.caption}
              className="py-12 px-6 flex flex-col items-center justify-center text-center"
            >
              <div className="font-mono text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-800 bg-clip-text text-transparent">
                <CountUpNumber
                  value={stat.val}
                  decimals={stat.dec}
                  suffix={stat.suf}
                />
              </div>
              <div className="mt-3 text-xs font-medium text-zinc-400">
                {stat.caption}
              </div>
            </div>
          ))}
        </section>

        {/* Dot-Matrix Section Divider Band — OPEN SOURCE */}
        <div
          id="oss"
          className="dot-matrix-band h-14 border-b border-white/[0.08] flex items-center justify-center"
        >
          <span className="px-3 py-1 bg-[#09090b] font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            {locale === "zh" ? "开源谱系 · OPEN SOURCE" : "OPEN-SOURCE LINEAGE"}
          </span>
        </div>

        {/* Section 6 — 2-Column Flush Open-Source Grid with Mouse Spotlight */}
        <section className="grid grid-cols-1 md:grid-cols-2 border-b border-white/[0.08]">
          {OSS_LEDGER.slice(0, 6).map((repo, i) => (
            <SpotlightCard
              key={repo.fullName}
              spotlightColor="rgba(255, 255, 255, 0.065)"
              className={`border-white/[0.08] ${
                i % 2 === 0 ? "md:border-r" : ""
              } ${i < 4 ? "border-b" : i === 4 ? "border-b md:border-b-0" : ""}`}
            >
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-medium text-white group-hover:underline underline-offset-4">
                    {repo.fullName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 tabular shrink-0">
                    ★ {repo.stars.toLocaleString()}
                    <ArrowUpRight className="size-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {repo.summary[locale]}
                </p>
              </a>
            </SpotlightCard>
          ))}
        </section>

        {/* Section 7 — Architectural Footer Inside Rails */}
        <footer
          id="contact"
          className="px-6 sm:px-10 py-14 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div className="space-y-2 max-w-md">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              {tSec("connect")}
            </h2>
            <p className="text-xs leading-relaxed text-zinc-400">
              {tSec("connectSub")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center min-h-[40px] rounded-lg bg-white text-zinc-950 px-4 py-2 text-xs font-semibold hover:bg-zinc-200 transition-colors"
            >
              {PROFILE.email}
            </a>
            <a
              href="https://x.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[40px] rounded-lg border border-white/[0.14] px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.06] transition-colors"
            >
              X (@hellokaton) <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={copyLlms}
              className="inline-flex items-center gap-1.5 min-h-[40px] rounded-lg border border-white/[0.1] px-3.5 py-2 font-mono text-[11px] text-zinc-400 hover:text-white cursor-pointer transition-colors"
            >
              {copied ? (
                <Check className="size-3 text-emerald-400" />
              ) : (
                <Copy className="size-3" />
              )}
              {copied ? tSec("copied") : "/llms.txt"}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
