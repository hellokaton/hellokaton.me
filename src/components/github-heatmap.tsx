"use client";

import {
  Activity,
  Flame,
  GitCommitHorizontal,
  Star,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { MetricNumber } from "@/components/motion-primitives";
import type { ContributionDay, GithubTelemetry } from "@/lib/github";

interface GithubHeatmapProps {
  locale: "zh" | "en";
  telemetry: GithubTelemetry;
}

const LEVEL_VARS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--heat-0)",
  1: "var(--heat-1)",
  2: "var(--heat-2)",
  3: "var(--heat-3)",
  4: "var(--heat-4)",
};

/**
 * Interactive 52-Week GitHub Contribution Heatmap with Peak-Burst Highlighter & Live Day Inspector.
 */
export function GithubHeatmap({ locale, telemetry }: GithubHeatmapProps) {
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [peaksOnly, setPeaksOnly] = useState(false);
  const zh = locale === "zh";

  const weeks = useMemo(() => {
    const days = telemetry.days.slice(-364);
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7));
    }
    return cols;
  }, [telemetry.days]);

  const starsK = `${(telemetry.totalStars / 1000).toFixed(1)}K+`;
  const commitsFull = telemetry.contributions12m.toLocaleString();

  return (
    <section id="telemetry" className="border-b border-[var(--border)]">
      {/* Top 3-Column Verified Metric Band */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)] border-b border-[var(--border)]">
        {[
          {
            icon: (
              <Star
                className="size-4 text-[var(--accent)]"
                strokeWidth={1.75}
              />
            ),
            val: starsK,
            label: zh ? "GitHub 累计开源 Stars" : "Cumulative GitHub Stars",
          },
          {
            icon: (
              <GitCommitHorizontal
                className="size-4 text-[var(--accent)]"
                strokeWidth={1.75}
              />
            ),
            val: commitsFull,
            label: zh ? "近 12 个月工程提交" : "12-Month Contributions",
          },
          {
            icon: (
              <Users
                className="size-4 text-[var(--accent)]"
                strokeWidth={1.75}
              />
            ),
            val: "46K+",
            label: zh ? "X · YouTube · 小红书" : "X · YouTube · XHS Reach",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="px-6 py-6 flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)]">
                <MetricNumber value={stat.val} />
              </div>
              <div className="font-mono text-xs text-[var(--fg-subtle)]">
                {stat.label}
              </div>
            </div>
            <span className="size-9 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] inline-flex items-center justify-center shrink-0">
              {stat.icon}
            </span>
          </div>
        ))}
      </div>

      {/* Interactive 52-Week Heatmap Canvas */}
      <div className="px-5 sm:px-9 py-6 bg-[var(--surface)]/55 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="inline-flex items-center gap-2 font-mono text-[var(--fg)]">
            <Activity
              className="size-3.5 text-[var(--accent)]"
              strokeWidth={1.8}
            />
            <span>
              {hovered
                ? zh
                  ? `${hovered.date} · ${hovered.count} 次贡献`
                  : `${hovered.date} · ${hovered.count} contributions`
                : zh
                  ? "过去 52 周真实贡献热力图 · 悬停查看单日"
                  : "52-Week Contribution Graph · Hover any day"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPeaksOnly((v) => !v)}
              aria-pressed={peaksOnly}
              className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[6px] border font-mono text-xs active:scale-[0.97] transition-colors cursor-pointer ${
                peaksOnly
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              <Flame className="size-3" strokeWidth={1.8} />
              <span>{zh ? "高产爆发日" : "Peak Bursts"}</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-[var(--fg-subtle)]">
              <span>{zh ? "少" : "Less"}</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  className="size-2.5 rounded-[2px] inline-block border border-[var(--border)]"
                  style={{ backgroundColor: LEVEL_VARS[lvl] }}
                />
              ))}
              <span>{zh ? "多" : "More"}</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <div
            role="img"
            aria-label="52-week GitHub contribution heatmap"
            className="grid gap-[3px] min-w-[640px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {weeks.map((week, wIdx) => (
              <div
                key={week[0]?.date ?? wIdx}
                className="grid grid-rows-7 gap-[3px]"
              >
                {week.map((day) => {
                  const dimmed = peaksOnly && day.level < 3;
                  return (
                    <button
                      key={day.date}
                      type="button"
                      aria-label={`${day.date}: ${day.count} contributions`}
                      onMouseEnter={() => setHovered(day)}
                      onFocus={() => setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      className="aspect-square w-full rounded-[2px] transition-all duration-200 hover:scale-125 focus-visible:scale-125 cursor-pointer"
                      style={{
                        backgroundColor: LEVEL_VARS[day.level],
                        opacity: dimmed ? 0.18 : 1,
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
