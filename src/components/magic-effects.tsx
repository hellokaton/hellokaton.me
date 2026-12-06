"use client";

import { motion } from "motion/react";
import {
  AstroIcon,
  ClaudeIcon,
  GitHubIcon,
  McpIcon,
  ThreeIcon,
  TypeScriptIcon,
} from "@/components/icons";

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

export function AnimatedGridBackdrop({ id = "apex" }: { id?: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[920px] h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 62% 55% at 50% 0%, var(--accent-soft), transparent 72%)",
        }}
      />

      <svg
        className="absolute inset-0 size-full"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 78% at 52% 42%, black 25%, transparent 92%)",
        }}
      >
        <defs>
          <pattern
            id={`hk-grid-${id}`}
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
        <rect width="100%" height="100%" fill={`url(#hk-grid-${id})`} />

        {HIGHLIGHT_CELLS.map((cell) => (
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
    </div>
  );
}

const STACK_ITEMS = [
  { label: "Astro 7", icon: AstroIcon },
  { label: "TypeScript", icon: TypeScriptIcon },
  { label: "Three.js PBR", icon: ThreeIcon },
  { label: "Claude Code", icon: ClaudeIcon },
  { label: "MCP Protocol", icon: McpIcon },
  { label: "Open Source 24k★", icon: GitHubIcon },
  { label: "Agent Skills", icon: ClaudeIcon },
  { label: "Tailwind v4", icon: AstroIcon },
];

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
      <div className="flex w-max animate-marquee gap-8 font-mono text-xs text-[var(--fg-muted)]">
        {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => {
          const Icon = item.icon;
          return (
            <span
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-2 shrink-0"
            >
              <Icon className="size-3.5 text-[var(--accent)] opacity-85" />
              <span>{item.label}</span>
            </span>
          );
        })}
      </div>
    </section>
  );
}
