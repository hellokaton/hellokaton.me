"use client";

import { Command, Moon, Sun, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";

const WORLDS: { id: VisualWorld; zh: string; en: string }[] = [
  { id: "minimalist", zh: "极简志", en: "Minimalist" },
  { id: "framed", zh: "建筑线框", en: "Framed" },
  { id: "devtool", zh: "暗黑架构", en: "DevTool" },
];

/**
 * Whisper-quiet bottom preview dock (like Aceternity's own template preview bar)
 * so every world's top chrome stays 100% pure & un-sliced from y=0.
 */
export function FloatingDock({ locale }: { locale: "zh" | "en" }) {
  const { world, setWorld, theme, toggleTheme, setCmdkOpen, setAgentCardOpen } =
    useVisualWorld();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <div className="flex items-center gap-1 p-1 border border-[var(--border-strong)] bg-[var(--surface)]/92 backdrop-blur-xl rounded-[4px] shadow-[0_8px_30px_-8px_rgba(0,0,0,0.35)]">
        <div
          role="tablist"
          aria-label="Preview Style Switcher"
          className="flex items-center"
        >
          {WORLDS.map((w) => {
            const active = world === w.id;
            return (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setWorld(w.id)}
                className={`relative h-7 px-2.5 sm:px-3 text-[11px] font-medium rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? "text-[var(--cta-fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dock-active-world"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-[2px] bg-[var(--cta-bg)]"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {locale === "zh" ? w.zh : w.en}
                </span>
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="w-px h-4 bg-[var(--border-strong)] mx-0.5"
        />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={theme === "dark" ? "Light (D)" : "Dark (D)"}
          className="size-7 inline-flex items-center justify-center rounded-[2px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="size-3.5" strokeWidth={1.7} />
          ) : (
            <Moon className="size-3.5" strokeWidth={1.7} />
          )}
        </button>

        <button
          type="button"
          onClick={() => setAgentCardOpen(true)}
          aria-label="Agent Protocol /llms.txt"
          title="/llms.txt"
          className="size-7 inline-flex items-center justify-center rounded-[2px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
        >
          <Terminal className="size-3.5" strokeWidth={1.7} />
        </button>

        <button
          type="button"
          onClick={() => setCmdkOpen(true)}
          aria-label="Command Menu (⌘K)"
          title="⌘K"
          className="size-7 inline-flex items-center justify-center rounded-[2px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
        >
          <Command className="size-3.5" strokeWidth={1.7} />
        </button>
      </div>
    </div>
  );
}
