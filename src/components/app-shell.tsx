"use client";

import { motion } from "motion/react";
import { AgentMarkdownView } from "@/components/agent-markdown-view";
import { CommandMenu } from "@/components/command-menu";
import { FloatingDock } from "@/components/floating-dock";
import { EASE_OUT, MotionProvider } from "@/components/motion-primitives";
import { StyleProvider, useVisualWorld } from "@/components/style-provider";
import { WorldDevTool } from "@/components/worlds/world-devtool";
import { WorldFramed } from "@/components/worlds/world-framed";
import { WorldMinimalist } from "@/components/worlds/world-minimalist";
import type { GithubTelemetry } from "@/lib/github";

interface AppShellProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

function ActiveWorld({ locale, telemetry }: AppShellProps) {
  const { world, agentMode, hydrated } = useVisualWorld();

  if (!hydrated) {
    return <div className="min-h-dvh bg-[var(--bg)]" />;
  }

  if (agentMode) {
    return <AgentMarkdownView locale={locale} />;
  }

  return (
    <motion.div
      key={world}
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
    >
      {world === "minimalist" ? (
        <WorldMinimalist locale={locale} telemetry={telemetry} />
      ) : world === "framed" ? (
        <WorldFramed locale={locale} telemetry={telemetry} />
      ) : (
        <WorldDevTool locale={locale} telemetry={telemetry} />
      )}
    </motion.div>
  );
}

export function HomeApp({ locale, telemetry }: AppShellProps) {
  return (
    <MotionProvider>
      <StyleProvider>
        <main>
          <ActiveWorld locale={locale} telemetry={telemetry} />
        </main>
        <FloatingDock locale={locale} />
        <CommandMenu locale={locale} />
      </StyleProvider>
    </MotionProvider>
  );
}
