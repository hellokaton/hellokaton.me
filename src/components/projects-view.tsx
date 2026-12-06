"use client";

import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useVisualWorld } from "@/components/style-provider";
import { PROJECTS, type ProjectCategory } from "@/data/profile";
import { Link } from "@/i18n/navigation";

export function ProjectsView({ locale }: { locale: "en" | "zh" }) {
  const t = useTranslations("projectsPage");
  const tFilters = useTranslations("filters");
  const tSec = useTranslations("sections");
  const { world } = useVisualWorld();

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

  const headingFont =
    world === "paper"
      ? "font-serif font-normal"
      : world === "cinema"
        ? "font-display font-bold"
        : "font-hardware font-bold";

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16">
      <div className="space-y-6 pb-10 border-b border-[var(--border)]">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="size-4" />
          {t("backHome")}
        </Link>

        <div className="space-y-3">
          <h1
            className={`${headingFont} text-3xl sm:text-5xl tracking-[-0.02em] text-[var(--fg)]`}
          >
            {t("title")}
          </h1>
          <p className="text-base text-[var(--fg-muted)] max-w-[62ch]">
            {t("subtitle")}
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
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
                  onClick={() => setCategory(cat)}
                  className={`min-h-[44px] px-4 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                      : "bg-[var(--surface)] text-[var(--fg-muted)] border-[var(--border-strong)] hover:text-[var(--fg)]"
                  }`}
                >
                  {tFilters(cat)} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="size-4 text-[var(--fg-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full min-h-[44px] rounded-full border border-[var(--border-strong)] bg-[var(--surface)] pl-10 pr-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-base text-[var(--fg-muted)]">
          {t("empty")}
        </div>
      ) : (
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between space-y-4 pb-6 border-b border-[var(--border)]"
            >
              <div className="space-y-4">
                {project.image ? (
                  <a
                    href={project.liveUrl || project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>
                ) : project.video ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-black">
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <a
                    href={project.liveUrl || project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aspect-[16/10] w-full rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] p-6 flex flex-col justify-between"
                  >
                    <span className="text-xs opacity-75">{project.year}</span>
                    <span className={`${headingFont} text-2xl`}>
                      {project.title}
                    </span>
                    <span className="font-mono text-xs opacity-80">
                      {project.metric}
                    </span>
                  </a>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className={`${headingFont} text-xl text-[var(--fg)]`}>
                      {project.title}
                    </h2>
                    <span className="text-xs text-[var(--fg-muted)] tabular shrink-0">
                      {project.metric}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                    {project.description[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 pt-2 text-sm font-medium">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[44px] text-[var(--accent)] hover:underline underline-offset-4"
                  >
                    {tSec("openLive")} <ArrowUpRight className="size-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[44px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  >
                    {tSec("viewCode")} <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
