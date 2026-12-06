"use client";

import { ArrowLeft, ArrowUpRight, Moon, Search, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { AgentDrawer } from "@/components/agent-drawer";
import { CommandMenu } from "@/components/command-menu";
import { FloatingDock } from "@/components/floating-dock";
import { GitHubIcon } from "@/components/icons";
import {
  BlurFade,
  EASE_EXPO,
  MotionProvider,
} from "@/components/motion-primitives";
import { StyleProvider, useVisualWorld } from "@/components/style-provider";
import { PROJECTS, type ProjectCategory } from "@/data/profile";

function ProjectsInner({ locale }: { locale: "en" | "zh" }) {
  const { theme, toggleTheme } = useVisualWorld();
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

  return (
    <div className="mx-auto max-w-[1060px] px-5 sm:px-8 pt-10 pb-28">
      <BlurFade>
        <div className="space-y-6 pb-8 border-b border-[var(--border)]">
          <div className="flex items-center justify-between">
            <a
              href={`/${locale}`}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.7} />
              {zh ? "返回首页" : "Back"}
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="size-8 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="size-3.5" strokeWidth={1.65} />
                ) : (
                  <Moon className="size-3.5" strokeWidth={1.65} />
                )}
              </button>
              <a
                href={`/${zh ? "en" : "zh"}/projects`}
                className="h-8 px-2 inline-flex items-center rounded-[2px] border border-[var(--border)] font-mono text-[11px] text-[var(--fg)]"
              >
                {zh ? "EN" : "中"}
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
              {zh ? "全部作品与开源档案" : "Artifacts & Open-Source Archive"}
            </h1>
            <p className="text-sm text-[var(--fg-muted)] max-w-[58ch]">
              {zh
                ? "AI 原生产品、Agent Skills、MCP 服务端、浏览器插件与底层框架。"
                : "AI-native products, Agent Skills, MCP servers, extensions, and frameworks."}
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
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
                    onClick={() => setCategory(cat)}
                    className={`h-8 px-3 rounded-[2px] text-xs font-medium border transition-colors cursor-pointer ${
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

            <div className="relative w-full md:w-64">
              <Search
                className="size-3.5 text-[var(--fg-muted)] absolute left-3 top-1/2 -translate-y-1/2"
                strokeWidth={1.7}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={zh ? "搜索作品或技术栈..." : "Search artifacts..."}
                className="w-full h-8 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] pl-8 pr-3 text-xs text-[var(--fg)] placeholder:text-[var(--fg-muted)]"
              />
            </div>
          </div>
        </div>
      </BlurFade>

      <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: Math.min(idx * 0.03, 0.2),
              ease: EASE_EXPO,
            }}
            className="group flex flex-col justify-between space-y-3.5 pb-5 border-b border-[var(--border)]"
          >
            <div className="space-y-3">
              {project.image && project.id !== "unsplash-mcp-server" ? (
                <a
                  href={project.liveUrl || project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-[var(--border-strong)] bg-zinc-950"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              ) : project.video ? (
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] border border-[var(--border-strong)] bg-black">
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
                  className="aspect-[16/10] w-full rounded-[3px] border border-[var(--border-strong)] bg-[var(--surface-alt)] p-4 flex flex-col justify-between"
                >
                  <span className="font-mono text-[10.5px] text-[var(--fg-subtle)]">
                    {project.year}
                  </span>
                  <span className="text-base font-semibold text-[var(--fg)]">
                    {project.title}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--fg-muted)]">
                    {project.metric}
                  </span>
                </a>
              )}

              <div className="space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[var(--fg)]">
                    {project.title}
                  </h2>
                  <span className="font-mono text-[10.5px] text-[var(--fg-subtle)] tabular shrink-0">
                    {project.metric}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                  {project.description[locale]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Live"
                  title="Live"
                  className="size-7 inline-flex items-center justify-center rounded-[2px] border border-[var(--border-strong)] text-[var(--fg)] hover:bg-[var(--surface-alt)]"
                >
                  <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repo"
                  title="GitHub"
                  className="size-7 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  <GitHubIcon className="size-3.5" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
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
        <AgentDrawer locale={locale} />
        <CommandMenu locale={locale} />
      </StyleProvider>
    </MotionProvider>
  );
}
