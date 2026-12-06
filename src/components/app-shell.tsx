"use client";

import { AgentMarkdownView } from "@/components/agent-markdown-view";
import { CommandMenu } from "@/components/command-menu";
import { FloatingDock } from "@/components/floating-dock";
import { MotionProvider } from "@/components/motion-primitives";
import { StyleProvider, useVisualWorld } from "@/components/style-provider";
import { WorldApex } from "@/components/worlds/world-apex";
import { WorldAtelier } from "@/components/worlds/world-atelier";
import { WorldGallery } from "@/components/worlds/world-gallery";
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

  if (world === "gallery") {
    return <WorldGallery locale={locale} telemetry={telemetry} />;
  }

  if (world === "atelier") {
    return <WorldAtelier locale={locale} telemetry={telemetry} />;
  }

  return <WorldApex locale={locale} telemetry={telemetry} />;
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
