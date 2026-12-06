"use client";

import { ArrowLeft, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { SpotlightCard } from "@/components/spotlight-card";
import { useVisualStyle } from "@/components/style-provider";
import { PROJECTS, type ProjectCategory } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import { playTick } from "@/lib/sound";

export function ProjectsView({ locale }: { locale: "en" | "zh" }) {
  const t = useTranslations("projectsPage");
  const tFilters = useTranslations("filters");
  const tSec = useTranslations("sections");
  const { style, soundEnabled } = useVisualStyle();

  const [category, setCategory] = useState<"all" | ProjectCategory>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description[locale].toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query, locale]);

  const shellClasses =
    style === "kinetic"
      ? "mx-auto max-w-6xl px-4 sm:px-6 py-8"
      : style === "monolith"
        ? "mx-auto max-w-5xl border-x border-[var(--border)] min-h-[calc(100vh-3.5rem)]"
        : "mx-auto max-w-4xl border-x border-[var(--border)] min-h-[calc(100vh-3.5rem)]";

  return (
    <div className={shellClasses}>
      <div className="p-5 sm:p-8 border-b border-[var(--border)] space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          {t("backHome")}
        </Link>

        <div className="space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            {t("eyebrow")}
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--fg)]">
            {t("title")}
          </h1>
          <p className="text-sm text-[var(--fg-muted)] max-w-2xl">
            {t("subtitle")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              ["all", "ai-product", "agent-mcp", "dev-tool", "oss"] as const
            ).map((cat) => {
              const count =
                cat === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled, 720);
                    setCategory(cat);
                  }}
                  className={`font-mono text-[11px] px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--fg)] font-semibold"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {tFilters(cat)} <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="size-3.5 text-[var(--fg-dim)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] pl-8 pr-3 py-1.5 text-xs text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8">
        {filtered.length === 0 ? (
          <div className="py-16 text-center font-mono text-xs text-[var(--fg-dim)]">
            {t("empty")}
          </div>
        ) : (
          <div
            className={`grid gap-4 ${
              style === "kinetic"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {filtered.map((project) => (
              <SpotlightCard
                key={project.id}
                project={project}
                locale={locale}
                liveLabel={tSec("live")}
                sourceLabel={tSec("source")}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
