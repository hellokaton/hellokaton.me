"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { BlurFade, EASE_EXPO } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const FRAMED_IDS = [
  "y2k-agent-themes",
  "game-copycat",
  "china-ranking",
  "namesage",
  "yingshu",
  "bioify",
] as const;

export function WorldFramed({ locale, telemetry }: WorldProps) {
  const { theme, toggleTheme, setAgentCardOpen } = useVisualWorld();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const zh = locale === "zh";

  const cards = FRAMED_IDS.map(
    (id) => PROJECTS.find((p) => p.id === id) ?? PROJECTS[0],
  );

  const principles = zh
    ? [
        {
          n: "01",
          t: "一人成军，不妥协手感",
          d: "Agent 让代码归零成本，也放大了平庸。值钱的是删掉多余九成的品味。",
        },
        {
          n: "02",
          t: "硬核系统，鲜活灵魂",
          d: "写得出 5.8k★ 底层框架，也会把 2026 编程工具开回 2008 网吧。",
        },
        {
          n: "03",
          t: "人眼优雅，Agent 原生",
          d: "每件作品同时交付直觉交互与干净协议（/llms.txt · MCP · Skills）。",
        },
      ]
    : [
        {
          n: "01",
          t: "One-person fleet, zero compromise",
          d: "Code is free now. The moat is taste—cutting 90% of the noise.",
        },
        {
          n: "02",
          t: "Serious systems, alive spirit",
          d: "From 5.8k★ frameworks to 2008 netcafé skins for 2026 coding agents.",
        },
        {
          n: "03",
          t: "Native to humans and agents",
          d: "Every artifact ships both tactile UX and clean protocol (/llms.txt · MCP).",
        },
      ];

  const switchLangHref = `/${zh ? "en" : "zh"}?world=framed&theme=${theme}`;

  return (
    <div className="mx-auto max-w-[940px] px-2 sm:px-6 min-h-screen">
      {/* Uninterrupted 45° Diagonal Hatched Architectural Sheet from y=0 to Bottom! */}
      <div className="grid grid-cols-1 sm:grid-cols-[30px_1fr_30px] bg-[var(--surface)] border-x border-[var(--border)] min-h-screen">
        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-r border-[var(--border)]"
        />

        <div className="min-w-0 divide-y divide-[var(--border)] pb-24">
          {/* Native Header INSIDE the Hatched Rails (Ref 2 Signature!) */}
          <header className="px-6 sm:px-9 h-14 flex items-center justify-between gap-4">
            <a
              href={`/${locale}`}
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--fg)]"
            >
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={28}
                height={28}
                className="size-7 rounded-[3px] object-cover border border-[var(--border-strong)]"
              />
              <span>hellokaton</span>
            </a>

            <nav
              aria-label="Primary"
              className="flex items-center gap-4 text-xs text-[var(--fg-muted)]"
            >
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
              <a
                href="#contact"
                className="hidden sm:inline hover:text-[var(--fg)] transition-colors"
              >
                {zh ? "联系" : "Contact"}
              </a>

              <span className="w-px h-3.5 bg-[var(--border-strong)]" />

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="size-7 inline-flex items-center justify-center rounded-[2px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)] cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="size-3.5" strokeWidth={1.65} />
                ) : (
                  <Moon className="size-3.5" strokeWidth={1.65} />
                )}
              </button>
              <a
                href={switchLangHref}
                className="font-mono text-[11px] px-1.5 py-1 rounded-[2px] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--fg)]"
              >
                {zh ? "EN" : "中"}
              </a>
            </nav>
          </header>

          {/* Band 1 — Identity + Studio-Lit PBR 3D Architectural Monolith */}
          <section className="px-6 sm:px-9 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-5">
              <BlurFade delay={0.02} yOffset={6}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-3xl sm:text-[38px] font-bold tracking-[-0.035em] leading-none text-[var(--fg)]">
                    {PROFILE.name}
                  </h1>
                  <span className="inline-flex items-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]">
                    AI Native Builder
                  </span>
                </div>
              </BlurFade>

              <BlurFade delay={0.08} yOffset={8}>
                <p className="text-[14.5px] leading-[1.7] text-[var(--fg-muted)] max-w-[46ch]">
                  {zh
                    ? "写过 24,300+ Stars 的开源系统，现在带 Agent 舰队高频造东西。中国（UTC+8），正在打磨 Artifox、Agent Skills 与下一代有手感的软件。"
                    : "24,300+ GitHub stars in open source—now shipping with a fleet of agents. China (UTC+8). Crafting Artifox, Agent Skills, and tactile software."}
                </p>
              </BlurFade>

              <BlurFade delay={0.14} yOffset={8}>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`/${locale}/projects`}
                    className="group inline-flex items-center gap-1.5 h-9 rounded-[3px] bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    {zh ? "作品集" : "Artifacts"}
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.7}
                    />
                  </a>
                  <a
                    href="https://artifox.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 h-9 rounded-[3px] border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors"
                  >
                    Artifox{" "}
                    <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setAgentCardOpen(true)}
                    aria-label="Agent Protocol"
                    title="/llms.txt"
                    className="size-9 inline-flex items-center justify-center rounded-[3px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    <Terminal className="size-3.5" strokeWidth={1.65} />
                  </button>
                  <a
                    href="https://github.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="size-9 inline-flex items-center justify-center rounded-[3px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                  >
                    <GitHubIcon className="size-3.5" />
                  </a>
                  <a
                    href="https://x.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="size-9 inline-flex items-center justify-center rounded-[3px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                  >
                    <XIcon className="size-3" />
                  </a>
                </div>
              </BlurFade>
            </div>

            {/* Studio-Lit PBR 3D Architectural Monolith */}
            <div className="md:col-span-5 border border-[var(--border)] bg-[var(--bg)] rounded-[3px] overflow-hidden">
              <ThreeStudio
                variant="monolith"
                theme={theme}
                className="w-full h-[210px] sm:h-[225px]"
              />
            </div>
          </section>

          {/* Band 2 — 3x2 Sharp Visual Grid with Aceternity Shared-Layout Hover Cushion */}
          <section className="px-6 sm:px-9 py-10 sm:py-12">
            <BlurFade inView>
              <div className="flex items-baseline justify-between mb-5">
                <h2 className="text-[13px] font-medium text-[var(--fg)]">
                  {zh ? "真实交付的作品" : "I love building things"}
                </h2>
                <a
                  href={`/${locale}/projects`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  {PROJECTS.length}{" "}
                  <ArrowUpRight className="size-3" strokeWidth={1.7} />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5 -mx-2">
                {cards.map((item) => {
                  const isHovered = hoveredCard === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.liveUrl || item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => setHoveredCard(item.id)}
                      onMouseLeave={() => setHoveredCard(null)}
                      className="relative group block p-2 rounded-[4px]"
                    >
                      {isHovered && (
                        <motion.span
                          layoutId="framed-hover-cushion"
                          transition={{
                            type: "spring",
                            stiffness: 440,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-[4px] bg-[var(--surface-alt)] -z-0"
                        />
                      )}

                      <div className="relative z-10 space-y-2.5">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-[var(--border-strong)] bg-zinc-950">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.title}
                              loading="lazy"
                              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          )}
                        </div>

                        <div className="space-y-1 px-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[13.5px] font-semibold tracking-tight text-[var(--fg)]">
                              {item.title}
                            </h3>
                            <ArrowUpRight
                              className="size-3.5 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
                              strokeWidth={1.7}
                            />
                          </div>
                          <p className="text-[12px] leading-relaxed text-[var(--fg-muted)] line-clamp-2">
                            {item.description[locale]}
                          </p>
                          <div className="pt-1 flex flex-wrap gap-1">
                            {item.stack.slice(0, 2).map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center rounded-[2px] border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </BlurFade>
          </section>

          {/* Band 3 — Generative Visual Craft (Artifox + just-icon) */}
          <section className="px-6 sm:px-9 py-10">
            <BlurFade inView>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 space-y-2">
                  <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--fg-subtle)]">
                    ARTIFOX.APP · JUST-ICON (144★)
                  </div>
                  <h2 className="text-base font-semibold tracking-tight text-[var(--fg)]">
                    {zh ? "生成式视觉与设计工程" : "Generative Visual Craft"}
                  </h2>
                  <p className="text-[12.5px] leading-relaxed text-[var(--fg-muted)]">
                    {PROJECTS[2].description[locale]}
                  </p>
                  <div className="flex items-center gap-3 pt-1 font-mono text-xs">
                    <a
                      href="https://artifox.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg)] hover:underline underline-offset-4"
                    >
                      artifox.app <ArrowUpRight className="size-3" />
                    </a>
                    <a
                      href="https://github.com/hellokaton/just-icon"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    >
                      just-icon <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
                <div className="md:col-span-7 grid grid-cols-3 gap-2.5">
                  {[
                    "/images/justicon_camera.png",
                    "/images/justicon_lens.png",
                    "/images/justicon_wave.png",
                  ].map((src) => (
                    <motion.div
                      key={src}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.22, ease: EASE_EXPO }}
                      className="aspect-square rounded-[3px] overflow-hidden border border-[var(--border-strong)] bg-zinc-950"
                    >
                      <img
                        src={src}
                        alt="Generative icon"
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </BlurFade>
          </section>

          {/* Band 4 — Open-Source Systems Ledger */}
          <section id="oss" className="px-6 sm:px-9 py-10 sm:py-12">
            <BlurFade inView>
              <div className="flex items-baseline justify-between mb-6">
                <h2 className="text-[13px] font-medium text-[var(--fg)]">
                  {zh ? "开源履历" : "Open-source systems"}
                </h2>
                <span className="font-mono text-[11px] text-[var(--fg-subtle)] tabular">
                  {telemetry.totalStars.toLocaleString()}+ ★ ·{" "}
                  {telemetry.contributions12m.toLocaleString()} / yr
                </span>
              </div>

              <div className="space-y-5">
                {OSS_LEDGER.slice(0, 6).map((repo) => (
                  <a
                    key={repo.fullName}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-start justify-between gap-2 p-2 -m-2 rounded-[3px] hover:bg-[var(--surface-alt)] transition-colors"
                  >
                    <div className="space-y-1 max-w-[54ch]">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-semibold text-[var(--fg)] group-hover:underline underline-offset-4">
                          {repo.fullName}
                        </span>
                        <span className="font-mono text-[10.5px] text-[var(--fg-subtle)]">
                          {repo.era}
                        </span>
                      </div>
                      <p className="text-[12px] leading-relaxed text-[var(--fg-muted)]">
                        {repo.summary[locale]}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 font-mono text-xs font-semibold tabular text-[var(--fg)]">
                      <span>★ {repo.stars.toLocaleString()}</span>
                      <ArrowUpRight
                        className="size-3.5 text-[var(--fg-subtle)] group-hover:text-[var(--fg)]"
                        strokeWidth={1.7}
                      />
                    </div>
                  </a>
                ))}
              </div>
            </BlurFade>
          </section>

          {/* Band 5 — Principles Strip with Soft Edge Fade */}
          <section className="px-6 sm:px-9 py-10">
            <BlurFade inView>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {principles.map((p) => (
                  <div
                    key={p.n}
                    className="border border-[var(--border)] bg-[var(--bg)] rounded-[3px] p-4 space-y-1.5"
                  >
                    <div className="font-mono text-[10px] text-[var(--fg-subtle)]">
                      {p.n}
                    </div>
                    <h3 className="text-[13px] font-semibold text-[var(--fg)]">
                      {p.t}
                    </h3>
                    <p className="text-[12px] leading-relaxed text-[var(--fg-muted)]">
                      {p.d}
                    </p>
                  </div>
                ))}
              </div>
            </BlurFade>
          </section>

          {/* Band 6 — Icon-First Contact Footer */}
          <footer
            id="contact"
            className="px-6 sm:px-9 py-8 flex items-center justify-between gap-4"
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
                  className="size-8 inline-flex items-center justify-center rounded-[3px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
              China · UTC+8 · Astro
            </span>
          </footer>
        </div>

        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-l border-[var(--border)]"
        />
      </div>
    </div>
  );
}
