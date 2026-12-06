"use client";

import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { BlurFade, EASE_OUT } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { ThreeStudio } from "@/components/three-studio";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const ARCHIVE_IDS = ["namesage", "yingshu", "bioify", "text-polish"] as const;

export function WorldFramed({ locale, telemetry }: WorldProps) {
  const { theme } = useVisualWorld();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const zh = locale === "zh";

  const flagship =
    PROJECTS.find((p) => p.id === "y2k-agent-themes") ?? PROJECTS[0];
  const secondary = [
    PROJECTS.find((p) => p.id === "game-copycat") ?? PROJECTS[1],
    PROJECTS.find((p) => p.id === "china-ranking") ?? PROJECTS[3],
  ];
  const artifox = PROJECTS.find((p) => p.id === "artifox") ?? PROJECTS[2];
  const archive = ARCHIVE_IDS.map(
    (id) => PROJECTS.find((p) => p.id === id) ?? PROJECTS[0],
  );

  const switchLangHref = `/${zh ? "en" : "zh"}/?world=framed&theme=${theme}`;

  return (
    <div className="mx-auto max-w-[940px] px-0 sm:px-6 min-h-dvh">
      {/* Continuous 45° Diagonal Hatched Architectural Sheet from y=0 to Bottom */}
      <div className="grid grid-cols-1 sm:grid-cols-[30px_1fr_30px] bg-[var(--surface)] sm:border-x border-[var(--border)] min-h-dvh">
        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-r border-[var(--border)]"
        />

        <div className="min-w-0 divide-y divide-[var(--border)] pb-28">
          {/* Minimal Native Header INSIDE the Hatched Rails */}
          <header className="px-5 sm:px-9 h-14 flex items-center justify-between gap-4">
            <a
              href={`/${locale}/?world=framed&theme=${theme}`}
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--fg)]"
            >
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={28}
                height={28}
                className="size-7 rounded-[2px] object-cover border border-[var(--border-strong)]"
              />
              <span>hellokaton</span>
            </a>

            <nav
              aria-label="Primary"
              className="flex items-center gap-4 text-xs text-[var(--fg-muted)]"
            >
              <a
                href={`/${locale}/projects/?world=framed&theme=${theme}`}
                className="py-2 hover:text-[var(--fg)] transition-colors"
              >
                {zh ? "作品" : "Work"}
              </a>
              <a
                href="#oss"
                className="py-2 hover:text-[var(--fg)] transition-colors"
              >
                {zh ? "开源" : "OSS"}
              </a>
              <a
                href={switchLangHref}
                className="h-8 px-2.5 inline-flex items-center rounded-[2px] border border-[var(--border)] font-mono text-xs hover:border-[var(--border-strong)] text-[var(--fg)] transition-colors"
              >
                {zh ? "EN" : "中文"}
              </a>
            </nav>
          </header>

          {/* 01 · Identity + Unboxed Studio-Lit PBR 3D Architectural Monolith */}
          <section className="px-5 sm:px-9 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-5">
              <BlurFade delay={0.02} yOffset={6}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-3xl sm:text-[38px] font-bold tracking-[-0.035em] leading-none text-[var(--fg)]">
                    {PROFILE.name}
                  </h1>
                  <span className="inline-flex items-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono text-xs text-[var(--fg-muted)]">
                    AI Native Builder
                  </span>
                </div>
              </BlurFade>

              <BlurFade delay={0.06} yOffset={8}>
                <p className="text-sm sm:text-[15px] leading-[1.72] text-[var(--fg-muted)] max-w-[40ch]">
                  {zh
                    ? "写过 24,300+ Stars 开源基础设施，现在带 Agent 舰队高频交付 Artifox、Agent Skills 与有手感的软件。"
                    : "24,300+ GitHub stars in open source—now shipping Artifox, Agent Skills, and tactile software with a fleet of agents."}
                </p>
              </BlurFade>

              <BlurFade delay={0.1} yOffset={8}>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`/${locale}/projects/?world=framed&theme=${theme}`}
                    className="group inline-flex items-center gap-1.5 h-9 rounded-[2px] bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 text-xs font-medium hover:opacity-90 active:scale-[0.97] transition-transform"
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
                    className="inline-flex items-center gap-1 h-9 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.97] transition-transform"
                  >
                    Artifox{" "}
                    <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                  </a>
                  <a
                    href="https://github.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="size-9 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <GitHubIcon className="size-4" />
                  </a>
                  <a
                    href="https://x.com/hellokaton"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                    className="size-9 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <XIcon className="size-3.5" />
                  </a>
                </div>
              </BlurFade>
            </div>

            {/* Unboxed Architectural 3D Monolith with subtle studio ambient glow */}
            <div className="md:col-span-5">
              <ThreeStudio
                variant="monolith"
                theme={theme}
                className="w-full h-[185px] sm:h-[225px]"
              />
            </div>
          </section>

          {/* 02 · Asymmetric Architectural Gallery: 1 Wide Flagship + 2 Medium + Crisp Archive Rows */}
          <section className="px-5 sm:px-9 py-10 sm:py-12 space-y-8">
            <div className="flex items-baseline justify-between">
              <h2 className="text-sm font-medium text-[var(--fg)]">
                {zh ? "精选交付" : "Selected Artifacts"}
              </h2>
              <a
                href={`/${locale}/projects/?world=framed&theme=${theme}`}
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                {zh ? `全部 ${PROJECTS.length} 件` : `All ${PROJECTS.length}`}{" "}
                <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
              </a>
            </div>

            {/* Wide Flagship Case Study — Zero Truncation Ellipsis */}
            <a
              href={flagship.liveUrl || flagship.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 md:grid-cols-12 gap-5 p-3 -mx-3 rounded-[4px] hover:bg-[var(--surface-alt)] transition-colors items-center"
            >
              <div className="md:col-span-7 aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-strong)] bg-zinc-950">
                <img
                  src="/images/y2k_themes_hero.webp"
                  alt={flagship.title}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="md:col-span-5 space-y-3">
                <div className="font-mono text-xs text-[var(--fg-subtle)]">
                  {flagship.year} · {flagship.metric}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                    {flagship.title}
                  </h3>
                  <ArrowUpRight
                    className="size-4 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
                    strokeWidth={1.7}
                  />
                </div>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {zh
                    ? "把 2026 编程 Agent 开回 2008 网吧：9 套 QQ 与空间浅深双色皮肤，一句话装进 T3 Code 与 DeepSeek Harness。"
                    : "Drive 2026 coding agents back to a 2008 netcafé—9 light & dark skins for T3 Code and DeepSeek Harness."}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {flagship.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--fg-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </a>

            {/* 2 Medium Cards with Shared-Layout Spring Hover Cushion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 -mx-2">
              {secondary.map((item) => {
                const isHovered = hoveredCard === item.id;
                const crispSummary =
                  item.id === "game-copycat"
                    ? zh
                      ? "一句 Prompt 端到端复刻可玩网页游戏，自带数学校验与真实浏览器实玩验收。"
                      : "Single-prompt Agent Skill that builds provably-correct, browser-verified playable web games."
                    : zh
                      ? "区分中国区 GitHub 真实代码开发者与文档账号，每日 CI 自动构建榜单。"
                      : "Daily automated GitHub developer ranking separating real code contributors in China.";

                return (
                  <a
                    key={item.id}
                    href={item.liveUrl || item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredCard(item.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className="relative group block p-2.5 rounded-[4px]"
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

                    <div className="relative z-10 space-y-3">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--border-strong)] bg-zinc-950">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[var(--fg)]">
                            {item.title}
                          </h3>
                          <ArrowUpRight
                            className="size-3.5 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]"
                            strokeWidth={1.7}
                          />
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                          {crispSummary}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Compact Single-Line Archive Index (Rauno / Linear Density) */}
            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] pt-1">
              {archive.map((item) => (
                <a
                  key={item.id}
                  href={item.liveUrl || item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-3 px-2 -mx-2 flex items-center justify-between gap-4 rounded-[2px] hover:bg-[var(--surface-alt)] transition-colors"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="text-sm font-medium text-[var(--fg)] shrink-0">
                      {item.title}
                    </span>
                    <span className="text-xs text-[var(--fg-muted)] truncate">
                      {item.subtitle[locale]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[var(--fg-subtle)] shrink-0 tabular">
                    <span>{item.metric}</span>
                    <ArrowUpRight
                      className="size-3.5 group-hover:text-[var(--fg)]"
                      strokeWidth={1.7}
                    />
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* 03 · Generative Visual Craft (Artifox + just-icon with Clean Surface Backdrop) */}
          <section className="px-5 sm:px-9 py-10">
            <BlurFade inView>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 space-y-2.5">
                  <div className="font-mono text-xs text-[var(--fg-subtle)]">
                    ARTIFOX.APP · JUST-ICON (144★)
                  </div>
                  <h2 className="text-base font-semibold tracking-tight text-[var(--fg)]">
                    {zh ? "生成式视觉与设计工程" : "Generative Visual Craft"}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                    {artifox.description[locale]}
                  </p>
                  <div className="flex items-center gap-4 pt-1 font-mono text-xs">
                    <a
                      href="https://artifox.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg)] hover:underline underline-offset-4"
                    >
                      artifox.app <ArrowUpRight className="size-3.5" />
                    </a>
                    <a
                      href="https://github.com/hellokaton/just-icon"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    >
                      just-icon <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
                <div className="md:col-span-7 grid grid-cols-3 gap-3">
                  {[
                    "/images/justicon_camera.png",
                    "/images/justicon_lens.png",
                    "/images/justicon_wave.png",
                  ].map((src) => (
                    <motion.div
                      key={src}
                      whileHover={{ y: -4, scale: 1.03 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="aspect-square rounded-[4px] overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-alt)] shadow-xs"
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

          {/* 04 · Open-Source Systems Ledger */}
          <section id="oss" className="px-5 sm:px-9 py-10 sm:py-12">
            <BlurFade inView>
              <div className="flex items-baseline justify-between mb-6">
                <h2 className="text-sm font-medium text-[var(--fg)]">
                  {zh ? "开源履历" : "Open-source systems"}
                </h2>
                <span className="font-mono text-xs text-[var(--fg-subtle)] tabular">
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
                    className="group flex flex-col sm:flex-row sm:items-start justify-between gap-2 p-2 -m-2 rounded-[2px] hover:bg-[var(--surface-alt)] transition-colors"
                  >
                    <div className="space-y-1 max-w-[54ch]">
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-semibold text-[var(--fg)] group-hover:underline underline-offset-4">
                          {repo.fullName}
                        </span>
                        <span className="font-mono text-xs text-[var(--fg-subtle)]">
                          {repo.era}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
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

          {/* 05 · Icon-First Contact Footer */}
          <footer
            id="contact"
            className="px-5 sm:px-9 py-8 flex items-center justify-between gap-4"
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
                  className="size-9 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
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

        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-l border-[var(--border)]"
        />
      </div>
    </div>
  );
}
