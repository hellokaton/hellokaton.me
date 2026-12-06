"use client";

import { ArrowUpRight, Play, Terminal } from "lucide-react";
import Image from "next/image";
import { type MouseEvent, useState } from "react";
import { GithubIcon } from "@/components/brand-icons";
import { useVisualStyle } from "@/components/style-provider";
import type { ProjectItem } from "@/data/profile";
import { playTick } from "@/lib/sound";

interface SpotlightCardProps {
  project: ProjectItem;
  locale: "en" | "zh";
  liveLabel: string;
  sourceLabel: string;
  large?: boolean;
}

function BespokeVisual({ type }: { type: ProjectItem["visualType"] }) {
  if (type === "artifox") {
    return (
      <div className="relative h-full w-full bg-[#0b0d14] text-white p-4 flex flex-col justify-between overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(212,168,88,0.35), transparent 55%), radial-gradient(circle at 20% 85%, rgba(123,140,255,0.28), transparent 55%)",
          }}
        />
        <div className="relative flex items-center justify-between font-mono text-[10px] text-zinc-400">
          <span className="flex items-center gap-1.5 text-zinc-100 font-semibold">
            <span className="size-2 rounded-full bg-emerald-400" />
            ARTIFOX STUDIO // V2
          </span>
          <span className="px-1.5 py-0.5 rounded border border-zinc-700/80 bg-zinc-900/80">
            IMG + VIDEO
          </span>
        </div>
        <div className="relative grid grid-cols-3 gap-2 my-2">
          <div className="h-14 rounded-md border border-zinc-700/70 bg-gradient-to-br from-amber-500/20 via-zinc-900 to-zinc-950 p-2 flex flex-col justify-end">
            <span className="font-mono text-[9px] text-amber-300">
              PORTRAIT
            </span>
          </div>
          <div className="h-14 rounded-md border border-zinc-700/70 bg-gradient-to-br from-indigo-500/25 via-zinc-900 to-zinc-950 p-2 flex flex-col justify-end">
            <span className="font-mono text-[9px] text-indigo-300">MOTION</span>
          </div>
          <div className="h-14 rounded-md border border-zinc-700/70 bg-gradient-to-br from-rose-500/20 via-zinc-900 to-zinc-950 p-2 flex flex-col justify-end">
            <span className="font-mono text-[9px] text-rose-300">SOCIAL</span>
          </div>
        </div>
        <div className="relative flex items-center justify-between font-mono text-[10px] text-zinc-400 border-t border-zinc-800 pt-2">
          <span>artifox.app</span>
          <span className="text-zinc-200">PG18 · Redis8 · Workers</span>
        </div>
      </div>
    );
  }

  if (type === "mcp") {
    return (
      <div className="relative h-full w-full bg-[#0a0c12] text-zinc-100 p-4 font-mono text-[11px] flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] text-zinc-500">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Terminal className="size-3" /> mcp://unsplash-server
          </span>
          <span>240★ · PYTHON</span>
        </div>
        <div className="space-y-1.5 text-[10.5px] leading-relaxed text-zinc-300">
          <div>
            <span className="text-indigo-400">tool</span>{" "}
            <span className="text-amber-300">search_photos</span>(
            <span className="text-emerald-300">&quot;tokyo night&quot;</span>)
          </div>
          <div className="text-zinc-500">
            → 10 curated results · 142ms · structured JSON
          </div>
          <div className="flex gap-1.5 pt-1">
            <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] text-zinc-400">
              Claude Code
            </span>
            <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] text-zinc-400">
              Cursor
            </span>
            <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] text-zinc-400">
              Codex
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "cli") {
    return (
      <div className="relative h-full w-full bg-[#0a0c12] text-zinc-100 p-4 font-mono text-[11px] flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] text-zinc-500">
          <span className="text-sky-400">$ just-icon generate</span>
          <span>144★ · GO</span>
        </div>
        <div className="space-y-1 text-[10.5px] text-zinc-300">
          <div>
            <span className="text-emerald-400">✓</span> prompt: &quot;minimal
            geometric fox, monochrome&quot;
          </div>
          <div className="text-zinc-500">
            → exported 16 / 32 / 180 / 512px + favicon.ico
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#0b0d14] text-zinc-100 p-4 font-mono text-[11px] flex flex-col justify-between">
      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span className="text-amber-400 font-semibold">lets-blade/blade</span>
        <span>5,866★ · NETTY</span>
      </div>
      <div className="text-[10.5px] text-zinc-300 leading-relaxed">
        <div>
          <span className="text-indigo-400">Blade</span>.of().get(
          <span className="text-emerald-300">&quot;/&quot;</span>, ctx →
          ctx.text(<span className="text-amber-300">&quot;Fast&quot;</span>
          )).start();
        </div>
      </div>
    </div>
  );
}

export function SpotlightCard({
  project,
  locale,
  liveLabel,
  sourceLabel,
  large = false,
}: SpotlightCardProps) {
  const { soundEnabled } = useVisualStyle();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py, active: true });
    setTilt({
      rx: ((py - 50) / 50) * -2.2,
      ry: ((px - 50) / 50) * 2.2,
    });
  };

  const onLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  const primaryHref = project.liveUrl || project.repoUrl || "#";

  return (
    <article
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: spot.active
          ? "transform 80ms ease-out"
          : "transform 300ms ease-out",
      }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 sm:p-4 hover:border-[var(--border-strong)]"
    >
      {/* Dynamic cursor spotlight sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, var(--accent-soft), transparent 72%)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-3">
        {/* Visual Media Frame */}
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playTick(soundEnabled, 780)}
          className={`relative block w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[#0a0c12] ${large ? "aspect-[16/9.5]" : "aspect-[16/10]"}`}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes={
                large
                  ? "(max-width: 768px) 100vw, 560px"
                  : "(max-width: 768px) 100vw, 420px"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : project.video ? (
            <div className="relative h-full w-full">
              <video
                src={project.video}
                muted
                loop
                playsInline
                autoPlay
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white border border-white/15">
                <Play className="size-2.5 fill-current" /> DEMO
              </span>
            </div>
          ) : (
            <BespokeVisual type={project.visualType} />
          )}

          {/* Metric pill */}
          <span className="absolute top-2.5 right-2.5 rounded-full border border-white/15 bg-black/75 backdrop-blur-md px-2.5 py-0.5 font-mono text-[10px] text-zinc-100">
            {project.metric}
          </span>
        </a>

        {/* Title & Copy */}
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </h3>
              <p className="text-xs text-[var(--fg-dim)]">
                {project.subtitle[locale]}
              </p>
            </div>
            <span className="font-mono text-[10px] text-[var(--fg-dim)] shrink-0 pt-0.5">
              {project.year}
            </span>
          </div>

          <p className="text-[12.5px] leading-relaxed text-[var(--fg-muted)] line-clamp-3">
            {project.description[locale]}
          </p>
        </div>
      </div>

      {/* Footer Stack & Links */}
      <div className="relative z-10 mt-4 pt-3 border-t border-[var(--border)]/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--fg-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTick(soundEnabled, 640)}
              className="inline-flex items-center gap-1 text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              <GithubIcon className="size-3.5" />
              <span>{sourceLabel}</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTick(soundEnabled, 820)}
              className="inline-flex items-center gap-0.5 font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
            >
              <span>{liveLabel}</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
