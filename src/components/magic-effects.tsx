"use client";

import { motion } from "motion/react";

/**
 * MagicUI-inspired Animated Architectural Grid Pattern for Hero backdrop.
 * Crisp SVG hairline grid + softly pulsing illuminated cells + radial vignette mask.
 */
const HIGHLIGHT_CELLS = [
  { x: 2, y: 1, d: 0 },
  { x: 5, y: 2, d: 0.8 },
  { x: 9, y: 1, d: 1.5 },
  { x: 13, y: 3, d: 0.4 },
  { x: 16, y: 2, d: 1.9 },
  { x: 4, y: 5, d: 1.1 },
  { x: 11, y: 5, d: 2.3 },
  { x: 18, y: 4, d: 0.7 },
  { x: 7, y: 3, d: 1.7 },
  { x: 15, y: 6, d: 1.3 },
];

export function AnimatedGridBackdrop({
  edition,
}: {
  edition: "obsidian" | "solaris" | "blueprint";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Edition-specific optical ambient light */}
      {edition === "obsidian" && (
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px]"
          style={{
            background:
              "radial-gradient(ellipse 62% 55% at 50% 0%, var(--accent-soft), transparent 72%)",
          }}
        />
      )}

      {edition === "solaris" && (
        <>
          <div
            className="absolute -bottom-28 right-[-8%] w-[780px] h-[420px]"
            style={{
              background:
                "radial-gradient(ellipse 60% 58% at 65% 65%, var(--accent-soft), transparent 72%)",
            }}
          />
          <div
            className="absolute top-0 inset-x-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 10%, var(--accent) 50%, transparent 90%)",
              opacity: 0.45,
            }}
          />
        </>
      )}

      {edition === "blueprint" && (
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "radial-gradient(var(--dot-color) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 75% 70% at 50% 40%, black 35%, transparent 90%)",
          }}
        />
      )}

      {/* Architectural SVG Hairline Grid + Animated Highlight Cells */}
      <svg
        className="absolute inset-0 size-full"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 78% at 52% 42%, black 25%, transparent 92%)",
        }}
      >
        <defs>
          <pattern
            id={`hk-grid-${edition}`}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 44 0 L 0 0 0 44"
              fill="none"
              stroke="var(--grid-line)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#hk-grid-${edition})`} />

        {edition !== "blueprint" &&
          HIGHLIGHT_CELLS.map((cell) => (
            <motion.rect
              key={`${cell.x}-${cell.y}`}
              x={cell.x * 44 + 1}
              y={cell.y * 44 + 1}
              width="42"
              height="42"
              fill="var(--accent)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.14, 0] }}
              transition={{
                duration: 4.2,
                delay: cell.d,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 1.8,
                ease: "easeInOut",
              }}
            />
          ))}
      </svg>

      {/* Blueprint edition corner architectural crosshairs */}
      {edition === "blueprint" && (
        <>
          <span className="absolute top-3 left-3 font-mono text-xs text-[var(--fg-subtle)] opacity-60">
            + 00.00
          </span>
          <span className="absolute top-3 right-3 font-mono text-xs text-[var(--fg-subtle)] opacity-60">
            1060PX +
          </span>
        </>
      )}
    </div>
  );
}

const STACK_ITEMS = [
  "Astro 7",
  "TypeScript",
  "Three.js PBR",
  "Claude Code",
  "Codex",
  "Agent Skills",
  "MCP Protocol",
  "Next.js",
  "Go CLI",
  "Java · Netty",
  "Tailwind v4",
  "Playwright Verify",
];

/** MagicUI-inspired seamless monochrome stack marquee */
export function StackMarquee() {
  return (
    <section
      aria-label="Engineering Stack"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]/55 py-3"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <div className="flex w-max animate-marquee gap-8 font-mono text-xs text-[var(--fg-subtle)]">
        {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 shrink-0"
          >
            <span className="size-1 rounded-full bg-[var(--accent)] opacity-75" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
