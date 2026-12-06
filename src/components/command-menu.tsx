"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileCode2,
  FolderKanban,
  Home,
  Languages,
  Moon,
  Palette,
  Search,
  Sun,
} from "lucide-react";
import { useState } from "react";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { PROFILE, PROJECTS } from "@/data/profile";

export function CommandMenu({ locale }: { locale: "en" | "zh" }) {
  const { cmdkOpen, setCmdkOpen, world, setWorld, theme, toggleTheme } =
    useVisualWorld();
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  if (!cmdkOpen) return null;

  const close = () => setCmdkOpen(false);
  const zh = locale === "zh";

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedMsg(label);
    setTimeout(() => {
      setCopiedMsg(null);
      close();
    }, 650);
  };

  const switchWorld = (next: VisualWorld) => {
    setWorld(next);
    close();
  };

  const worldNames: Record<VisualWorld, string> = zh
    ? { minimalist: "极简志", framed: "建筑线框", devtool: "暗黑架构" }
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
                  ? "搜索作品、切风格 (1/2/3)、切深浅色 (D)..."
                  : "Search artifacts, styles (1/2/3), theme (D)..."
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
              className="px-1.5 py-0.5 rounded-[2px] border border-[var(--border)] font-mono text-[11px] text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-[340px] overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-8 text-center text-xs text-[var(--fg-muted)]">
              {zh ? "没有匹配项" : "Nothing matched"}
            </Command.Empty>

            <Command.Group
              heading={zh ? "风格与主题" : "Style & Theme"}
              className="mb-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              {(["minimalist", "framed", "devtool"] as const).map((w) => (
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
                  {world === w && (
                    <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
                      ACTIVE
                    </span>
                  )}
                </Command.Item>
              ))}
              <Command.Item
                value="theme dark light 深色 浅色"
                onSelect={() => {
                  toggleTheme();
                  close();
                }}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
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
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={zh ? "导航与协议" : "Navigate & Protocol"}
              className="mb-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              <Command.Item
                value="home 首页"
                onSelect={() => {
                  window.location.href = `/${locale}`;
                }}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Home
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>/{locale}</span>
              </Command.Item>
              <Command.Item
                value="projects 作品"
                onSelect={() => {
                  window.location.href = `/${locale}/projects`;
                }}
                className="flex items-center gap-2 rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <FolderKanban
                  className="size-3.5 text-[var(--fg-muted)]"
                  strokeWidth={1.65}
                />
                <span>/{locale}/projects</span>
              </Command.Item>
              <Command.Item
                value="language english chinese 语言"
                onSelect={() => {
                  const next = zh ? "en" : "zh";
                  window.location.href = `/${next}${window.location.search}`;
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
              heading={zh ? "直达作品" : "Artifacts"}
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10.5px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              {PROJECTS.slice(0, 6).map((p) => (
                <Command.Item
                  key={p.id}
                  value={`${p.title} ${p.stack.join(" ")}`}
                  onSelect={() => {
                    const href = p.liveUrl || p.repoUrl;
                    if (href)
                      window.open(href, "_blank", "noopener,noreferrer");
                    close();
                  }}
                  className="flex items-center justify-between rounded-[2px] px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
                >
                  <span>{p.title}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--fg-muted)]">
                    {p.metric} <ArrowUpRight className="size-3" />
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
