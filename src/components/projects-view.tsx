"use client";

import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { BlurFade, EASE_EXPO } from "@/components/motion-primitives";
import { PROJECTS, type ProjectCategory } from "@/data/profile";
import { Link } from "@/i18n/navigation";

export function ProjectsView({ locale }: { locale: "en" | "zh" }) {
  const t = useTranslations("projectsPage");
  const tFilters = useTranslations("filters");
  const tSec = useTranslations("sections");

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

  return (
    <div className="mx-auto max-w-[1060px] px-5 sm:px-8 py-12 sm:py-16">
      <BlurFade>
        <div className="space-y-6 pb-10 border-b border-[var(--border)]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
          >
            <ArrowLeft className="size-4" />
            {t("backHome")}
          </Link>

          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
              {t("title")}
            </h1>
            <p className="text-sm sm:text-base text-[var(--fg-muted)] max-w-[60ch]">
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
                    className={`min-h-[38px] px-3.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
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
                className="w-full min-h-[40px] rounded-full border border-[var(--border-strong)] bg-[var(--surface)] pl-10 pr-4 text-xs text-[var(--fg)] placeholder:text-[var(--fg-muted)]"
              />
            </div>
          </div>
        </div>
      </BlurFade>

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-[var(--fg-muted)]">
          {t("empty")}
        </div>
      ) : (
        <div className="pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.04, 0.28),
                ease: EASE_EXPO,
              }}
              className="group flex flex-col justify-between space-y-4 pb-6 border-b border-[var(--border)]"
            >
              <div className="space-y-3.5">
                {project.image && project.id !== "unsplash-mcp-server" ? (
                  <a
                    href={project.liveUrl || project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-zinc-950"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 340px"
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
                    className="aspect-[16/10] w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface-alt)] p-5 flex flex-col justify-between hover:border-[var(--fg)] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                      {project.year}
                    </span>
                    <span className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                      {project.title}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                      {project.metric}
                    </span>
                  </a>
                )}

                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-semibold tracking-tight text-[var(--fg)]">
                      {project.title}
                    </h2>
                    <span className="font-mono text-[11px] text-[var(--fg-muted)] tabular shrink-0">
                      {project.metric}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                    {project.description[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-1 text-xs font-medium">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[36px] text-[var(--fg)] hover:underline underline-offset-4"
                  >
                    {tSec("openLive")} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[36px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  >
                    {tSec("viewCode")} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
