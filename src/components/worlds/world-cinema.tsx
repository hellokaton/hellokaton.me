"use client";

import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import type { GithubTelemetry } from "@/lib/github";

const ShaderCanvas = dynamic(
  () => import("@/components/shader-canvas").then((m) => m.ShaderCanvas),
  { ssr: false },
);

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const SCREENING_IDS = [
  "y2k-agent-themes",
  "game-copycat",
  "china-ranking",
  "namesage",
  "yingshu",
  "unsplash-mcp-server",
  "nes-ascii-app",
];

export function WorldCinema({ locale, telemetry }: WorldProps) {
  const tHero = useTranslations("hero");
  const tSec = useTranslations("sections");
  const tBeliefs = useTranslations("beliefs");

  const screeningList = PROJECTS.filter((p) => SCREENING_IDS.includes(p.id));
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const active = screeningList[activeIdx];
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
    <div>
      {/* Full-Bleed Atmospheric GPU Fluid Shader Opening (ZERO wireframe sphere, ZERO HUD bragging) */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <ShaderCanvas />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="flex items-center gap-3.5 mb-8">
            <Image
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width={48}
              height={48}
              priority
              className="size-12 rounded-full object-cover border border-white/25"
            />
            <span className="text-sm text-[var(--fg-muted)]">
              <strong className="text-[var(--fg)] font-semibold">
                {PROFILE.name}
              </strong>{" "}
              (@{PROFILE.handle}) · {tHero("chinaOrigin")}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--fg)] max-w-4xl">
            {tHero("manifestoCinema")}
          </h1>

          <p className="mt-7 text-base sm:text-lg leading-[1.7] text-[var(--fg-muted)] max-w-[54ch]">
            {tHero("intro")}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#stage"
              className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-[var(--cta-bg)] text-[var(--cta-fg)] px-6 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {tHero("primaryCta")}
              <ArrowRight className="size-4" />
            </a>
            <a
              href="https://artifox.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/70 backdrop-blur-sm px-6 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              Artifox Studio <ArrowUpRight className="size-4" />
            </a>
            <span className="tabular text-sm text-[var(--fg-muted)] sm:ml-auto">
              {tHero("starsNote")} ·{" "}
              {telemetry.contributions12m.toLocaleString()} / yr
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Widescreen Cinema Screening Room */}
      <section
        id="stage"
        className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--fg)]">
              {tSec("selectedWork")}
            </h2>
            <p className="text-base text-[var(--fg-muted)]">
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

        {/* Main 16:9 Projection Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0b0c10]">
              {active.video ? (
                <video
                  key={active.video}
                  src={active.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                active.image && (
                  <Image
                    key={active.image}
                    src={active.image}
                    alt={active.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover"
                  />
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between space-y-6 lg:pt-2">
            <div className="space-y-3">
              <div className="text-sm font-medium text-[var(--accent)] tabular">
                {active.year} · {active.metric}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                {active.title}
              </h3>
              <p className="text-base leading-[1.7] text-[var(--fg-muted)]">
                {active.description[locale]}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--fg-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {active.liveUrl && (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full bg-[var(--cta-bg)] text-[var(--cta-fg)] px-5 py-2 text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  {tSec("openLive")} <ArrowUpRight className="size-4" />
                </a>
              )}
              {active.repoUrl && (
                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border-strong)] px-5 py-2 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
                >
                  {tSec("viewCode")} <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Clickable Screening Filmstrip */}
        <div
          role="tablist"
          aria-label="Project Screening Selector"
          className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
        >
          {screeningList.map((item, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setActiveIdx(idx)}
                className={`min-h-[48px] rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="text-xs font-semibold truncate">
                  {item.title}
                </div>
                <div className="text-xs opacity-75 truncate mt-0.5">
                  {item.year}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Ethos & Open Source */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]/45">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 grid grid-cols-1 md:grid-cols-3 gap-10">
          {beliefs.map((b) => (
            <div key={b.title} className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[var(--fg)]">
                {b.title}
              </h2>
              <p className="text-sm leading-[1.75] text-[var(--fg-muted)]">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="oss"
        className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-t border-[var(--border)]"
      >
        <div className="space-y-2 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--fg)]">
            {tSec("openSource")}
          </h2>
          <p className="text-base text-[var(--fg-muted)] max-w-[62ch]">
            {tSec("openSourceSub")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-[var(--border)]">
          {OSS_LEDGER.map((repo) => (
            <a
              key={repo.fullName}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-5 flex items-center justify-between gap-4 hover:text-[var(--accent)] transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-base font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] truncate">
                  {repo.fullName}
                </div>
                <p className="text-sm text-[var(--fg-muted)] truncate">
                  {repo.summary[locale]}
                </p>
              </div>
              <span className="font-mono tabular text-sm font-semibold text-[var(--accent)] shrink-0">
                ★ {repo.stars.toLocaleString()}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Contact Close */}
      <section
        id="contact"
        className="mx-auto max-w-6xl px-5 sm:px-8 py-20 border-t border-[var(--border)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--fg)]">
              {tSec("connect")}
            </h2>
            <p className="text-base leading-relaxed text-[var(--fg-muted)]">
              {tSec("connectSub")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 min-h-[44px] rounded-full bg-[var(--cta-bg)] text-[var(--cta-fg)] px-6 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {PROFILE.email}
            </a>
            <a
              href="https://x.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)]"
            >
              X (@hellokaton) <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              onClick={copyLlms}
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full border border-[var(--border)] px-4 py-2 text-xs font-mono text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              {copied ? (
                <Check className="size-3.5 text-emerald-400" />
              ) : (
                <Copy className="size-3.5" />
              )}
              {copied ? tSec("copied") : "/llms.txt"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
