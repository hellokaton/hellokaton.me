"use client";

import { Mail, Search, Terminal } from "lucide-react";
import { GitHubIcon, XIcon, YouTubeIcon } from "@/components/icons";
import { LiveUtc8Clock, playTick } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { PROFILE } from "@/data/profile";

interface SiteChromeProps {
  locale: "zh" | "en";
  currentPath?: "home" | "projects";
}

/**
 * Unified Header shared across Homepage and /projects.
 * Desktop: wide 200px Search trigger, llms.txt button, segmented 中/EN toggle.
 * Mobile: compact icon buttons with >= 32px targets and zero horizontal overflow.
 */
export function SiteHeader({ locale, currentPath = "home" }: SiteChromeProps) {
  const { theme, setCmdkOpen, setAgentMode } = useVisualWorld();
  const zh = locale === "zh";

  const themeSuffix = theme === "light" ? "?theme=light" : "";
  const homeHref = `/${locale}/${themeSuffix}`;
  const projectsHref = `/${locale}/projects/${themeSuffix}`;
  const zhHref =
    currentPath === "projects"
      ? `/zh/projects/${themeSuffix}`
      : `/zh/${themeSuffix}`;
  const enHref =
    currentPath === "projects"
      ? `/en/projects/${themeSuffix}`
      : `/en/${themeSuffix}`;

  return (
    <header className="h-14 px-4 sm:px-9 border-b border-[var(--border)] flex items-center justify-between gap-2 bg-[var(--bg)]/88 backdrop-blur-md">
      <div className="flex items-center gap-4 sm:gap-5 min-w-0">
        <a
          href={homeHref}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-tight text-[var(--fg)] shrink-0"
        >
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            width={24}
            height={24}
            className="size-6 rounded-[4px] object-cover border border-[var(--border-strong)]"
          />
          <span className="font-mono tracking-tight">hellokaton</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-4 text-xs text-[var(--fg-muted)]"
        >
          <a
            href={projectsHref}
            className={`py-2 transition-colors hover:text-[var(--fg)] ${
              currentPath === "projects" ? "text-[var(--fg)] font-medium" : ""
            }`}
          >
            {zh ? "作品" : "Work"}
          </a>
          {currentPath === "home" && (
            <>
              <a
                href="#telemetry"
                className="py-2 hover:text-[var(--fg)] transition-colors"
              >
                {zh ? "数据" : "Pulse"}
              </a>
              <a
                href="#oss"
                className="py-2 hover:text-[var(--fg)] transition-colors"
              >
                {zh ? "开源" : "OSS"}
              </a>
            </>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Mobile compact Search trigger */}
        <button
          type="button"
          onClick={() => {
            playTick("tap");
            setCmdkOpen(true);
          }}
          aria-label={zh ? "搜索" : "Search"}
          className="sm:hidden size-8 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] active:scale-[0.97] cursor-pointer"
        >
          <Search className="size-3.5" strokeWidth={1.7} />
        </button>

        {/* Desktop generous Search trigger */}
        <button
          type="button"
          onClick={() => {
            playTick("tap");
            setCmdkOpen(true);
          }}
          className="hidden sm:inline-flex items-center justify-between w-[200px] h-8 px-3 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--fg-subtle)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-all cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Search className="size-3.5" strokeWidth={1.7} />
            <span>{zh ? "搜索作品或命令..." : "Search artifacts..."}</span>
          </span>
          <kbd className="font-mono text-xs text-[var(--fg-subtle)]">⌘K</kbd>
        </button>

        {/* Direct Agent / LLM Native Entry */}
        <button
          type="button"
          onClick={() => {
            playTick("switch");
            setAgentMode(true);
          }}
          aria-label={
            zh ? "切换 Agent Markdown 视图" : "Switch to Agent Markdown view"
          }
          title={
            zh
              ? "切换 Agent Markdown / llms.txt 视图 (M)"
              : "Agent Markdown / llms.txt (M)"
          }
          className="inline-flex items-center gap-1.5 h-8 px-2 sm:px-2.5 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--accent)] active:scale-[0.97] transition-all cursor-pointer"
        >
          <Terminal
            className="size-3.5 text-[var(--accent)]"
            strokeWidth={1.8}
          />
          <span className="hidden sm:inline">llms.txt</span>
        </button>

        {/* Segmented Bilingual Switcher (中 / EN) */}
        <nav
          aria-label="Language"
          className="inline-flex items-center p-0.5 h-8 rounded-[4px] border border-[var(--border)] bg-[var(--surface)] font-mono text-xs"
        >
          <a
            href={zhHref}
            aria-current={zh ? "page" : undefined}
            className={`px-2 h-full inline-flex items-center rounded-[3px] transition-colors ${
              zh
                ? "bg-[var(--surface-alt)] text-[var(--fg)] font-semibold"
                : "text-[var(--fg-subtle)] hover:text-[var(--fg)]"
            }`}
          >
            中
          </a>
          <a
            href={enHref}
            aria-current={!zh ? "page" : undefined}
            className={`px-2 h-full inline-flex items-center rounded-[3px] transition-colors ${
              !zh
                ? "bg-[var(--surface-alt)] text-[var(--fg)] font-semibold"
                : "text-[var(--fg-subtle)] hover:text-[var(--fg)]"
            }`}
          >
            EN
          </a>
        </nav>
      </div>
    </header>
  );
}

/** Unified Footer shared across Homepage and /projects */
export function SiteFooter({ locale }: { locale: "zh" | "en" }) {
  const { setAgentMode } = useVisualWorld();
  const zh = locale === "zh";

  return (
    <footer
      id="contact"
      className="px-4 sm:px-9 py-8 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--bg)]"
    >
      <div className="flex items-center gap-2">
        {[
          {
            href: `mailto:${PROFILE.email}`,
            label: "Email",
            icon: <Mail className="size-4" strokeWidth={1.65} />,
          },
          {
            href: "https://github.com/hellokaton",
            label: "GitHub",
            icon: <GitHubIcon className="size-4" />,
          },
          {
            href: "https://x.com/hellokaton",
            label: "X",
            icon: <XIcon className="size-3.5" />,
          },
          {
            href: "https://youtube.com/@hellokaton",
            label: "YouTube",
            icon: <YouTubeIcon className="size-4" />,
          },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className="size-9 inline-flex items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
          >
            {s.icon}
          </a>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[var(--fg-subtle)]">
        <button
          type="button"
          onClick={() => {
            playTick("switch");
            setAgentMode(true);
          }}
          className="inline-flex items-center gap-1.5 hover:text-[var(--fg)] transition-colors cursor-pointer"
        >
          <Terminal
            className="size-3.5 text-[var(--accent)]"
            strokeWidth={1.7}
          />
          <span>
            {zh ? "Agent 视图 · /llms.txt" : "Agent View · /llms.txt"}
          </span>
        </button>
        <span>© 2026 Katon</span>
        <span aria-hidden="true">·</span>
        <LiveUtc8Clock />
      </div>
    </footer>
  );
}
