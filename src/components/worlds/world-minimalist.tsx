"use client";

import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Gamepad2,
  Globe,
  Image as ImageIcon,
  Layers,
  Mail,
  Moon,
  Palette,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import {
  BlurFade,
  CountUpNumber,
  EASE_EXPO,
} from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const BUILD_ITEMS = [
  {
    id: "artifox",
    icon: Sparkles,
    badgeBg: "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950",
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
  const { theme, toggleTheme, setAgentCardOpen } = useVisualWorld();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const zh = locale === "zh";

  const gallery = GALLERY_IDS.map(
    (id) => PROJECTS.find((p) => p.id === id) ?? PROJECTS[0],
  );

  const starsK = Number((telemetry.totalStars / 1000).toFixed(1));
  const commitsK = Number((telemetry.contributions12m / 1000).toFixed(1));

  const switchLangHref = `/${zh ? "en" : "zh"}?world=minimalist&theme=${theme}`;

  return (
    <div className="mx-auto max-w-[680px] px-5 sm:px-6 pt-12 sm:pt-16 pb-28">
      {/* Native Weightless Header — No Heavy Sticky Bar Above! */}
      <section className="space-y-6">
        <BlurFade delay={0.02} yOffset={6}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={38}
                height={38}
                className="size-9 rounded-[4px] object-cover border border-[var(--border-strong)]"
              />
              <div>
                <h1 className="text-lg font-semibold tracking-[-0.02em] leading-none text-[var(--fg)]">
                  {PROFILE.name}{" "}
                  <span className="font-normal text-[var(--fg-subtle)] text-sm">
                    aka{" "}
                  </span>
                  <span className="font-serif italic font-normal text-[22px] text-[var(--fg)]">
                    hellokaton
                  </span>
                </h1>
                <p className="mt-1 font-mono text-[11px] text-[var(--fg-subtle)]">
                  {zh ? "中国 · UTC+8" : "China · UTC+8"}
                </p>
              </div>
            </div>

            {/* Compact Icon-First Controls */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setAgentCardOpen(true)}
                aria-label="Agent Protocol /llms.txt"
                title="/llms.txt"
                className="size-8 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <Terminal className="size-3.5" strokeWidth={1.65} />
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                title="Theme (D)"
                className="size-8 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="size-3.5" strokeWidth={1.65} />
                ) : (
                  <Moon className="size-3.5" strokeWidth={1.65} />
                )}
              </button>
              <a
                href={switchLangHref}
                aria-label={zh ? "Switch to English" : "切换到中文"}
                className="h-8 px-2 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                {zh ? "EN" : "中"}
              </a>
            </div>
          </div>
        </BlurFade>

        {/* Inline Nav + Real 3D Hardware Totem Side-by-Side */}
        <BlurFade delay={0.08} yOffset={8}>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_116px] gap-6 items-center">
            <div className="space-y-4">
              <nav
                aria-label="Primary"
                className="flex items-center gap-5 text-[13px] text-[var(--fg-muted)]"
              >
                <span className="text-[var(--fg)] font-medium underline decoration-[var(--fg)]/40 underline-offset-[5px]">
                  {zh ? "首页" : "Home"}
                </span>
                <a
                  href={`/${locale}/projects`}
                  className="hover:text-[var(--fg)] transition-colors"
                >
                  {zh ? "作品" : "Work"}
                </a>
                <a
                  href="#oss"
                  className="hover:text-[var(--fg)] transition-colors"
                >
                  {zh ? "开源" : "OSS"}
                </a>
                <button
                  type="button"
                  onClick={() => setAgentCardOpen(true)}
                  className="font-mono text-[12px] hover:text-[var(--fg)] transition-colors cursor-pointer"
                >
                  /llms.txt
                </button>
              </nav>

              <div className="space-y-3 text-[15px] leading-[1.72] text-[var(--fg-muted)]">
                {zh ? (
                  <>
                    <p>
                      写过{" "}
                      <strong className="font-medium text-[var(--fg)]">
                        24k★ 开源
                      </strong>
                      ，现在带一支 Agent
                      舰队造东西。手写代码已经免费了，贵的是品味、审美和把野想法变成真产品的手速。
                    </p>
                    <p>
                      最近在打磨{" "}
                      <a
                        href="https://artifox.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors"
                      >
                        Artifox
                      </a>
                      ，顺手把 2026 编程 Agent 开回了 2008 网吧（
                      <a
                        href="https://y2k-agent-themes.hellokaton.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors"
                      >
                        Y2K Themes
                      </a>
                      ），也写了能一句 Prompt 吐出完整可玩游戏的{" "}
                      <a
                        href="https://github.com/hellokaton/game-copycat"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors"
                      >
                        game-copycat
                      </a>
                      。
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <strong className="font-medium text-[var(--fg)]">
                        24k★ in open source.
                      </strong>{" "}
                      Now shipping with a fleet of autonomous agents. Code is
                      free now—taste, craft, and shipping speed aren&apos;t.
                    </p>
                    <p>
                      Building{" "}
                      <a
                        href="https://artifox.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors"
                      >
                        Artifox
                      </a>
                      , driving 2026 coding agents back into a 2008 netcafé (
                      <a
                        href="https://y2k-agent-themes.hellokaton.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors"
                      >
                        Y2K Themes
                      </a>
                      ), and authoring{" "}
                      <a
                        href="https://github.com/hellokaton/game-copycat"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors"
                      >
                        game-copycat
                      </a>
                      .
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Studio-Lit PBR 3D Crystal-Terracotta Totem */}
            <div className="hidden sm:block border border-[var(--border)] bg-[var(--surface)] rounded-[4px] overflow-hidden">
              <ThreeStudio
                variant="totem"
                theme={theme}
                className="w-[114px] h-[114px]"
              />
            </div>
          </div>
        </BlurFade>
      </section>

      {/* 01 · REACH — Sharp 4px Tactile Metric Tiles */}
      <section className="mt-10 pt-9 border-t border-dotted border-[var(--border-strong)]">
        <BlurFade delay={0.14} yOffset={8}>
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              REACH
            </h2>
            <span className="font-mono text-[10.5px] text-[var(--fg-subtle)]">
              LIVE · 2026
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                label: "GitHub",
                handle: "@hellokaton",
                href: "https://github.com/hellokaton",
                icon: <GitHubIcon className="size-3.5" />,
                value: starsK,
                decimals: 1,
                suffix: "K+",
                unit: zh ? "开源 Stars" : "stars",
                foot: zh ? "81 原创仓 · 5.1k 关注" : "81 repos · 5.1k",
              },
              {
                label: zh ? "年度脉冲" : "Velocity",
                handle: "12m commits",
                href: "https://github.com/hellokaton",
                icon: <Terminal className="size-3.5" strokeWidth={1.7} />,
                value: commitsK,
                decimals: 1,
                suffix: "K",
                unit: zh ? "工程提交" : "contributions",
                foot: zh ? "Agent 编排交付" : "Agentic velocity",
              },
              {
                label: "Social",
                handle: "X · YT · XHS",
                href: "https://x.com/hellokaton",
                icon: <XIcon className="size-3" />,
                value: 46,
                decimals: 0,
                suffix: "K+",
                unit: zh ? "全网订阅" : "audience",
                foot: "11.9k · 20k+ · 14k+",
              },
            ].map((card) => (
              <a
                key={card.label}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group tactile-tile rounded-[4px] p-3.5 flex flex-col justify-between min-h-[140px]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-6 items-center justify-center rounded-[3px] bg-[var(--cta-bg)] text-[var(--cta-fg)]">
                      {card.icon}
                    </span>
                    <div className="leading-tight">
                      <div className="text-xs font-medium text-[var(--fg)]">
                        {card.label}
                      </div>
                      <div className="font-mono text-[10px] text-[var(--fg-subtle)]">
                        {card.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="size-3.5 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
                    strokeWidth={1.65}
                  />
                </div>

                <div className="my-3">
                  <div className="font-mono text-[26px] font-semibold tracking-tight leading-none text-[var(--fg)]">
                    <CountUpNumber
                      value={card.value}
                      decimals={card.decimals}
                      suffix={card.suffix}
                    />
                  </div>
                  <div className="mt-1 text-[11px] text-[var(--fg-subtle)]">
                    {card.unit}
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--border)] font-mono text-[10.5px] text-[var(--fg-muted)]">
                  {card.foot}
                </div>
              </a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* 02 · THINGS I BUILD — Interactive Spring Accordion */}
      <section className="mt-10 pt-9 border-t border-dotted border-[var(--border-strong)]">
        <BlurFade inView>
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              THINGS I BUILD
            </h2>
            <span className="font-mono text-[10.5px] text-[var(--fg-subtle)]">
              {zh ? "点击展开" : "CLICK TO EXPAND"}
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {BUILD_ITEMS.map((entry) => {
              const project =
                PROJECTS.find((p) => p.id === entry.id) ?? PROJECTS[0];
              const isOpen = expandedId === entry.id;
              const Icon = entry.icon;

              return (
                <div key={entry.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? null : entry.id)}
                    className="group w-full min-h-[46px] px-2 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface-alt)]/70 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex size-6 shrink-0 items-center justify-center rounded-[3px] transition-transform duration-200 group-hover:scale-105 ${entry.badgeBg}`}
                      >
                        <Icon className="size-3.5" strokeWidth={1.7} />
                      </span>
                      <div className="truncate text-[13.5px]">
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
                      <ChevronDown className="size-3.5" strokeWidth={1.7} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="px-2 pb-4 pt-1 space-y-3">
                          <p className="text-[13px] leading-relaxed text-[var(--fg-muted)]">
                            {project.description[locale]}
                          </p>

                          {"images" in entry && entry.images && (
                            <div className="grid grid-cols-3 gap-2">
                              {entry.images.map((src) => (
                                <div
                                  key={src}
                                  className="aspect-square rounded-[3px] overflow-hidden border border-[var(--border)] bg-zinc-950"
                                >
                                  <img
                                    src={src}
                                    alt={project.title}
                                    loading="lazy"
                                    className="size-full object-cover"
                                  />
                                </div>
                              ))}
                            </div>
                          )}

                          {"image" in entry && entry.image && (
                            <div className="aspect-[16/9.5] w-full rounded-[3px] overflow-hidden border border-[var(--border)] bg-zinc-950">
                              <img
                                src={entry.image}
                                alt={project.title}
                                loading="lazy"
                                className="size-full object-cover"
                              />
                            </div>
                          )}

                          {"codeSnippet" in entry && entry.codeSnippet && (
                            <pre className="rounded-[3px] bg-zinc-950 text-zinc-200 p-3.5 text-xs font-mono overflow-x-auto leading-relaxed border border-zinc-800">
                              <code>{entry.codeSnippet}</code>
                            </pre>
                          )}

                          <div className="flex items-center justify-between pt-1">
                            <span className="font-mono text-[11px] text-[var(--fg-subtle)] tabular">
                              {project.year} · {project.metric}
                            </span>
                            <div className="flex items-center gap-2">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Open Live"
                                  title="Live"
                                  className="size-7 inline-flex items-center justify-center rounded-[3px] border border-[var(--border-strong)] text-[var(--fg)] hover:bg-[var(--surface-alt)]"
                                >
                                  <ArrowUpRight
                                    className="size-3.5"
                                    strokeWidth={1.7}
                                  />
                                </a>
                              )}
                              {project.repoUrl && (
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="GitHub Repo"
                                  title="GitHub"
                                  className="size-7 inline-flex items-center justify-center rounded-[3px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                                >
                                  <GitHubIcon className="size-3.5" />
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

      {/* 03 · SELECTED VISUALS — 3-Up Sharp Gallery */}
      <section className="mt-10 pt-9 border-t border-dotted border-[var(--border-strong)]">
        <BlurFade inView>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              ARTIFACTS
            </h2>
            <a
              href={`/${locale}/projects`}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              {PROJECTS.length}{" "}
              <ArrowUpRight className="size-3" strokeWidth={1.7} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {gallery.map((item) => (
              <motion.a
                key={item.id}
                href={item.liveUrl || item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: EASE_EXPO }}
                className="group block space-y-2"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--border)] bg-zinc-950">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <div>
                  <div className="text-[13px] font-medium text-[var(--fg)] group-hover:underline underline-offset-4">
                    {item.title}
                  </div>
                  <div className="font-mono text-[10.5px] text-[var(--fg-subtle)] tabular">
                    {item.year} · {item.metric}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* 04 · OPEN SOURCE LINEAGE — Crisp 2-Column Grid */}
      <section
        id="oss"
        className="mt-10 pt-9 border-t border-dotted border-[var(--border-strong)]"
      >
        <BlurFade inView>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--fg-subtle)]">
              OPEN SOURCE
            </h2>
            <span className="font-mono text-[10.5px] text-[var(--fg-subtle)] tabular">
              {telemetry.totalStars.toLocaleString()}+ ★
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            {OSS_LEDGER.slice(0, 6).map((repo, idx) => (
              <a
                key={repo.fullName}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2.5 p-2 -m-2 rounded-[4px] hover:bg-[var(--surface-alt)] transition-colors"
              >
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-[3px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] mt-0.5">
                  {idx % 3 === 0 ? (
                    <Code2 className="size-3" strokeWidth={1.7} />
                  ) : idx % 3 === 1 ? (
                    <Layers className="size-3" strokeWidth={1.7} />
                  ) : (
                    <Globe className="size-3" strokeWidth={1.7} />
                  )}
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13px] font-medium text-[var(--fg)] truncate group-hover:underline underline-offset-4">
                      {repo.fullName.split("/")[1]}
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--fg-subtle)] tabular shrink-0">
                      ★ {repo.stars.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[12px] leading-relaxed text-[var(--fg-muted)] line-clamp-1">
                    {repo.summary[locale]}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* 05 · Icon-First Minimal Footer */}
      <footer
        id="contact"
        className="mt-12 pt-8 border-t border-dotted border-[var(--border-strong)] flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-1.5">
          {[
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
            {
              href: `mailto:${PROFILE.email}`,
              label: "Email",
              icon: <Mail className="size-3.5" strokeWidth={1.65} />,
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="size-8 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
            >
              {s.icon}
            </a>
          ))}
        </div>

        <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
          © 2026 Katon · Astro
        </span>
      </footer>
    </div>
  );
}
