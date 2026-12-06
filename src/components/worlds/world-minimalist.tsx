"use client";

import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Gamepad2,
  Globe,
  Image as ImageIcon,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  BlurFade,
  CountUpNumber,
  EASE_EXPO,
} from "@/components/motion-primitives";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const BUILD_ITEMS = [
  {
    id: "artifox",
    icon: Sparkles,
    badgeBg: "bg-zinc-900 text-white",
    images: [
      "/images/justicon_camera.png",
      "/images/justicon_lens.png",
      "/images/justicon_wave.png",
    ],
  },
  {
    id: "y2k-agent-themes",
    icon: Palette,
    badgeBg: "bg-[#e04600] text-white",
    image: "/images/y2k_themes_hero.webp",
  },
  {
    id: "game-copycat",
    icon: Gamepad2,
    badgeBg: "bg-emerald-600 text-white",
    image: "/images/game_copycat_pourlab.png",
  },
  {
    id: "china-ranking",
    icon: Trophy,
    badgeBg: "bg-blue-600 text-white",
    image: "/images/ranking_hero.png",
  },
  {
    id: "unsplash-mcp-server",
    icon: Terminal,
    badgeBg: "bg-amber-600 text-white",
    codeSnippet: `{
  "mcpServers": {
    "unsplash": {
      "command": "uvx",
      "args": ["unsplash-mcp-server"]
    }
  }
}`,
  },
  {
    id: "just-icon",
    icon: ImageIcon,
    badgeBg: "bg-neutral-800 text-white",
    image: "/images/justicon_camera.png",
  },
] as const;

const GALLERY_IDS = ["y2k-agent-themes", "game-copycat", "namesage"] as const;

export function WorldMinimalist({ locale, telemetry }: WorldProps) {
  const tSec = useTranslations("sections");
  const tBeliefs = useTranslations("beliefs");

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const gallery = GALLERY_IDS.map(
    (id) => PROJECTS.find((p) => p.id === id) ?? PROJECTS[0],
  );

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
    <div className="mx-auto max-w-[740px] px-5 sm:px-6 pt-12 sm:pt-16 pb-24">
      {/* Personal Editorial Identity Block */}
      <section className="space-y-6">
        <BlurFade delay={0.02} yOffset={8}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.06, rotate: -2 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={36}
                  height={36}
                  priority
                  className="size-9 rounded-full object-cover ring-1 ring-black/10"
                />
              </motion.div>
              <h1 className="text-lg sm:text-[19px] font-semibold tracking-tight text-[var(--fg)]">
                {PROFILE.name}{" "}
                <span className="font-normal text-[var(--fg-subtle)] text-base">
                  aka{" "}
                </span>
                <span className="font-serif italic font-normal text-[20px] text-[var(--fg)]">
                  hellokaton
                </span>
              </h1>
            </div>
            <span className="font-mono text-xs text-[var(--fg-subtle)]">
              {locale === "zh" ? "中国 · UTC+8" : "China · UTC+8"}
            </span>
          </div>
        </BlurFade>

        <BlurFade delay={0.08} yOffset={8}>
          <nav
            aria-label="Quick Links"
            className="flex items-center gap-5 text-sm text-[var(--fg-muted)]"
          >
            <span className="text-[var(--fg)] font-medium underline decoration-[var(--fg)]/35 underline-offset-[6px]">
              {locale === "zh" ? "首页" : "Home"}
            </span>
            <Link
              href="/projects"
              className="hover:text-[var(--fg)] transition-colors"
            >
              {locale === "zh" ? "全部作品" : "Artifacts"}
            </Link>
            <a href="#oss" className="hover:text-[var(--fg)] transition-colors">
              {locale === "zh" ? "开源谱系" : "Open Source"}
            </a>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs hover:text-[var(--fg)] transition-colors"
            >
              /llms.txt
            </a>
          </nav>
        </BlurFade>

        <BlurFade delay={0.14} yOffset={10}>
          <div className="space-y-4 text-[15.5px] leading-[1.72] text-[var(--fg-muted)]">
            {locale === "zh" ? (
              <>
                <p>
                  来自中国的{" "}
                  <strong className="font-medium text-[var(--fg)]">
                    AI Native Builder
                  </strong>
                  。过去写过 24,300+ Stars 的开源基础设施（
                  <a
                    href="https://github.com/lets-blade/blade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Blade
                  </a>
                  、
                  <a
                    href="https://github.com/otale/tale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Tale
                  </a>
                  ），现在用多 Agent 编排打造下一代有品味的软件——从 AI
                  视觉工作台{" "}
                  <a
                    href="https://artifox.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Artifox
                  </a>
                  ，到把 2026 编程 Agent 开回 2008 网吧的{" "}
                  <a
                    href="https://y2k-agent-themes.hellokaton.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Y2K Agent Themes
                  </a>
                  ，再到一句 Prompt 端到端交付可玩游戏的{" "}
                  <a
                    href="https://github.com/hellokaton/game-copycat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    game-copycat
                  </a>
                  。
                </p>
                <p>
                  当代码边际成本趋近于零，真正稀缺的只剩品味、判断力与不无聊的灵魂。有疯狂想法或深度合作？随时{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    直接发邮件
                  </a>{" "}
                  或在{" "}
                  <a
                    href="https://x.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    X (@hellokaton)
                  </a>{" "}
                  聊。
                </p>
              </>
            ) : (
              <>
                <p>
                  <strong className="font-medium text-[var(--fg)]">
                    AI Native Builder
                  </strong>{" "}
                  from China. After authoring 24,300+ GitHub stars of
                  open-source infrastructure (
                  <a
                    href="https://github.com/lets-blade/blade"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Blade
                  </a>
                  ,{" "}
                  <a
                    href="https://github.com/otale/tale"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Tale
                  </a>
                  ), I now orchestrate autonomous agents to craft opinionated
                  software—from{" "}
                  <a
                    href="https://artifox.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Artifox
                  </a>
                  , to{" "}
                  <a
                    href="https://y2k-agent-themes.hellokaton.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Y2K Agent Themes
                  </a>{" "}
                  (2008 netcafé skins for 2026 coding agents), to{" "}
                  <a
                    href="https://github.com/hellokaton/game-copycat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    game-copycat
                  </a>
                  .
                </p>
                <p>
                  When the marginal cost of code hits zero, taste and
                  imagination are the only moat left. Building something
                  ambitious?{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    Send an email
                  </a>{" "}
                  or DM me on{" "}
                  <a
                    href="https://x.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--fg)] underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors"
                  >
                    X (@hellokaton)
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        </BlurFade>
      </section>

      {/* REACH / SIGNAL — 3 Tactile Metric Cards (Ref 3 Signature) */}
      <section className="mt-12 pt-10 border-t border-dashed border-[var(--border-strong)]">
        <BlurFade delay={0.18} yOffset={8}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              {locale === "zh" ? "真实信号 · REACH" : "REACH & VELOCITY"}
            </h2>
            <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
              {locale === "zh" ? "实时同步" : "Live Telemetry"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {[
              {
                label: "GitHub",
                handle: "@hellokaton",
                href: "https://github.com/hellokaton",
                badgeBg: "bg-zinc-900 text-white",
                glyph: "GH",
                value: starsK,
                decimals: 1,
                suffix: "K+",
                unit: locale === "zh" ? "开源 Stars" : "open-source stars",
                foot:
                  locale === "zh"
                    ? "81 个原创仓 · 5.1k 关注"
                    : "81 repos · 5.1k followers",
              },
              {
                label: locale === "zh" ? "工程密度" : "Velocity",
                handle: "12-Month Pulse",
                href: "https://github.com/hellokaton",
                badgeBg: "bg-[#e04600] text-white",
                glyph: "⚡",
                value: commitsK,
                decimals: 1,
                suffix: "K",
                unit: locale === "zh" ? "近一年提交" : "commits / 12m",
                foot:
                  locale === "zh"
                    ? "多 Agent 编排实战交付"
                    : "Multi-agent shipping pace",
              },
              {
                label: "X & YouTube",
                handle: "@hellokaton",
                href: "https://x.com/hellokaton",
                badgeBg: "bg-neutral-900 text-white",
                glyph: "𝕏",
                value: 46,
                decimals: 0,
                suffix: "K+",
                unit: locale === "zh" ? "全网关注者" : "builders following",
                foot:
                  locale === "zh"
                    ? "X 11.9k · YT 20k+ · 小红书 14k+"
                    : "X 11.9k · YT 20k+ · XHS 14k+",
              },
            ].map((card) => (
              <a
                key={card.label}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group tactile-card rounded-2xl p-4 flex flex-col justify-between min-h-[154px]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex size-7 items-center justify-center rounded-lg text-[11px] font-mono font-semibold ${card.badgeBg}`}
                    >
                      {card.glyph}
                    </span>
                    <div className="leading-tight">
                      <div className="text-xs font-semibold text-[var(--fg)]">
                        {card.label}
                      </div>
                      <div className="text-[11px] text-[var(--fg-subtle)]">
                        {card.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="size-3.5 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
                </div>

                <div className="my-3.5">
                  <div className="font-mono text-[28px] font-semibold tracking-tight leading-none text-[var(--fg)]">
                    <CountUpNumber
                      value={card.value}
                      decimals={card.decimals}
                      suffix={card.suffix}
                    />
                  </div>
                  <div className="mt-1 text-xs text-[var(--fg-subtle)]">
                    {card.unit}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[var(--border)] text-[11px] text-[var(--fg-muted)]">
                  {card.foot}
                </div>
              </a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* THINGS I BUILD — Interactive Spring Accordion with Inline Visual Reveal (Ref 3 Signature) */}
      <section className="mt-12 pt-10 border-t border-dashed border-[var(--border-strong)]">
        <BlurFade inView>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              {locale === "zh"
                ? "我在造什么 · THINGS I BUILD"
                : "THINGS I BUILD"}
            </h2>
            <span className="text-[11px] text-[var(--fg-subtle)]">
              {locale === "zh" ? "点击展开实机预览" : "Click to inspect"}
            </span>
          </div>

          <div className="space-y-1">
            {BUILD_ITEMS.map((entry) => {
              const project =
                PROJECTS.find((p) => p.id === entry.id) ?? PROJECTS[0];
              const isOpen = expandedId === entry.id;
              const Icon = entry.icon;

              return (
                <div
                  key={entry.id}
                  className={`rounded-xl transition-colors ${
                    isOpen
                      ? "bg-[var(--surface)] ring-1 ring-[var(--border)]"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : entry.id)}
                    className="group w-full min-h-[50px] px-2.5 py-2.5 flex items-center justify-between gap-3 text-left rounded-xl hover:bg-[var(--surface-alt)]/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex size-7 shrink-0 items-center justify-center rounded-lg shadow-xs transition-transform duration-200 group-hover:scale-105 ${entry.badgeBg}`}
                      >
                        <Icon className="size-3.5" />
                      </span>
                      <div className="truncate text-sm">
                        <span className="font-medium text-[var(--fg)]">
                          {project.title}
                        </span>
                        <span className="mx-2 text-[var(--fg-subtle)]">·</span>
                        <span className="text-[var(--fg-muted)]">
                          {project.subtitle[locale]}
                        </span>
                      </div>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: EASE_EXPO }}
                      className="text-[var(--fg-subtle)] group-hover:text-[var(--fg)] shrink-0"
                    >
                      <ChevronDown className="size-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="px-3.5 pb-4 pt-1 space-y-3.5">
                          <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                            {project.description[locale]}
                          </p>

                          {"images" in entry && entry.images && (
                            <div className="grid grid-cols-3 gap-2.5">
                              {entry.images.map((src) => (
                                <div
                                  key={src}
                                  className="relative aspect-square rounded-lg overflow-hidden border border-[var(--border)] bg-zinc-950"
                                >
                                  <Image
                                    src={src}
                                    alt={project.title}
                                    fill
                                    sizes="220px"
                                    className="object-cover"
                                  />
                                </div>
                              ))}
                            </div>
                          )}

                          {"image" in entry && entry.image && (
                            <div className="relative aspect-[16/9.5] w-full rounded-xl overflow-hidden border border-[var(--border)] bg-zinc-950">
                              <Image
                                src={entry.image}
                                alt={project.title}
                                fill
                                sizes="(max-width: 760px) 100vw, 700px"
                                className="object-cover"
                              />
                            </div>
                          )}

                          {"codeSnippet" in entry && entry.codeSnippet && (
                            <pre className="rounded-xl bg-zinc-950 text-zinc-200 p-4 text-xs font-mono overflow-x-auto leading-relaxed border border-zinc-800">
                              <code>{entry.codeSnippet}</code>
                            </pre>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <span className="font-mono text-xs text-[var(--fg-subtle)] tabular">
                              {project.year} · {project.metric}
                            </span>
                            <div className="flex items-center gap-4 text-xs font-medium">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[var(--fg)] hover:underline underline-offset-4"
                                >
                                  {tSec("openLive")}{" "}
                                  <ArrowUpRight className="size-3.5" />
                                </a>
                              )}
                              {project.repoUrl && (
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                                >
                                  GitHub <ArrowUpRight className="size-3.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </BlurFade>
      </section>

      {/* VISUAL ARTIFACTS — 3-Up Compact Gallery Strip (Ref 3 Signature) */}
      <section className="mt-12 pt-10 border-t border-dashed border-[var(--border-strong)]">
        <BlurFade inView>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              {locale === "zh"
                ? "精选实机画面 · ARTIFACTS"
                : "SELECTED VISUALS"}
            </h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              {tSec("viewAll", { count: PROJECTS.length })}{" "}
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {gallery.map((item) => (
              <motion.a
                key={item.id}
                href={item.liveUrl || item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22, ease: EASE_EXPO }}
                className="group block space-y-2.5"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-zinc-950 shadow-xs">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 230px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div className="space-y-0.5">
                  <div className="text-[13.5px] font-medium text-[var(--fg)] group-hover:underline underline-offset-4 leading-snug">
                    {item.title}
                  </div>
                  <div className="font-mono text-[11px] text-[var(--fg-subtle)] tabular">
                    {item.year} · {item.metric}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* OPEN SOURCE LINEAGE — Clean 2-Column Icon Grid (Ref 3 Signature) */}
      <section
        id="oss"
        className="mt-12 pt-10 border-t border-dashed border-[var(--border-strong)]"
      >
        <BlurFade inView>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              {locale === "zh"
                ? "开源谱系 · OPEN SOURCE"
                : "OPEN-SOURCE LINEAGE"}
            </h2>
            <span className="font-mono text-[11px] text-[var(--fg-subtle)] tabular">
              {telemetry.totalStars.toLocaleString()}+ ★
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-6">
            {OSS_LEDGER.slice(0, 6).map((repo, idx) => (
              <a
                key={repo.fullName}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-xl p-2 -m-2 hover:bg-[var(--surface-alt)]/80 transition-colors"
              >
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] mt-0.5">
                  {idx % 3 === 0 ? (
                    <Code2 className="size-3.5" />
                  ) : idx % 3 === 1 ? (
                    <Layers className="size-3.5" />
                  ) : (
                    <Globe className="size-3.5" />
                  )}
                </span>
                <div className="min-w-0 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13.5px] font-medium text-[var(--fg)] truncate group-hover:underline underline-offset-4">
                      {repo.fullName.split("/")[1]}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--fg-subtle)] tabular shrink-0">
                      ★ {repo.stars.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--fg-muted)] line-clamp-2">
                    {repo.summary[locale]}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* PRINCIPLES — Concise Editorial Notes */}
      <section className="mt-12 pt-10 border-t border-dashed border-[var(--border-strong)]">
        <BlurFade inView>
          <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-subtle)] mb-5">
            {locale === "zh" ? "构建原则 · PRINCIPLES" : "PRINCIPLES"}
          </h2>

          <div className="space-y-4">
            {beliefs.map((b, i) => (
              <div
                key={b.title}
                className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
              >
                <div className="space-y-0.5">
                  <h3 className="text-sm font-medium text-[var(--fg)]">
                    {b.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[var(--fg-muted)]">
                    {b.body}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[var(--fg-subtle)] shrink-0">
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* Minimal Personal Footer */}
      <footer
        id="contact"
        className="mt-14 pt-10 border-t border-dashed border-[var(--border-strong)] text-center space-y-5"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--fg-muted)]">
          <a
            href="https://x.com/hellokaton"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors"
          >
            X (@hellokaton)
          </a>
          <a
            href="https://github.com/hellokaton"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://youtube.com/@hellokaton"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--fg)] transition-colors"
          >
            YouTube
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[var(--fg)] transition-colors"
          >
            {PROFILE.email}
          </a>
          <button
            type="button"
            onClick={copyLlms}
            className="inline-flex items-center gap-1 font-mono hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="size-3 text-emerald-600" />
            ) : (
              <Copy className="size-3" />
            )}
            {copied ? tSec("copied") : "curl /llms.txt"}
          </button>
        </div>

        <p className="text-xs text-[var(--fg-subtle)]">
          {locale === "zh"
            ? "由 Katon 在中国与自主 Agent 共同打磨 · 按 1 / 2 / 3 切换三种设计风格 · ⌘K 快速跳转"
            : "Crafted by Katon in China with autonomous agents · Press 1 / 2 / 3 to switch styles · ⌘K"}
        </p>
      </footer>
    </div>
  );
}
