"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileCode2,
  FolderKanban,
  Home,
  Languages,
  Mail,
  Moon,
  Palette,
  Search,
  Sun,
  Terminal,
} from "lucide-react";
import { useEffect, useState } from "react";
import { copyToClipboard } from "@/components/motion-primitives";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";

/**
 * Keyboard-first Command Palette — ZERO open/close animation (Raycast / Emil Kowalski rule).
 * Indexes ALL 14 projects + open-source repos, locks body scroll, preserves subpaths.
 */
export function CommandMenu({ locale }: { locale: "en" | "zh" }) {
  const {
    cmdkOpen,
    setCmdkOpen,
    world,
    setWorld,
    theme,
    toggleTheme,
    toggleAgentMode,
  } = useVisualWorld();
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!cmdkOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [cmdkOpen]);

  if (!cmdkOpen) return null;

  const close = () => setCmdkOpen(false);
  const zh = locale === "zh";

  const copyText = async (text: string, label: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedMsg(label);
      setTimeout(() => {
        setCopiedMsg(null);
        close();
      }, 650);
    }
  };

  const switchWorld = (next: VisualWorld) => {
    setWorld(next);
    close();
  };

  const worldNames: Record<VisualWorld, string> = zh
    ? { minimalist: "极简志", framed: "建筑线框", devtool: "工程台" }
    : { minimalist: "Minimalist", framed: "Framed", devtool: "DevTool" };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/55 backdrop-blur-xs"
      onClick={close}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          <div className="flex items-center border-b border-[var(--border)] px-3.5">
            <Search
              className="size-4 text-[var(--fg-muted)] mr-2.5 shrink-0"
              strokeWidth={1.65}
            />
            <Command.Input
              autoFocus
              placeholder={
                zh
                  ? "搜索全部 14 件作品、切风格 (1/2/3)、Agent 视图 (M)..."
                  : "Search all 14 artifacts, styles (1/2/3), Agent View (M)..."
              }
              className="h-12 w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
            />
            {copiedMsg && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-500 shrink-0 mr-2">
                <Check className="size-3.5" /> {copiedMsg}
              </span>
            )}
            <button
              type="button"
              onClick={close}
              className="px-1.5 py-0.5 rounded-[2px] border border-[var(--border)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-8 text-center text-xs text-[var(--fg-muted)]">
              {zh ? "没有匹配项" : "Nothing matched"}
            </Command.Empty>

            <Command.Group
              heading={zh ? "风格与模式" : "Style & Modes"}
              className="mb-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              {(["minimalist", "framed", "devtool"] as const).map((w, idx) => (
                <Command.Item
                  key={w}
                  value={`world ${w} ${worldNames[w]}`}
                  onSelect={() => switchWorld(w)}
                  className="flex items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Palette
                      className="size-3.5 text-[var(--fg-muted)]"
                      strokeWidth={1.65}
                    />
                    <span>{worldNames[w]}</span>
                  </span>
                  <span className="font-mono text-xs text-[var(--fg-subtle)]">
                    {world === w ? "ACTIVE" : idx + 1}
                  </span>
                </Command.Item>
              ))}
              <Command.Item
                value="theme dark light 深色 浅色"
                onSelect={() => {
                  toggleTheme();
                  close();
                }}
                className="flex items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {theme === "dark" ? (
                    <Sun
                      className="size-3.5 text-[var(--fg-muted)]"
                      strokeWidth={1.65}
                    />
                  ) : (
                    <Moon
                      className="size-3.5 text-[var(--fg-muted)]"
                      strokeWidth={1.65}
                    />
                  )}
                  <span>
                    {theme === "dark"
                      ? zh
                        ? "切换到浅色模式"
                        : "Switch to Light Mode"
                      : zh
                        ? "切换到深色模式"
                        : "Switch to Dark Mode"}
                  </span>
                </span>
                <span className="font-mono text-xs text-[var(--fg-subtle)]">
                  D
                </span>
              </Command.Item>
              <Command.Item
                value="agent markdown llms.txt 源码视图"
                onSelect={() => {
                  toggleAgentMode();
                  close();
                }}
                className="flex items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Terminal
                    className="size-3.5 text-[var(--fg-muted)]"
                    strokeWidth={1.65}
                  />
                  <span>
                    {zh
                      ? "切换 Agent Markdown 视图"
                      : "Toggle Agent Markdown View"}
                  </span>
                </span>
                <span className="font-mono text-xs text-[var(--fg-subtle)]">
                  M
                </span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={zh ? "页面与操作" : "Navigation & Actions"}
              className="mb-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              <Command.Item
                value="home 首页"
                onSelect={() => {
                  window.location.href = `/${locale}/${window.location.search}`;
                }}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Home
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>{zh ? "首页" : "Home"}</span>
              </Command.Item>
              <Command.Item
                value="projects 全部作品"
                onSelect={() => {
                  window.location.href = `/${locale}/projects/${window.location.search}`;
                }}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <FolderKanban
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>{zh ? "全部作品档案" : "All Artifacts Archive"}</span>
              </Command.Item>
              <Command.Item
                value="language english chinese 语言"
                onSelect={() => {
                  const next = zh ? "en" : "zh";
                  const nextPath = window.location.pathname.replace(
                    /^\/(zh|en)/,
                    `/${next}`,
                  );
                  window.location.href = `${nextPath}${window.location.search}`;
                }}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Languages
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>
                  {zh ? "Switch to English (/en)" : "切换到中文 (/zh)"}
                </span>
              </Command.Item>
              <Command.Item
                value="copy email 邮箱"
                onSelect={() => copyText(PROFILE.email, PROFILE.email)}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Mail
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>
                  {zh
                    ? `复制邮箱 (${PROFILE.email})`
                    : `Copy Email (${PROFILE.email})`}
                </span>
              </Command.Item>
              <Command.Item
                value="copy llms curl"
                onSelect={() =>
                  copyText(`curl -s ${PROFILE.url}/llms.txt`, "/llms.txt")
                }
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Copy
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>curl -s https://hellokaton.me/llms.txt</span>
              </Command.Item>
              <Command.Item
                value="open llms"
                onSelect={() => {
                  window.open("/llms.txt", "_blank", "noopener,noreferrer");
                  close();
                }}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <FileCode2
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>/llms.txt</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={
                zh
                  ? `全部作品 (${PROJECTS.length})`
                  : `All Artifacts (${PROJECTS.length})`
              }
              className="mb-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              {PROJECTS.map((p) => (
                <Command.Item
                  key={p.id}
                  value={`${p.title} ${p.subtitle[locale]} ${p.stack.join(" ")}`}
                  onSelect={() => {
                    const href = p.liveUrl || p.repoUrl;
                    if (href)
                      window.open(href, "_blank", "noopener,noreferrer");
                    close();
                  }}
                  className="flex items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
                >
                  <span>{p.title}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-muted)]">
                    {p.metric} <ArrowUpRight className="size-3" />
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={zh ? "开源仓库" : "Open Source"}
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              {OSS_LEDGER.map((r) => (
                <Command.Item
                  key={r.fullName}
                  value={`${r.fullName} ${r.summary[locale]}`}
                  onSelect={() => {
                    window.open(r.url, "_blank", "noopener,noreferrer");
                    close();
                  }}
                  className="flex items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Code2
                      className="size-3.5 text-[var(--fg-muted)]"
                      strokeWidth={1.65}
                    />
                    <span className="font-mono">{r.fullName}</span>
                  </span>
                  <span className="font-mono text-xs text-[var(--fg-muted)] tabular">
                    ★ {r.stars.toLocaleString()}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
