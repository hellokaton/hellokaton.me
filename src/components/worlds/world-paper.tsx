"use client";

import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import type { GithubTelemetry } from "@/lib/github";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

export function WorldPaper({ locale, telemetry }: WorldProps) {
  const tHero = useTranslations("hero");
  const tSec = useTranslations("sections");
  const tBeliefs = useTranslations("beliefs");

  const [y2kSkin, setY2kSkin] = useState<"dark" | "light">("dark");
  const [copied, setCopied] = useState(false);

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

  const featuredSpread = PROJECTS.filter((p) =>
    ["china-ranking", "namesage", "unsplash-mcp-server", "yingshu"].includes(
      p.id,
    ),
  );

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      {/* Opening Monograph Hero — generous negative space, calm authority, zero boxed clutter */}
      <section className="pt-14 pb-20 sm:pt-24 sm:pb-28 border-b border-[var(--border)]">
        <div className="flex items-center gap-4 mb-10">
          <Image
            src={PROFILE.avatar}
            alt={PROFILE.name}
            width={56}
            height={56}
            priority
            className="size-14 rounded-full object-cover border border-[var(--border-strong)]"
          />
          <div className="text-sm text-[var(--fg-muted)] leading-snug">
            <span className="font-semibold text-[var(--fg)]">
              {PROFILE.name}
            </span>{" "}
            · @{PROFILE.handle} · {tHero("chinaOrigin")}
            <div className="tabular text-xs text-[var(--fg-muted)] mt-0.5">
              {tHero("starsNote")} ·{" "}
              {telemetry.contributions12m.toLocaleString()}{" "}
              {locale === "zh" ? "次年度提交" : "yearly commits"}
            </div>
          </div>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-[-0.02em] leading-[1.12] text-[var(--fg)] max-w-4xl">
          {tHero("manifestoTitle")}
        </h1>

        <p className="mt-8 text-base sm:text-lg leading-[1.75] text-[var(--fg-muted)] max-w-[64ch]">
          {tHero("intro")}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-[var(--cta-bg)] text-[var(--cta-fg)] px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {tHero("primaryCta")}
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 min-h-[44px] rounded-full border border-[var(--border-strong)] px-6 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
          >
            {tHero("secondaryCta")}
          </a>
        </div>
      </section>

      {/* Selected Artifacts — Asymmetric Editorial Spreads (NOT uniform cards!) */}
      <section
        id="work"
        className="py-20 sm:py-28 border-b border-[var(--border)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[var(--fg)]">
              {tSec("selectedWork")}
            </h2>
            <p className="text-base text-[var(--fg-muted)] max-w-[54ch]">
              {tSec("selectedWorkSub")}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[var(--accent)] hover:underline underline-offset-4"
          >
            {tSec("viewAll", { count: PROJECTS.length })}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {/* Spread 01: Y2K Agent Themes with live Dark / Light 2008 Skin toggle */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-20 border-b border-[var(--border)]">
          <div className="lg:col-span-7 space-y-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[#0f1014]">
              <Image
                src={
                  y2kSkin === "dark"
                    ? "/images/y2k_themes_hero.webp"
                    : "/images/y2k_themes_light.webp"
                }
                alt="Y2K Agent Themes live preview"
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setY2kSkin("dark")}
                  className={`min-h-[36px] px-3.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    y2kSkin === "dark"
                      ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                      : "border-[var(--border-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {locale === "zh" ? "2008 葬爱暗夜" : "2008 Dark Skin"}
                </button>
                <button
                  type="button"
                  onClick={() => setY2kSkin("light")}
                  className={`min-h-[36px] px-3.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    y2kSkin === "light"
                      ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                      : "border-[var(--border-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {locale === "zh" ? "2006 经典浅色" : "2006 Classic Light"}
                </button>
              </div>
              <span className="text-xs text-[var(--fg-muted)]">
                T3 Code · DeepSeek Harness
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--fg)]">
              Y2K Agent Themes
            </h3>
            <p className="text-base leading-[1.7] text-[var(--fg-muted)]">
              {PROJECTS[0].description[locale]}
            </p>
            <div className="flex items-center gap-5 pt-2 text-sm font-medium">
              <a
                href={PROJECTS[0].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[var(--accent)] hover:underline underline-offset-4"
              >
                {tSec("openLive")} <ArrowUpRight className="size-4" />
              </a>
              <a
                href={PROJECTS[0].repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                {tSec("viewCode")} <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </article>

        {/* Spread 02: game-copycat — Real 2-Game Visual Diptych */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-20 border-b border-[var(--border)]">
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--fg)]">
              game-copycat
            </h3>
            <p className="text-base leading-[1.7] text-[var(--fg-muted)]">
              {PROJECTS[1].description[locale]}
            </p>
            <div className="flex items-center gap-5 pt-2 text-sm font-medium">
              <a
                href={PROJECTS[1].repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[var(--accent)] hover:underline underline-offset-4"
              >
                {tSec("viewCode")} <ArrowUpRight className="size-4" />
              </a>
              <span className="text-xs text-[var(--fg-muted)]">
                Claude Code · Codex · SKILL.md
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border)] bg-[#141028]">
              <Image
                src="/images/game_copycat_pourlab.png"
                alt="PourLab generated by game-copycat"
                fill
                sizes="(max-width: 1024px) 50vw, 290px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border)] bg-[#fdf3e7]">
              <Image
                src="/images/game_copycat_sweetpop.png"
                alt="SweetPop generated by game-copycat"
                fill
                sizes="(max-width: 1024px) 50vw, 290px"
                className="object-cover"
              />
            </div>
          </div>
        </article>

        {/* Spread 03: Artifox Flagship Note + Real AI Visual Specimens (just-icon) */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-20 border-b border-[var(--border)]">
          <div className="lg:col-span-7 grid grid-cols-3 gap-4">
            {[
              {
                src: "/images/justicon_camera.png",
                alt: "AI glass camera icon",
              },
              { src: "/images/justicon_lens.png", alt: "AI retro lens icon" },
              { src: "/images/justicon_wave.png", alt: "AI sound wave icon" },
            ].map((item) => (
              <div
                key={item.src}
                className="relative aspect-square overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 33vw, 200px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--fg)]">
              Artifox &amp; just-icon
            </h3>
            <p className="text-base leading-[1.7] text-[var(--fg-muted)]">
              {PROJECTS[2].description[locale]}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-medium">
              <a
                href="https://artifox.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[var(--accent)] hover:underline underline-offset-4"
              >
                artifox.app <ArrowUpRight className="size-4" />
              </a>
              <a
                href="https://github.com/hellokaton/just-icon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                just-icon (144★) <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </article>

        {/* Remaining Curated Exhibition Plates (Clean 2-col image plates, zero nested boxes) */}
        <div className="pt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {featuredSpread.map((project) => (
            <article key={project.id} className="group space-y-4">
              <a
                href={project.liveUrl || project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]"
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                )}
              </a>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl font-normal text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                  <a
                    href={project.liveUrl || project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.title}
                  </a>
                </h3>
                <span className="tabular text-xs text-[var(--fg-muted)] shrink-0">
                  {project.metric}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)] max-w-[54ch]">
                {project.description[locale]}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Builder Ethos — Pure Typography, Zero Cards */}
      <section className="py-20 sm:py-24 border-b border-[var(--border)]">
        <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[var(--fg)] mb-12">
          {tSec("beliefs")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {beliefs.map((b) => (
            <div key={b.title} className="space-y-3">
              <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                {b.title}
              </h3>
              <p className="text-sm leading-[1.75] text-[var(--fg-muted)]">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Open-Source Lineage — Calm Editorial Table */}
      <section
        id="oss"
        className="py-20 sm:py-24 border-b border-[var(--border)]"
      >
        <div className="space-y-3 mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[var(--fg)]">
            {tSec("openSource")}
          </h2>
          <p className="text-base text-[var(--fg-muted)] max-w-[62ch]">
            {tSec("openSourceSub")}
          </p>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {OSS_LEDGER.map((repo) => (
            <a
              key={repo.fullName}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--surface-alt)]/50 px-2 -mx-2 rounded-lg transition-colors"
            >
              <div className="space-y-1">
                <div className="text-base font-medium text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                  {repo.fullName}
                </div>
                <p className="text-sm text-[var(--fg-muted)]">
                  {repo.summary[locale]}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0 text-sm">
                <span className="text-xs text-[var(--fg-muted)]">
                  {repo.languages[0]?.name}
                </span>
                <span className="font-mono tabular font-medium text-[var(--fg)]">
                  ★ {repo.stars.toLocaleString()}
                </span>
                <ArrowUpRight className="size-4 text-[var(--fg-muted)] group-hover:text-[var(--accent)]" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Quiet Editorial Contact & Agent Endpoint */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="max-w-2xl space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[var(--fg)]">
            {tSec("connect")}
          </h2>
          <p className="text-base leading-[1.7] text-[var(--fg-muted)]">
            {tSec("connectSub")}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-[var(--cta-bg)] text-[var(--cta-fg)] px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {PROFILE.email}
            </a>
            <a
              href="https://x.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              X (@hellokaton) <ArrowUpRight className="size-4" />
            </a>
            <a
              href="https://github.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              GitHub <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <footer className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[var(--fg-muted)]">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} ·{" "}
            {tHero("audienceNote")}
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={copyLlms}
              className="inline-flex items-center gap-1.5 min-h-[44px] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              {copied ? (
                <Check className="size-3.5 text-emerald-600" />
              ) : (
                <Copy className="size-3.5" />
              )}
              {copied ? tSec("copied") : tSec("agentRead")}
            </button>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center text-xs hover:text-[var(--fg)] underline underline-offset-4"
            >
              llms.txt
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}
