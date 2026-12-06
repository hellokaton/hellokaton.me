"use client";

import { motion } from "motion/react";
import { EASE_EXPO } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { WorldDevTool } from "@/components/worlds/world-devtool";
import { WorldFramed } from "@/components/worlds/world-framed";
import { WorldMinimalist } from "@/components/worlds/world-minimalist";
import type { GithubTelemetry } from "@/lib/github";

interface HomeViewProps {
  locale: "en" | "zh";
  telemetry: GithubTelemetry;
}

export function HomeView({ locale, telemetry }: HomeViewProps) {
  const { world } = useVisualWorld();

  return (
    <motion.div
      key={world}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: EASE_EXPO }}
    >
      {world === "framed" ? (
        <WorldFramed locale={locale} telemetry={telemetry} />
      ) : world === "devtool" ? (
        <WorldDevTool locale={locale} telemetry={telemetry} />
      ) : (
        <WorldMinimalist locale={locale} telemetry={telemetry} />
      )}
    </motion.div>
  );
}
