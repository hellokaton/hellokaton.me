"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Copy,
  FileCode2,
  Mail,
  Sparkles,
  Terminal,
  Volume2,
} from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { GithubIcon } from "@/components/brand-icons";
import { ContributionGraph } from "@/components/contribution-graph";
import { GeekTerminal } from "@/components/geek-terminal";
import { SpotlightCard } from "@/components/spotlight-card";
import { useVisualStyle } from "@/components/style-provider";
import {
  OSS_LEDGER,
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  TIMELINE,
} from "@/data/profile";
import { Link } from "@/i18n/navigation";
import type { GithubTelemetry } from "@/lib/github";
import { playChime, playTick } from "@/lib/sound";

const ThreeHero = dynamic(
  () => import("@/components/three-hero").then((m) => m.ThreeHero),
  {
    ssr: false,
    loading: () => (
      <div className="h-[280px] sm:h-[320px] w-full bg-blueprint flex items-center justify-center font-mono text-xs text-[var(--fg-dim)]">
        INITIALIZING WEBGL 3D RUNTIME...
      </div>
    ),
  },
);

interface HomeViewProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

function HatchDivider() {
  return (
    <div className="h-4 w-full border-y border-[var(--border)] bg-hatch" />
  );
}

function SectionHeader({
  fig,
  title,
  right,
}: {
  fig: string;
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-3 border-b border-[var(--border)] font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-dim)]">
      <span>
        <strong className="text-[var(--accent)] font-semibold">{fig}</strong> //{" "}
        {title}
      </span>
      {right}
    </div>
  );
}

export function HomeView({ locale, telemetry }: HomeViewProps) {
  const tHero = useTranslations("hero");
  const tMetrics = useTranslations("metrics");
  const tSec = useTranslations("sections");
  const tFilters = useTranslations("filters");
  const tTerm = useTranslations("terminal");
  const tContact = useTranslations("contact");

  const { style, soundEnabled } = useVisualStyle();
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const handleCopyLlms = () => {
    navigator.clipboard
      ?.writeText(`curl -s ${PROFILE.url}/llms.txt`)
      .catch(() => {});
    playChime(soundEnabled);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const visibleProjects =
    filter === "all"
      ? PROJECTS.filter((p) => p.featured)
      : PROJECTS.filter((p) => p.category === filter).slice(0, 6);

  const modeLabels = {
    hybrid: tHero("modeHybrid"),
    wireframe: tHero("modeWireframe"),
    points: tHero("modePoints"),
  };

  const metrics = [
    {
      value: `${(telemetry.totalStars / 1000).toFixed(1)}k+`,
      label: tMetrics("stars"),
      accent: true,
    },
    {
      value: telemetry.contributions12m.toLocaleString(),
      label: tMetrics("commits"),
      accent: false,
    },
    {
      value: `${(telemetry.followers / 1000).toFixed(1)}k+`,
      label: tMetrics("ghFollowers"),
      accent: false,
    },
    {
      value: `${(PROFILE.fallbackStats.xFollowers / 1000).toFixed(1)}k+`,
      label: tMetrics("xFollowers"),
      accent: false,
    },
    {
      value: `${PROFILE.fallbackStats.yearsCoding} yrs`,
      label: tMetrics("years"),
      accent: false,
    },
  ];

  // Container adapts authentically to each of the 3 visual editions
  const shellClasses =
    style === "kinetic"
      ? "mx-auto max-w-6xl px-4 sm:px-6 py-6 space-y-6"
      : style === "monolith"
        ? "mx-auto max-w-5xl border-x border-[var(--border)] bg-[var(--bg)]"
        : "mx-auto max-w-4xl border-x border-[var(--border)] bg-[var(--bg)]";

  return (
    <div className={shellClasses}>
      {/* =========================================================
          FIG_000 · HERO — 3 GENUINELY DISTINCT ART DIRECTIONS
         ========================================================= */}
      {style === "kinetic" ? (
        /* STYLE 03 · KINETIC STUDIO: Asymmetric Bento Hero + Live 3D Stage */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Image
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    width={52}
                    height={52}
                    priority
                    className="size-13 rounded-full object-cover border-2 border-[var(--border-strong)]"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-base text-[var(--fg)]">
                        {PROFILE.name}
                      </span>
                      <BadgeCheck className="size-4 text-sky-400" />
                      <span className="font-mono text-xs text-[var(--fg-dim)]">
                        @{PROFILE.handle}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--fg-muted)]">
                      {tHero("role")}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[10px] text-[var(--fg)]">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {tHero("status")}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-[var(--fg)] text-balance">
                {tHero("headlinePrefix")}{" "}
                <span className="font-serif italic font-normal text-[var(--accent)]">
                  {tHero("headlineAccent")}
                </span>{" "}
                {tHero("headlineSuffix")}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                {tHero("summary")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Link
                href="/projects"
                onClick={() => playTick(soundEnabled, 800)}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 py-2.5 text-xs font-semibold shadow-sm hover:opacity-90 transition-opacity"
              >
                {tHero("ctaWork")}
                <ArrowRight className="size-3.5" />
              </Link>
              <button
                type="button"
                onClick={handleCopyLlms}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3.5 py-2.5 font-mono text-xs text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <Check className="size-3.5 text-emerald-500" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                {copied ? tHero("ctaCopied") : tHero("ctaCopyLlms")}
              </button>
              <a
                href="https://github.com/hellokaton"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2.5 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                <GithubIcon className="size-3.5" />
                GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[var(--border)] overflow-hidden bg-[var(--surface)]">
            <ThreeHero
              dragHint={tHero("dragHint")}
              modeLabels={modeLabels}
              heightClass="h-[290px] lg:h-full min-h-[310px]"
            />
          </div>
        </section>
      ) : style === "monolith" ? (
        /* STYLE 02 · MONOLITH GOLD: Luxury Cyber-Protocol Split + 3D Torus Knot */
        <section>
          <div className="border-b border-[var(--border)]">
            <ThreeHero
              dragHint={tHero("dragHint")}
              modeLabels={modeLabels}
              heightClass="h-[250px] sm:h-[290px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--border)]">
            <div className="md:col-span-8 p-6 sm:p-8 md:border-r border-[var(--border)] space-y-5">
              <div className="flex items-center gap-3">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={56}
                  height={56}
                  priority
                  className="size-14 rounded-xl object-cover border border-[var(--accent)]/60"
                />
                <div>
                  <div className="font-mono text-[11px] tracking-widest uppercase text-[var(--accent)]">
                    ::KATON::AI-NATIVE // {tHero("status")}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xl font-bold tracking-tight">
                      {PROFILE.name}
                    </span>
                    <span className="font-mono text-xs text-[var(--fg-dim)]">
                      @{PROFILE.handle}
                    </span>
                  </div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
                {tHero("headlinePrefix")}{" "}
                <span className="font-serif italic font-normal text-[var(--accent)]">
                  {tHero("headlineAccent")}
                </span>{" "}
                {tHero("headlineSuffix")}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--fg-muted)] max-w-2xl">
                {tHero("summary")}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href="/projects"
                  onClick={() => playTick(soundEnabled, 800)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 py-2.5 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  {tHero("ctaWork")}
                  <ArrowRight className="size-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={handleCopyLlms}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="size-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  {copied ? tHero("ctaCopied") : tHero("ctaCopyLlms")}
                </button>
              </div>
            </div>

            {/* Right-hand iLang-inspired Brushed Gold Protocol Spec Panel */}
            <div className="md:col-span-4 p-6 bg-[var(--surface)]/70 flex flex-col justify-between font-mono text-[11px] space-y-4">
              <div className="flex items-center justify-between text-[var(--accent)] border-b border-[var(--border)] pb-2.5">
                <span className="font-semibold">::SPEC::@HELLOKATON</span>
                <span className="text-[10px] text-[var(--fg-dim)]">
                  VERIFIED
                </span>
              </div>

              <dl className="space-y-3 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--fg-dim)]">OSS IMPACT</dt>
                  <dd className="text-[var(--accent)] font-semibold">
                    24,300+ ★
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--fg-dim)]">VELOCITY</dt>
                  <dd className="text-[var(--fg)]">34,888 / 365D</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--fg-dim)]">AI RUNTIME</dt>
                  <dd className="text-[var(--fg)]">MCP · Skills · Agents</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--fg-dim)]">PRODUCT</dt>
                  <dd className="text-[var(--fg)]">artifox.app</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--fg-dim)]">LEGACY</dt>
                  <dd className="text-[var(--fg)]">Blade · Tale</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--fg-dim)]">AGENT SPEC</dt>
                  <dd className="text-emerald-500">/llms.txt v2</dd>
                </div>
              </dl>

              <div className="border-t border-[var(--border)] pt-3 flex items-center justify-between text-[10.5px]">
                <span className="inline-flex items-center gap-1.5 text-emerald-500">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  ONLINE · UTC+8
                </span>
                <a
                  href="https://x.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--fg-muted)] hover:text-[var(--accent)]"
                >
                  @hellokaton ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* STYLE 01 · ARCHITECT BLUEPRINT (Chanh Dai x Linear x 3D Geodesic) */
        <section>
          <div className="border-b border-[var(--border)]">
            <ThreeHero
              dragHint={tHero("dragHint")}
              modeLabels={modeLabels}
              heightClass="h-[260px] sm:h-[310px]"
            />
          </div>

          {/* Grid-anchored Profile Row */}
          <div className="flex flex-col sm:flex-row border-b border-[var(--border)]">
            <div className="p-5 sm:p-6 sm:border-r border-b sm:border-b-0 border-[var(--border)] flex items-center justify-center shrink-0">
              <div className="relative">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  width={92}
                  height={92}
                  priority
                  className="size-22 sm:size-24 rounded-full object-cover border-2 border-[var(--border-strong)] ring-4 ring-[var(--bg)]"
                />
                <span
                  title={tHero("status")}
                  className="absolute bottom-1 right-1 size-3.5 rounded-full bg-emerald-500 ring-2 ring-[var(--bg)]"
                />
              </div>
            </div>

            <div className="flex-1 p-5 sm:p-7 flex flex-col justify-center gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                    {PROFILE.name}
                  </h1>
                  <BadgeCheck className="size-5 text-sky-400" />
                  <button
                    type="button"
                    onClick={() => playChime(soundEnabled)}
                    title="Play tactile chime"
                    className="inline-flex size-6 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <Volume2 className="size-3" />
                  </button>
                  <span className="font-mono text-xs text-[var(--fg-dim)]">
                    @{PROFILE.handle}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--fg-muted)]">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {tHero("status")}
                </span>
              </div>

              <p className="text-base sm:text-lg font-medium tracking-tight text-[var(--fg)]">
                {tHero("headlinePrefix")}{" "}
                <span className="font-serif italic font-normal text-[var(--accent)]">
                  {tHero("headlineAccent")}
                </span>{" "}
                {tHero("headlineSuffix")}
              </p>

              <p className="text-[13.5px] leading-relaxed text-[var(--fg-muted)]">
                {tHero("summary")}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href="/projects"
                  onClick={() => playTick(soundEnabled, 800)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 py-2 text-xs font-semibold shadow-sm hover:opacity-90 transition-opacity"
                >
                  {tHero("ctaWork")}
                  <ArrowRight className="size-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={handleCopyLlms}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="size-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  {copied ? tHero("ctaCopied") : tHero("ctaCopyLlms")}
                </button>

                <a
                  href="https://github.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <GithubIcon className="size-3.5" />
                  GitHub
                </a>

                <a
                  href="https://x.com/hellokaton"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
                >
                  𝕏 11.9k
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {style !== "kinetic" && <HatchDivider />}

      {/* =========================================================
          FIG_001 · LIVE TELEMETRY & MONOCHROME CONTRIBUTION MATRIX
         ========================================================= */}
      <section
        className={
          style === "kinetic"
            ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
            : ""
        }
      >
        <SectionHeader
          fig="FIG_001"
          title={tSec("fig001")}
          right={
            <span className="text-[var(--fg-muted)]">
              SYNCED {telemetry.fetchedAt}
            </span>
          }
        />

        {/* 5-Column Telemetry KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-[var(--border)]">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`p-4 sm:p-5 ${idx < metrics.length - 1 ? "border-b sm:border-b-0 sm:border-r border-[var(--border)]" : ""}`}
            >
              <div
                className={`font-mono text-xl sm:text-2xl font-bold tracking-tight ${m.accent ? "text-[var(--accent)]" : "text-[var(--fg)]"}`}
              >
                {m.value}
              </div>
              <div className="text-[11px] text-[var(--fg-dim)] mt-1">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Monochrome 52-Week Contribution Heatmap */}
        <div className="p-5 sm:p-7">
          <ContributionGraph
            days={telemetry.days}
            totalLabel={`${telemetry.contributions12m.toLocaleString()} ${tMetrics("contribHeading")}`}
            lessLabel={tMetrics("less")}
            moreLabel={tMetrics("more")}
            live={telemetry.live}
          />
        </div>
      </section>

      {style !== "kinetic" && <HatchDivider />}

      {/* =========================================================
          FIG_002 · SELECTED VISUAL ARTIFACTS (REAL MEDIA + 3D TILT)
         ========================================================= */}
      <section
        id="work"
        className={
          style === "kinetic"
            ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
            : ""
        }
      >
        <SectionHeader
          fig="FIG_002"
          title={tSec("fig002")}
          right={
            <Link
              href="/projects"
              onClick={() => playTick(soundEnabled, 780)}
              className="inline-flex items-center gap-1 text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
            >
              {tSec("viewAll", { count: PROJECTS.length })}
              <ArrowUpRight className="size-3.5" />
            </Link>
          }
        />

        {/* Category filter bar */}
        <div className="px-5 sm:px-7 py-3 border-b border-[var(--border)] flex flex-wrap items-center gap-1.5">
          {(["all", "ai-product", "agent-mcp", "dev-tool", "oss"] as const).map(
            (cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled, 720);
                    setFilter(cat);
                  }}
                  className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)] font-semibold"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {tFilters(cat)}
                </button>
              );
            },
          )}
        </div>

        {/* Responsive Visual Card Grid */}
        <div
          className={`p-5 sm:p-7 grid gap-4 ${
            style === "kinetic"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {visibleProjects.map((project, idx) => (
            <SpotlightCard
              key={project.id}
              project={project}
              locale={locale}
              liveLabel={tSec("live")}
              sourceLabel={tSec("source")}
              large={style !== "kinetic" && idx < 2}
            />
          ))}
        </div>
      </section>

      {style !== "kinetic" && <HatchDivider />}

      {/* =========================================================
          FIG_003 · INTERACTIVE GEEK TERMINAL
         ========================================================= */}
      <section
        id="terminal"
        className={
          style === "kinetic"
            ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
            : ""
        }
      >
        <SectionHeader
          fig="FIG_003"
          title={tSec("fig003")}
          right={
            <span className="inline-flex items-center gap-1 text-[var(--fg-muted)]">
              <Terminal className="size-3" /> TRY: whoami / wireframe / style 2
            </span>
          }
        />
        <div className="p-5 sm:p-7">
          <GeekTerminal
            locale={locale}
            welcome={tTerm("welcome")}
            placeholder={tTerm("placeholder")}
          />
        </div>
      </section>

      {style !== "kinetic" && <HatchDivider />}

      {/* =========================================================
          FIG_004 · ENGINEERING EVOLUTION TIMELINE
         ========================================================= */}
      <section
        className={
          style === "kinetic"
            ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
            : ""
        }
      >
        <SectionHeader fig="FIG_004" title={tSec("fig004")} />
        <div className="divide-y divide-[var(--border)]">
          {TIMELINE.map((era) => (
            <div
              key={era.period}
              className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              <div className="md:col-span-3 space-y-1.5">
                <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {era.period}
                </div>
                <span className="inline-block font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--fg-muted)]">
                  {era.badge[locale]}
                </span>
              </div>
              <div className="md:col-span-9 space-y-2.5">
                <h3 className="text-base font-semibold tracking-tight text-[var(--fg)]">
                  {era.title[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                  {era.summary[locale]}
                </p>
                <ul className="space-y-1.5 pt-1">
                  {era.highlights.map((h) => (
                    <li
                      key={h.en}
                      className="flex items-start gap-2 text-[13px] text-[var(--fg-muted)]"
                    >
                      <Sparkles className="size-3.5 text-[var(--accent)] shrink-0 mt-1" />
                      <span>{h[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {style !== "kinetic" && <HatchDivider />}

      {/* =========================================================
          FIG_005 · OPEN-SOURCE LEDGER (WITH LANGUAGE BARS)
         ========================================================= */}
      <section
        id="oss"
        className={
          style === "kinetic"
            ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
            : ""
        }
      >
        <SectionHeader
          fig="FIG_005"
          title={tSec("fig005")}
          right={
            <a
              href="https://github.com/hellokaton?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
            >
              github.com/hellokaton ↗
            </a>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[var(--border)]">
          {OSS_LEDGER.map((repo) => (
            <a
              key={repo.fullName}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTick(soundEnabled, 740)}
              className="group bg-[var(--bg)] hover:bg-[var(--surface)] p-5 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                    {repo.fullName}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[var(--fg)]">
                    ★ {repo.stars.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
                  {repo.summary[locale]}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-[var(--surface-subtle)]">
                  {repo.languages.map((lang) => (
                    <span
                      key={lang.name}
                      style={{
                        width: `${lang.pct}%`,
                        backgroundColor: lang.color,
                      }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--fg-dim)]">
                  <div className="flex items-center gap-3">
                    {repo.languages.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1"
                      >
                        <span
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        {lang.name} {lang.pct}%
                      </span>
                    ))}
                  </div>
                  <span>{repo.era}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {style !== "kinetic" && <HatchDivider />}

      {/* =========================================================
          FIG_006 · CONNECT & AGENT-NATIVE ENDPOINTS
         ========================================================= */}
      <section
        id="contact"
        className={
          style === "kinetic"
            ? "rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
            : ""
        }
      >
        <SectionHeader fig="FIG_006" title={tSec("fig006")} />

        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[var(--border)]">
          <div className="md:col-span-7 p-5 sm:p-7 md:border-r border-[var(--border)] space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--fg)]">
              {tContact("title")}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              {tContact("subtitle")}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--cta-bg)] text-[var(--cta-fg)] px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <Mail className="size-3.5" />
                {tContact("emailAction")}
              </a>
              <a
                href="https://x.com/hellokaton"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
              >
                {tContact("xAction")} ↗
              </a>
            </div>
          </div>

          <div className="md:col-span-5 p-5 sm:p-7 bg-[var(--surface)]/60 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                <FileCode2 className="size-3.5" />
                {tContact("agentCardTitle")}
              </div>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {tContact("agentCardDesc")}
              </p>
            </div>

            <div className="space-y-2 font-mono text-[11px]">
              <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                <code className="text-[var(--fg)] truncate">
                  curl -s https://hellokaton.me/llms.txt
                </code>
                <button
                  type="button"
                  onClick={handleCopyLlms}
                  className="ml-2 text-[var(--fg-muted)] hover:text-[var(--accent)] cursor-pointer shrink-0"
                  aria-label="Copy curl command"
                >
                  {copied ? (
                    <Check className="size-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              </div>
              <div className="flex flex-wrap gap-3 text-[10.5px] text-[var(--fg-dim)]">
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--fg)] underline underline-offset-4"
                >
                  /llms.txt
                </a>
                <a
                  href="/llms-full.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--fg)] underline underline-offset-4"
                >
                  /llms-full.txt
                </a>
                <a
                  href={`/${locale}.md`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--fg)] underline underline-offset-4"
                >
                  /{locale}.md
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-[var(--border)] border-b border-[var(--border)]">
          {PROFILE.socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target={s.url.startsWith("http") ? "_blank" : undefined}
              rel={s.url.startsWith("http") ? "noopener noreferrer" : undefined}
              onClick={() => playTick(soundEnabled, 660)}
              className="group p-4 hover:bg-[var(--surface)] transition-colors flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between text-xs font-medium text-[var(--fg)] group-hover:text-[var(--accent)]">
                <span>{s.label}</span>
                <ArrowUpRight className="size-3 text-[var(--fg-dim)] group-hover:text-[var(--accent)]" />
              </div>
              <div className="font-mono text-[10.5px] text-[var(--fg-dim)] truncate">
                {s.metric}
              </div>
            </a>
          ))}
        </div>

        {/* Architectural Footer */}
        <footer className="px-5 sm:px-7 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[var(--fg-dim)]">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle}).{" "}
            {tContact("rights")}
          </div>
          <div className="flex items-center gap-4">
            <a href="/llms.txt" className="hover:text-[var(--fg)]">
              llms.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-[var(--fg)]">
              sitemap.xml
            </a>
            <a
              href="https://github.com/hellokaton/hellokaton.me"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--fg)]"
            >
              source ↗
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}
