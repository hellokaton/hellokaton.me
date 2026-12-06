"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { AgentMarkdownView } from "@/components/agent-markdown-view";
import { CommandMenu } from "@/components/command-menu";
import { FloatingDock } from "@/components/floating-dock";
import { GitHubIcon } from "@/components/icons";
import {
  BlurFade,
  EASE_OUT,
  MotionProvider,
} from "@/components/motion-primitives";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { StyleProvider, useVisualWorld } from "@/components/style-provider";
import { PROJECTS, type ProjectCategory } from "@/data/profile";

const CATEGORY_BADGE: Record<ProjectCategory, string> = {
  "ai-product":
    "border-orange-500/25 bg-orange-500/10 text-orange-600 dark:text-orange-400",
  "agent-mcp":
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  "dev-tool": "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-400",
  oss: "border-[var(--border-strong)] bg-[var(--surface-alt)] text-[var(--fg-muted)]",
};

function ProjectsInner({ locale }: { locale: "en" | "zh" }) {
  const { agentMode } = useVisualWorld();
  const [category, setCategory] = useState<"all" | ProjectCategory>("all");
  const [query, setQuery] = useState("");
  const zh = locale === "zh";

  const labels: Record<"all" | ProjectCategory, string> = zh
    ? {
        all: "全部",
        "ai-product": "AI 产品",
        "agent-mcp": "Agent & MCP",
        "dev-tool": "开发工具",
        oss: "开源经典",
      }
    : {
        all: "All",
        "ai-product": "AI Products",
        "agent-mcp": "Agents & MCP",
        "dev-tool": "Dev Tools",
        oss: "Open Source",
      };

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

  if (agentMode) {
    return <AgentMarkdownView locale={locale} />;
  }

  return (
    <div className="bg-[var(--bg)] text-[var(--fg)] min-h-dvh pb-28">
      <div className="mx-auto max-w-[1060px] border-x border-[var(--border)] bg-[var(--bg)]">
        <SiteHeader locale={locale} currentPath="projects" />

        <div className="px-5 sm:px-9 py-10 sm:py-12">
          <BlurFade>
            <div className="space-y-6 pb-8 border-b border-[var(--border)]">
              <div className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
                  {zh
                    ? "全部作品与开源档案"
                    : "Artifacts & Open-Source Archive"}
                </h1>
                <p className="text-sm text-[var(--fg-muted)] max-w-[58ch]">
                  {zh
                    ? "AI 原生产品、Agent Skills、MCP 服务端、浏览器插件与底层框架。"
                    : "AI-native products, Agent Skills, MCP servers, extensions, and frameworks."}
                </p>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
                <div className="flex flex-nowrap overflow-x-auto gap-1.5 pb-1 -mx-1 px-1">
                  {(
                    [
                      "all",
                      "ai-product",
                      "agent-mcp",
                      "dev-tool",
                      "oss",
                    ] as const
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
                        className={`h-9 px-3.5 shrink-0 rounded-[6px] text-xs font-medium border active:scale-[0.97] transition-colors cursor-pointer ${
                          active
                            ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                            : "bg-[var(--surface)] text-[var(--fg-muted)] border-[var(--border-strong)] hover:text-[var(--fg)]"
                        }`}
                      >
                        {labels[cat]} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full md:w-72">
                  <Search
                    className="size-3.5 text-[var(--fg-muted)] absolute left-3 top-1/2 -translate-y-1/2"
                    strokeWidth={1.7}
                  />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      zh ? "搜索作品或技术栈..." : "Search artifacts..."
                    }
                    className="w-full h-9 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] pl-8 pr-8 text-xs text-[var(--fg)] placeholder:text-[var(--fg-muted)]"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setQuery("")}
                      className="size-7 absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </BlurFade>

          {filtered.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <p className="text-sm text-[var(--fg-muted)]">
                {zh
                  ? "没有匹配的作品，试试切换分类或清空搜索词。"
                  : "No matching artifacts found."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                }}
                className="h-9 px-4 rounded-[6px] bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-medium hover:opacity-90 active:scale-[0.97] cursor-pointer"
              >
                {zh ? "重置筛选" : "Reset Filters"}
              </button>
            </div>
          ) : (
            <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: Math.min(idx * 0.025, 0.18),
                    ease: EASE_OUT,
                  }}
                  className="group specular-card rounded-[10px] p-4 flex flex-col justify-between space-y-4 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="space-y-3">
                    {project.image && project.id !== "unsplash-mcp-server" ? (
                      <a
                        href={project.liveUrl || project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-zinc-950"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </a>
                    ) : project.video ? (
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[var(--border)] bg-black">
                        <video
                          src={project.video}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="size-full object-cover"
                        />
                      </div>
                    ) : (
                      <a
                        href={project.liveUrl || project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="aspect-[16/10] w-full rounded-[6px] border border-[var(--border)] bg-[var(--surface-alt)] p-4 flex flex-col justify-between"
                      >
                        <span className="font-mono text-xs text-[var(--fg-subtle)]">
                          {project.year}
                        </span>
                        <span className="text-base font-semibold text-[var(--fg)]">
                          {project.title}
                        </span>
                        <span className="font-mono text-xs text-[var(--fg-muted)]">
                          {project.metric}
                        </span>
                      </a>
                    )}

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-sm font-semibold text-[var(--fg)]">
                          {project.title}
                        </h2>
                        <span
                          className={`px-2 py-0.5 rounded-[5px] border font-mono text-xs shrink-0 ${CATEGORY_BADGE[project.category]}`}
                        >
                          {labels[project.category]}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                        {project.description[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
                    <span className="font-mono text-xs text-[var(--fg-subtle)] tabular">
                      {project.metric}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open Live"
                          title="Live"
                          className="size-8 inline-flex items-center justify-center rounded-[6px] border border-[var(--border-strong)] text-[var(--fg)] hover:bg-[var(--surface-alt)]"
                        >
                          <ArrowUpRight
                            className="size-3.5"
                            strokeWidth={1.7}
                          />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub Repo"
                          title="GitHub"
                          className="size-8 inline-flex items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                        >
                          <GitHubIcon className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>

        <SiteFooter locale={locale} />
      </div>
    </div>
  );
}

export function ProjectsApp({ locale }: { locale: "en" | "zh" }) {
  return (
    <MotionProvider>
      <StyleProvider>
        <main>
          <ProjectsInner locale={locale} />
        </main>
        <FloatingDock locale={locale} />
        <CommandMenu locale={locale} />
      </StyleProvider>
    </MotionProvider>
  );
}
