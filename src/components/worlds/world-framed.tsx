"use client";

import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { BlurFade, EASE_EXPO } from "@/components/motion-primitives";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { Link } from "@/i18n/navigation";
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
  const tHero = useTranslations("hero");
  const tSec = useTranslations("sections");
  const tBeliefs = useTranslations("beliefs");

  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const cards = FRAMED_IDS.map(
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

  return (
    <div className="mx-auto max-w-[960px] px-2 sm:px-6">
      {/* Architectural Central Sheet Bounded by Iconic 45-Degree Hatched Rails */}
      <div className="grid grid-cols-1 sm:grid-cols-[28px_1fr_28px] bg-[var(--surface)] border-x border-[var(--border)] shadow-[0_0_0_1px_rgba(17,17,19,0.02)]">
        {/* Left Hatched Architectural Rail */}
        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-r border-[var(--border)]"
        />

        {/* Central Monograph Sheet */}
        <div className="min-w-0 divide-y divide-[var(--border)]">
          {/* Band 1 — Compact Razor-Clean Editorial Header */}
          <section className="px-6 sm:px-10 py-10 sm:py-12">
            <BlurFade delay={0.02} yOffset={8}>
              <div className="flex items-center gap-3.5 mb-5">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 26 }}
                >
                  <Image
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    width={44}
                    height={44}
                    priority
                    className="size-11 rounded-full object-cover ring-1 ring-black/10"
                  />
                </motion.div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-3xl sm:text-[38px] font-bold tracking-[-0.035em] leading-none text-[var(--fg)]">
                    {PROFILE.name}
                  </h1>
                  <span className="inline-flex items-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-medium text-[var(--fg-muted)]">
                    AI Native Builder
                  </span>
                </div>
              </div>
            </BlurFade>

            <BlurFade delay={0.09} yOffset={8}>
              <p className="text-[15.5px] leading-relaxed text-[var(--fg-muted)] max-w-[58ch]">
                {locale === "zh"
                  ? "代码归于无限，品味定义未来。来自中国（UTC+8），24,300+ GitHub Stars 开源作者，正用多 Agent 编排打造 Artifox、Agent Skills 与下一代有手感的软件。"
                  : "Code is infinite. Taste defines the future. AI Native Builder from China (UTC+8) with 24,300+ GitHub stars—orchestrating autonomous agents to ship Artifox, Agent Skills, and tactile software."}
              </p>
            </BlurFade>

            <BlurFade delay={0.16} yOffset={8}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 min-h-[40px] rounded-lg bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 py-2 text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  {tHero("primaryCta")}
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="https://artifox.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[40px] rounded-lg border border-[var(--border-strong)] bg-white px-4 py-2 text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors"
                >
                  Artifox Studio <ArrowUpRight className="size-3.5" />
                </a>
                <span className="font-mono text-xs text-[var(--fg-subtle)] sm:ml-auto tabular">
                  {telemetry.totalStars.toLocaleString()}+ ★ ·{" "}
                  {telemetry.contributions12m.toLocaleString()} / yr
                </span>
              </div>
            </BlurFade>
          </section>

          {/* Band 2 — Signature 3-Column Visual Project Grid with Sliding Shared-Layout Hover */}
          <section className="px-6 sm:px-10 py-10 sm:py-12">
            <BlurFade inView>
              <div className="flex items-baseline justify-between gap-4 mb-6">
                <h2 className="text-sm font-medium text-[var(--fg)]">
                  {locale === "zh"
                    ? "持续交付的真实软件"
                    : "I love building things"}
                </h2>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
                >
                  {tSec("viewAll", { count: PROJECTS.length })}{" "}
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 -mx-2.5">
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
                      className="relative group block p-2.5 rounded-2xl"
                    >
                      {isHovered && (
                        <motion.span
                          layoutId="framed-card-hover"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-2xl bg-[var(--surface-alt)]/90 -z-0"
                        />
                      )}

                      <div className="relative z-10 space-y-3">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[0.08] bg-zinc-950 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.16)]">
                          {item.image && (
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 280px"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          )}
                        </div>

                        <div className="space-y-1 px-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-[14px] font-semibold tracking-tight text-[var(--fg)]">
                              {item.title}
                            </h3>
                            <ArrowUpRight className="size-3.5 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
                          </div>
                          <p className="text-xs leading-relaxed text-[var(--fg-muted)] line-clamp-2">
                            {item.description[locale]}
                          </p>
                          <div className="pt-1.5 flex flex-wrap gap-1.5">
                            {item.stack.slice(0, 2).map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center rounded-md border border-[var(--border)] bg-white px-2 py-0.5 font-mono text-[10.5px] text-[var(--fg-muted)]"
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

          {/* Band 3 — Artifox & Generative Visual Craft Specimen Strip */}
          <section className="px-6 sm:px-10 py-10 sm:py-12">
            <BlurFade inView>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 space-y-2.5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
                    ARTIFOX.APP · JUST-ICON (144★)
                  </div>
                  <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                    {locale === "zh"
                      ? "视觉与生成式设计工程"
                      : "Generative Visual Craft"}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                    {PROJECTS[2].description[locale]}
                  </p>
                  <div className="flex items-center gap-4 pt-1 text-xs font-medium">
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
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{ duration: 0.25, ease: EASE_EXPO }}
                      className="relative aspect-square rounded-xl overflow-hidden border border-black/[0.08] bg-zinc-950 shadow-sm"
                    >
                      <Image
                        src={src}
                        alt="Generative icon visual"
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            </BlurFade>
          </section>

          {/* Band 4 — Editorial Principles (Ref 2 "Sharing Knowledge" Rhythm) */}
          <section className="px-6 sm:px-10 py-10 sm:py-12">
            <BlurFade inView>
              <h2 className="text-sm font-medium text-[var(--fg)] mb-6">
                {locale === "zh"
                  ? "面向 Agent 时代的构建信念"
                  : "Principles for the agent era"}
              </h2>

              <div className="space-y-6">
                {beliefs.map((b, i) => (
                  <motion.div
                    key={b.title}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2, ease: EASE_EXPO }}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div className="space-y-1 max-w-[56ch]">
                      <h3 className="text-[15px] font-semibold text-[var(--fg)]">
                        {b.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                        {b.body}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--fg-subtle)] shrink-0">
                      0{i + 1} · 2026
                    </span>
                  </motion.div>
                ))}
              </div>
            </BlurFade>
          </section>

          {/* Band 5 — Structured Open-Source Lineage (Ref 2 "Worked at" Rhythm) */}
          <section id="oss" className="px-6 sm:px-10 py-10 sm:py-12">
            <BlurFade inView>
              <div className="flex items-baseline justify-between gap-4 mb-7">
                <h2 className="text-sm font-medium text-[var(--fg)]">
                  {locale === "zh"
                    ? "开源基础设施与代码谱系"
                    : "Open-source systems shipped"}
                </h2>
                <span className="font-mono text-xs text-[var(--fg-subtle)] tabular">
                  {telemetry.totalStars.toLocaleString()}+ Stars
                </span>
              </div>

              <div className="space-y-7">
                {OSS_LEDGER.slice(0, 6).map((repo) => (
                  <a
                    key={repo.fullName}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col sm:flex-row sm:items-start justify-between gap-3 rounded-xl p-2.5 -m-2.5 hover:bg-[var(--surface-alt)]/75 transition-colors"
                  >
                    <div className="space-y-1.5 max-w-[54ch]">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[15px] font-semibold text-[var(--fg)] group-hover:underline underline-offset-4">
                          {repo.fullName}
                        </span>
                        <span className="text-xs text-[var(--fg-subtle)]">
                          {repo.era}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                        {repo.summary[locale]}
                      </p>
                      <div className="flex items-center gap-2 pt-0.5">
                        {repo.languages.map((lang) => (
                          <span
                            key={lang.name}
                            className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-white px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--fg-muted)]"
                          >
                            <span
                              className="size-1.5 rounded-full"
                              style={{ backgroundColor: lang.color }}
                            />
                            {lang.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 sm:pt-0.5">
                      <span className="font-mono text-sm font-semibold tabular text-[var(--fg)]">
                        ★ {repo.stars.toLocaleString()}
                      </span>
                      <ArrowUpRight className="size-3.5 text-[var(--fg-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--fg)]" />
                    </div>
                  </a>
                ))}
              </div>
            </BlurFade>
          </section>

          {/* Band 6 — Get in Touch Footer */}
          <footer id="contact" className="px-6 sm:px-10 py-10 sm:py-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-1.5 max-w-md">
                <h2 className="text-base font-semibold text-[var(--fg)]">
                  {tSec("connect")}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {tSec("connectSub")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center min-h-[38px] rounded-lg bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 py-2 text-xs font-medium hover:opacity-90"
                >
                  {PROFILE.email}
                </a>
                <a
                  href="https://x.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[38px] rounded-lg border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)]"
                >
                  X <ArrowUpRight className="size-3.5" />
                </a>
                <button
                  type="button"
                  onClick={copyLlms}
                  className="inline-flex items-center gap-1 min-h-[38px] rounded-lg border border-[var(--border)] px-3 py-2 font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  {copied ? (
                    <Check className="size-3 text-emerald-600" />
                  ) : (
                    <Copy className="size-3" />
                  )}
                  {copied ? tSec("copied") : "/llms.txt"}
                </button>
              </div>
            </div>
          </footer>
        </div>

        {/* Right Hatched Architectural Rail */}
        <div
          aria-hidden="true"
          className="hidden sm:block hatched-rail border-l border-[var(--border)]"
        />
      </div>
    </div>
  );
}
