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
  Palette,
  Sparkles,
  Terminal,
  Trophy,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { BlurFade, EASE_OUT } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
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
    badgeClass: "bg-[var(--cta-bg)] text-[var(--cta-fg)]",
    images: [
      "/images/justicon_camera.png",
      "/images/justicon_lens.png",
      "/images/justicon_wave.png",
    ],
  },
  {
    id: "y2k-agent-themes",
    icon: Palette,
    badgeClass: "bg-[#e04600] text-white",
    image: "/images/y2k_themes_hero.webp",
  },
  {
    id: "game-copycat",
    icon: Gamepad2,
    badgeClass: "bg-emerald-600 text-white",
    image: "/images/game_copycat_pourlab.png",
  },
  {
    id: "china-ranking",
    icon: Trophy,
    badgeClass: "bg-blue-600 text-white",
    image: "/images/ranking_hero.png",
  },
  {
    id: "unsplash-mcp-server",
    icon: Terminal,
    badgeClass: "bg-amber-600 text-white",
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
    badgeClass: "bg-[var(--cta-bg)] text-[var(--cta-fg)]",
    image: "/images/justicon_camera.png",
  },
] as const;

const GALLERY_IDS = ["y2k-agent-themes", "game-copycat", "namesage"] as const;

export function WorldMinimalist({ locale, telemetry }: WorldProps) {
  const { theme, setAgentMode } = useVisualWorld();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const zh = locale === "zh";

  const gallery = GALLERY_IDS.map(
    (id) => PROJECTS.find((p) => p.id === id) ?? PROJECTS[0],
  );

  const switchLangHref = `/${zh ? "en" : "zh"}/?world=minimalist&theme=${theme}`;

  return (
    <div className="mx-auto max-w-[680px] px-5 sm:px-6 pt-12 sm:pt-16 pb-28 min-h-dvh">
      {/* Ultra-Pure Editorial Opening — Zero Clutter, Zero Duplicate Chrome */}
      <section className="space-y-6">
        <BlurFade delay={0.02} yOffset={6}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={40}
                height={40}
                className="size-10 rounded-[4px] object-cover border border-[var(--border-strong)]"
              />
              <div>
                <h1 className="text-lg font-semibold tracking-[-0.02em] leading-none text-[var(--fg)]">
                  {PROFILE.name}{" "}
                  <span className="font-normal text-[var(--fg-subtle)] text-sm">
                    aka{" "}
                  </span>
                  <span className="font-serif italic font-normal text-[23px] text-[var(--fg)]">
                    hellokaton
                  </span>
                </h1>
                <p className="mt-1 font-mono text-xs text-[var(--fg-subtle)]">
                  {zh ? "中国 · UTC+8" : "China · UTC+8"}
                </p>
              </div>
            </div>

            <a
              href={switchLangHref}
              className="h-8 px-2.5 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
            >
              {zh ? "EN" : "中文"}
            </a>
          </div>
        </BlurFade>

        <BlurFade delay={0.06} yOffset={6}>
          <nav
            aria-label="Primary"
            className="flex items-center gap-5 text-sm text-[var(--fg-muted)]"
          >
            <span className="text-[var(--fg)] font-medium underline decoration-[var(--fg)]/45 underline-offset-[6px]">
              {zh ? "首页" : "Home"}
            </span>
            <a
              href={`/${locale}/projects/?world=minimalist&theme=${theme}`}
              className="py-1 hover:text-[var(--fg)] transition-colors"
            >
              {zh ? "作品" : "Work"}
            </a>
            <a
              href="#oss"
              className="py-1 hover:text-[var(--fg)] transition-colors"
            >
              {zh ? "开源" : "OSS"}
            </a>
            <button
              type="button"
              onClick={() => setAgentMode(true)}
              className="py-1 font-mono text-xs hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              /llms.txt
            </button>
          </nav>
        </BlurFade>

        <BlurFade delay={0.1} yOffset={8}>
          <div className="space-y-3.5 text-[15.5px] leading-[1.76] text-[var(--fg-muted)]">
            {zh ? (
              <>
                <p>
                  写过{" "}
                  <strong className="font-medium text-[var(--fg)]">
                    24,300+ Stars 开源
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
                    24,300+ stars in open source.
                  </strong>{" "}
                  Now shipping with a fleet of autonomous agents. Code is free
                  now—taste, craft, and shipping speed aren&apos;t.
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

          {/* Crisp Editorial Telemetry Margin Note (Replaces Heavy KPI Boxes!) */}
          <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[var(--fg-subtle)] tabular">
            <a
              href="https://github.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--fg)] transition-colors"
            >
              <strong className="font-semibold text-[var(--fg)]">24.3k+</strong>{" "}
              GitHub Stars
            </a>
            <span>
              <strong className="font-semibold text-[var(--fg)]">
                {telemetry.contributions12m.toLocaleString()}
              </strong>{" "}
              {zh ? "近一年提交" : "commits / yr"}
            </span>
            <a
              href="https://x.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--fg)] transition-colors"
            >
              <strong className="font-semibold text-[var(--fg)]">46k+</strong> X
              · YT · XHS
            </a>
          </div>
        </BlurFade>
      </section>

      {/* 01 · THINGS I BUILD — Interactive Spring Accordion */}
      <section className="mt-10 pt-9 border-t border-dotted border-[var(--border-strong)]">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-mono text-xs tracking-[0.12em] text-[var(--fg-subtle)]">
            THINGS I BUILD
          </h2>
          <span className="font-mono text-xs text-[var(--fg-subtle)]">
            {zh ? "点击展开预览" : "Click to inspect"}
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
                  className="group w-full min-h-[48px] px-2 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--surface-alt)]/75 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex size-6 shrink-0 items-center justify-center rounded-[3px] transition-transform duration-200 group-hover:scale-105 ${entry.badgeClass}`}
                    >
                      <Icon className="size-3.5" strokeWidth={1.7} />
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
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="text-[var(--fg-subtle)] group-hover:text-[var(--fg)] shrink-0"
                  >
                    <ChevronDown className="size-4" strokeWidth={1.7} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-4 pt-1 space-y-3">
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--fg-muted)]">
                          {project.description[locale]}
                        </p>

                        {"images" in entry && entry.images && (
                          <div className="grid grid-cols-3 gap-2.5">
                            {entry.images.map((src) => (
                              <div
                                key={src}
                                className="aspect-square rounded-[4px] overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]"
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
                          <div className="aspect-[16/9.5] w-full rounded-[4px] overflow-hidden border border-[var(--border)] bg-zinc-950">
                            <img
                              src={entry.image}
                              alt={project.title}
                              loading="lazy"
                              className="size-full object-cover"
                            />
                          </div>
                        )}

                        {"codeSnippet" in entry && entry.codeSnippet && (
                          <pre className="rounded-[4px] bg-zinc-950 text-zinc-200 p-3.5 text-xs font-mono overflow-x-auto leading-relaxed border border-zinc-800">
                            <code>{entry.codeSnippet}</code>
                          </pre>
                        )}

                        <div className="flex items-center justify-between pt-1">
                          <span className="font-mono text-xs text-[var(--fg-subtle)] tabular">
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
                                className="size-8 inline-flex items-center justify-center rounded-[3px] border border-[var(--border-strong)] text-[var(--fg)] hover:bg-[var(--surface-alt)]"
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
                                className="size-8 inline-flex items-center justify-center rounded-[3px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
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
      </section>

      {/* 02 · SELECTED VISUALS — 3-Up Sharp Gallery */}
      <section className="mt-10 pt-9 border-t border-dotted border-[var(--border-strong)]">
        <BlurFade inView>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-mono text-xs tracking-[0.12em] text-[var(--fg-subtle)]">
              ARTIFACTS
            </h2>
            <a
              href={`/${locale}/projects/?world=minimalist&theme=${theme}`}
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              {zh ? `全部 ${PROJECTS.length} 件` : `All ${PROJECTS.length}`}{" "}
              <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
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
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="group block space-y-2"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-zinc-950">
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
                  <div className="text-sm font-medium text-[var(--fg)] group-hover:underline underline-offset-4">
                    {item.title}
                  </div>
                  <div className="font-mono text-xs text-[var(--fg-subtle)] tabular">
                    {item.year} · {item.metric}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* 03 · OPEN SOURCE LINEAGE */}
      <section
        id="oss"
        className="mt-10 pt-9 border-t border-dotted border-[var(--border-strong)]"
      >
        <BlurFade inView>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-mono text-xs tracking-[0.12em] text-[var(--fg-subtle)]">
              OPEN SOURCE
            </h2>
            <span className="font-mono text-xs text-[var(--fg-subtle)] tabular">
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
                    <Code2 className="size-3.5" strokeWidth={1.7} />
                  ) : idx % 3 === 1 ? (
                    <Layers className="size-3.5" strokeWidth={1.7} />
                  ) : (
                    <Globe className="size-3.5" strokeWidth={1.7} />
                  )}
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--fg)] truncate group-hover:underline underline-offset-4">
                      {repo.fullName.split("/")[1]}
                    </span>
                    <span className="font-mono text-xs text-[var(--fg-subtle)] tabular shrink-0">
                      ★ {repo.stars.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--fg-muted)] line-clamp-1">
                    {repo.summary[locale]}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* 04 · Icon-First Minimal Footer */}
      <footer
        id="contact"
        className="mt-12 pt-8 border-t border-dotted border-[var(--border-strong)] flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-1.5">
          {[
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
            {
              href: `mailto:${PROFILE.email}`,
              label: "Email",
              icon: <Mail className="size-4" strokeWidth={1.65} />,
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="size-9 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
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
}
