"use client";

import { useState } from "react";
import type { ContributionDay } from "@/lib/github";

interface ContributionGraphProps {
  days: ContributionDay[];
  totalLabel: string;
  lessLabel: string;
  moreLabel: string;
  live: boolean;
}

export function ContributionGraph({
  days,
  totalLabel,
  lessLabel,
  moreLabel,
  live,
}: ContributionGraphProps) {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  // Organize into 52 columns x 7 rows
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const levelClasses: Record<0 | 1 | 2 | 3 | 4, string> = {
    0: "bg-[var(--surface-subtle)] border border-[var(--border)]/60",
    1: "bg-[var(--fg)]/18",
    2: "bg-[var(--fg)]/42",
    3: "bg-[var(--fg)]/70",
    4: "bg-[var(--accent)]",
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="font-mono text-[var(--fg)] font-semibold">
          {hovered ? (
            <span>
              {hovered.date} ·{" "}
              <span className="text-[var(--accent)]">
                {hovered.count} contributions
              </span>
            </span>
          ) : (
            <span>{totalLabel}</span>
          )}
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[var(--fg-dim)]">
          <span className="inline-flex items-center gap-1.5 mr-2">
            <span
              className={`inline-block size-1.5 rounded-full ${live ? "bg-emerald-500" : "bg-[var(--accent)]"}`}
            />
            {live ? "GITHUB LIVE" : "VERIFIED SNAPSHOT"}
          </span>
          <span>{lessLabel}</span>
          {([0, 1, 2, 3, 4] as const).map((lv) => (
            <span
              key={lv}
              className={`inline-block size-2.5 rounded-[2px] ${levelClasses[lv]}`}
            />
          ))}
          <span>{moreLabel}</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="grid grid-flow-col auto-cols-[minmax(9px,1fr)] gap-[3px] min-w-[560px]">
          {weeks.map((week, wIdx) => (
            <div
              key={week[0]?.date ?? wIdx}
              className="grid grid-rows-7 gap-[3px]"
            >
              {week.map((day) => (
                <div
                  key={day.date}
                  onMouseEnter={() => setHovered(day)}
                  onMouseLeave={() => setHovered(null)}
                  className={`aspect-square rounded-[2px] transition-transform duration-100 hover:scale-125 ${levelClasses[day.level]}`}
                  title={`${day.date}: ${day.count}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
