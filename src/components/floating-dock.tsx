"use client";

import { Moon, Search, Sun, Terminal } from "lucide-react";
import { useVisualWorld } from "@/components/style-provider";

export function FloatingDock({ locale }: { locale: "zh" | "en" }) {
  const { theme, toggleTheme, setCmdkOpen, agentMode, toggleAgentMode } =
    useVisualWorld();

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-40 pb-[max(0.85rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-1 p-1 border border-[var(--border-strong)] bg-[var(--surface)]/95 backdrop-blur-md rounded-[6px] shadow-[0_14px_38px_-10px_rgba(0,0,0,0.48)]">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={theme === "dark" ? "Light (D)" : "Dark (D)"}
          className="h-9 sm:h-8 px-2.5 inline-flex items-center gap-1.5 rounded-[4px] text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.96] transition-colors cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="size-3.5" strokeWidth={1.7} />
          ) : (
            <Moon className="size-3.5" strokeWidth={1.7} />
          )}
          <span className="hidden sm:inline font-mono">
            {theme === "dark"
              ? locale === "zh"
                ? "浅色"
                : "Light"
              : locale === "zh"
                ? "深色"
                : "Dark"}
          </span>
        </button>

        <span
          aria-hidden="true"
          className="w-px h-4 bg-[var(--border-strong)] mx-0.5"
        />

        <button
          type="button"
          onClick={toggleAgentMode}
          aria-pressed={agentMode}
          aria-label="Toggle Agent Markdown View (M)"
          title={
            locale === "zh"
              ? "切换 Agent Markdown 视图 (M)"
              : "Agent Markdown View (M)"
          }
          className={`h-9 sm:h-8 px-2.5 inline-flex items-center gap-1 rounded-[4px] font-mono text-xs active:scale-[0.96] transition-colors cursor-pointer ${
            agentMode
              ? "bg-[var(--cta-bg)] text-[var(--cta-fg)]"
              : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)]"
          }`}
        >
          <Terminal className="size-3.5" strokeWidth={1.7} />
          <span>md</span>
        </button>

        <button
          type="button"
          onClick={() => setCmdkOpen(true)}
          aria-label="Search & Command Menu (⌘K)"
          title="⌘K"
          className="h-9 sm:h-8 px-2.5 inline-flex items-center gap-1 rounded-[4px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.96] transition-colors cursor-pointer"
        >
          <Search className="size-3.5" strokeWidth={1.7} />
          <span className="font-mono text-xs">⌘K</span>
        </button>
      </div>
    </div>
  );
}
