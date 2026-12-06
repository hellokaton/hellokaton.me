"use client";

import { useVisualWorld } from "@/components/style-provider";
import { WorldCinema } from "@/components/worlds/world-cinema";
import { WorldPaper } from "@/components/worlds/world-paper";
import { WorldPlayground } from "@/components/worlds/world-playground";
import type { GithubTelemetry } from "@/lib/github";

interface HomeViewProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

export function HomeView({ locale, telemetry }: HomeViewProps) {
  const { world } = useVisualWorld();

  if (world === "cinema") {
    return <WorldCinema locale={locale} telemetry={telemetry} />;
  }
  if (world === "playground") {
    return <WorldPlayground locale={locale} telemetry={telemetry} />;
  }
  return <WorldPaper locale={locale} telemetry={telemetry} />;
}
