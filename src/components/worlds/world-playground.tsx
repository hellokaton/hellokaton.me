"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Volume2,
  VolumeX,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useVisualWorld } from "@/components/style-provider";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import type { GithubTelemetry } from "@/lib/github";
import { playChime, playTick } from "@/lib/sound";

interface WorldProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

const SPECIMENS = [
  {
    id: "y2k-dark",
    tabZh: "2008 暗夜皮肤",
    tabEn: "2008 Netcafé",
    title: "Y2K Agent Themes",
    captionZh: "给 2026 AI 编程工具换上 2008 QQ 空间皮肤",
    captionEn: "2008 Chinese netcafé skins for 2026 coding agents",
    image: "/images/y2k_themes_hero.webp",
    href: "https://y2k-agent-themes.hellokaton.me",
  },
  {
    id: "copycat",
    tabZh: "一句造游戏",
    tabEn: "1-Prompt Game",
    title: "game-copycat",
    captionZh: "一句 Prompt 自动生成可证明关卡 + 浏览器实玩验收",
    captionEn: "One prompt → provable playable web game + verify",
    image: "/images/game_copycat_pourlab.png",
    href: "https://github.com/hellokaton/game-copycat",
  },
  {
    id: "icons",
    tabZh: "AI 图标工坊",
    tabEn: "AI Icon CLI",
    title: "just-icon",
    captionZh: "Go 命令行终端直出高清应用图标资产（144★）",
    captionEn: "Go CLI generating tactile multi-res app icons (144★)",
    image: "/images/justicon_camera.png",
    href: "https://github.com/hellokaton/just-icon",
  },
  {
    id: "ranking",
    tabZh: "真实开发者榜",
    tabEn: "China Ranking",
    title: "China GitHub Ranking",
    captionZh: "区分真开发者与 Markdown 工程师，每日自动构建（312★）",
    captionEn: "Separating real builders from Markdown engineers (312★)",
    image: "/images/ranking_hero.png",
    href: "https://china-ranking.vercel.app",
  },
] as const;

export function WorldPlayground({ locale, telemetry }: WorldProps) {
  const tHero = useTranslations("hero");
  const tSec = useTranslations("sections");
  const tBeliefs = useTranslations("beliefs");
  const { soundEnabled, setSoundEnabled } = useVisualWorld();

  const [specIdx, setSpecIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const specimen = SPECIMENS[specIdx];
  const beliefs = [0, 1, 2].map((i) => ({
    title: tBeliefs(`${i}.title`),
    body: tBeliefs(`${i}.body`),
  }));

  const gallery = PROJECTS.filter((p) =>
    [
      "namesage",
      "yingshu",
      "bioify",
      "text-polish",
      "unsplash-mcp-server",
    ].includes(p.id),
  );

  const copyLlms = () => {
    navigator.clipboard
      ?.writeText(`curl -s ${PROFILE.url}/llms.txt`)
      .catch(() => {});
    playChime(soundEnabled);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      {/* Tactile Maker Split Hero: Manifesto + Interactive Artifact Specimen Deck */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center border-b border-[var(--border)]">
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src={PROFILE.avatar}
                alt={PROFILE.name}
                width={48}
                height={48}
                priority
                className="size-12 rounded-xl object-cover border border-[var(--border-strong)]"
              />
              <div>
                <div className="font-hardware font-bold text-base text-[var(--fg)]">
                  {PROFILE.name} (@{PROFILE.handle})
                </div>
                <div className="text-xs text-[var(--fg-muted)]">
                  {tHero("chinaOrigin")} · {tHero("starsNote")}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playChime(true);
              }}
              aria-label={
                soundEnabled ? "Mute tactile sound" : "Enable tactile sound"
              }
              className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="size-4 text-[var(--accent)]" />
              ) : (
                <VolumeX className="size-4 text-[var(--fg-muted)]" />
              )}
              <span>{locale === "zh" ? "按键音" : "Sound"}</span>
            </button>
          </div>

          <h1 className="font-hardware text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[var(--fg)]">
            {tHero("manifestoPlayground")}
          </h1>

          <p className="text-base leading-[1.7] text-[var(--fg-muted)] max-w-[58ch]">
            {tHero("intro")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/projects"
              onClick={() => playTick(soundEnabled, 780)}
              className="inline-flex items-center gap-2 min-h-[44px] rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              {tHero("primaryCta")}
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="https://artifox.app"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTick(soundEnabled, 720)}
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              Artifox <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        {/* Interactive Hardware Specimen Switcher (Teenage Engineering tactile feel) */}
        <div className="lg:col-span-6 space-y-3">
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 sm:p-4 space-y-3">
            <a
              href={specimen.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#111216]"
            >
              <Image
                key={specimen.image}
                src={specimen.image}
                alt={specimen.title}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </a>

            <div className="flex items-center justify-between gap-3 px-1">
              <div>
                <div className="font-hardware font-bold text-base text-[var(--fg)]">
                  {specimen.title}
                </div>
                <p className="text-xs text-[var(--fg-muted)]">
                  {locale === "zh" ? specimen.captionZh : specimen.captionEn}
                </p>
              </div>
              <a
                href={specimen.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 inline-flex items-center gap-1 rounded-lg bg-[var(--surface-alt)] text-xs font-semibold text-[var(--fg)] hover:text-[var(--accent)] shrink-0"
              >
                {tSec("openLive")} <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Interactive Artifact Deck"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            {SPECIMENS.map((item, idx) => {
              const active = idx === specIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playTick(soundEnabled, 660 + idx * 55);
                    setSpecIdx(idx);
                  }}
                  className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                      : "bg-[var(--surface)] text-[var(--fg)] border-[var(--border-strong)] hover:border-[var(--accent)]"
                  }`}
                >
                  {locale === "zh" ? item.tabZh : item.tabEn}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Product Highlight (Artifox) + Visual Gallery */}
      <section
        id="work"
        className="py-16 sm:py-24 border-b border-[var(--border)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <h2 className="font-hardware text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--fg)]">
              {tSec("selectedWork")}
            </h2>
            <p className="text-base text-[var(--fg-muted)]">
              {tSec("selectedWorkSub")}
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[var(--accent)] hover:underline underline-offset-4"
          >
            {tSec("viewAll", { count: PROJECTS.length })}
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {/* Clean Tactile Gallery Grid — 1-level surface, ZERO nested cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Artifox Honest Typographic Flagship Tile */}
          <a
            href="https://artifox.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-[var(--cta-bg)] text-[var(--cta-fg)] p-7 flex flex-col justify-between min-h-[300px] hover:opacity-95 transition-opacity"
          >
            <div className="flex items-center justify-between text-xs opacity-75">
              <span>2025–2026 · SaaS</span>
              <ArrowUpRight className="size-5" />
            </div>
            <div className="space-y-3 my-6">
              <h3 className="font-hardware text-3xl font-bold tracking-tight">
                Artifox
              </h3>
              <p className="text-sm leading-relaxed opacity-85">
                {PROJECTS[2].description[locale]}
              </p>
            </div>
            <div className="font-mono text-xs opacity-75">artifox.app</div>
          </a>

          {gallery.map((p) => (
            <a
              key={p.id}
              href={p.liveUrl || p.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] overflow-hidden flex flex-col justify-between hover:border-[var(--accent)] transition-colors"
            >
              <div className="relative aspect-[16/10] w-full bg-[var(--surface-alt)] overflow-hidden">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-hardware text-lg font-bold text-[var(--fg)] group-hover:text-[var(--accent)]">
                      {p.title}
                    </h3>
                    <span className="text-xs text-[var(--fg-muted)] tabular shrink-0">
                      {p.metric}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--fg-muted)] mt-1.5 leading-relaxed line-clamp-2">
                    {p.description[locale]}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* How I Build + Open-Source Lineage */}
      <section className="py-16 sm:py-24 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <h2 className="font-hardware text-3xl font-bold tracking-[-0.02em] text-[var(--fg)]">
            {tSec("beliefs")}
          </h2>
          <div className="space-y-6">
            {beliefs.map((b) => (
              <div key={b.title} className="space-y-1.5">
                <h3 className="text-base font-bold text-[var(--fg)]">
                  {b.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                  {b.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div id="oss" className="lg:col-span-7 space-y-6">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-hardware text-3xl font-bold tracking-[-0.02em] text-[var(--fg)]">
              {tSec("openSource")}
            </h2>
            <span className="font-mono tabular text-sm font-semibold text-[var(--accent)]">
              {telemetry.totalStars.toLocaleString()}+ ★
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {OSS_LEDGER.slice(0, 6).map((repo) => (
              <a
                key={repo.fullName}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-4 hover:text-[var(--accent)] transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-hardware text-base font-bold text-[var(--fg)] group-hover:text-[var(--accent)] truncate">
                    {repo.fullName}
                  </div>
                  <p className="text-sm text-[var(--fg-muted)] truncate mt-0.5">
                    {repo.summary[locale]}
                  </p>
                </div>
                <span className="font-mono tabular text-sm font-semibold text-[var(--fg)] shrink-0">
                  ★ {repo.stars.toLocaleString()}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Close */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-hardware text-3xl font-bold tracking-[-0.02em] text-[var(--fg)]">
              {tSec("connect")}
            </h2>
            <p className="text-base text-[var(--fg-muted)]">
              {tSec("connectSub")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 min-h-[44px] rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] px-5 py-2.5 text-sm font-semibold hover:opacity-90"
            >
              {PROFILE.email}
            </a>
            <a
              href="https://x.com/hellokaton"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--fg)] hover:border-[var(--accent)]"
            >
              X (@hellokaton) <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              onClick={copyLlms}
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-mono text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              {copied ? (
                <Check className="size-3.5 text-emerald-600" />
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
