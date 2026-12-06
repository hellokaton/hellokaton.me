"use client";

import {
  AstroIcon,
  ClaudeIcon,
  GitHubIcon,
  McpIcon,
  ThreeIcon,
  TypeScriptIcon,
} from "@/components/icons";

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
      aria-label="Core engineering stack"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]/50 py-3"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="animate-marquee gap-8 pr-8">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 shrink-0">
            {STACK_ITEMS.map(({ label, icon: Icon }) => (
              <span
                key={`${dup}-${label}`}
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg-muted)] whitespace-nowrap"
              >
                <Icon className="size-3.5 text-[var(--accent)] shrink-0" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
