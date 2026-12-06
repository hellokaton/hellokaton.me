"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  CornerDownLeft,
  FileCode2,
  FolderKanban,
  Home,
  Languages,
  Layers,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { copyToClipboard } from "@/components/motion-primitives";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";

/**
 * Raycast / Linear-grade Command Palette:
 * - Zero open/close animation (instant keyboard response)
 * - Unmistakable active item highlight with 2px left accent bar + icon tile + subtitle + <kbd> keycaps
 * - Full-catalog search across all 14 projects + 8 open-source repos + editions + theme + Agent Markdown
 * - Bottom keyboard legend bar & body scroll lock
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
  const [search, setSearch] = useState("");
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!cmdkOpen) return;
    setSearch("");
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

  const editions: {
    id: VisualWorld;
    label: string;
    desc: string;
    key: string;
  }[] = [
    {
      id: "champagne",
      label: zh ? "流光香槟 (Champagne)" : "Champagne Obsidian",
      desc: zh
        ? "暖黑炭墨 · 拉丝香槟金点缀 · 温润高级"
        : "Warm Charcoal · Brushed Champagne Gold · Editorial",
      key: "1",
    },
    {
      id: "jade",
      label: zh ? "青瓷墨玉 (Celadon)" : "Celadon Ink",
      desc: zh
        ? "冷感墨玉 · 建筑青瓷翠点缀 · 沉静克制"
        : "Obsidian Slate · Architectural Celadon Jade · Calm",
      key: "2",
    },
    {
      id: "cobalt",
      label: zh ? "冰川钴蓝 (Cobalt)" : "Glacier Cobalt",
      desc: zh
        ? "深海石板 · 瑞士冰川钴蓝点缀 · 精密锐利"
        : "Midnight Slate · Swiss Glacier Cobalt · Precision",
      key: "3",
    },
  ];

  const itemClass =
    "relative group flex items-center justify-between gap-3 rounded-[3px] px-3 py-2.5 text-sm text-[var(--fg-muted)] cursor-pointer select-none transition-colors data-[selected=true]:bg-[var(--surface-alt)] data-[selected=true]:text-[var(--fg)] before:content-[''] before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-[2px] before:bg-transparent data-[selected=true]:before:bg-[var(--accent)]";

  const groupClass =
    "mb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[12vh] px-4 bg-black/65 backdrop-blur-md"
      onClick={close}
    >
      <div
        className="w-full max-w-[640px] overflow-hidden rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          {/* Search Input Header */}
          <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 h-[54px]">
            <Search
              className="size-4 text-[var(--accent)] shrink-0"
              strokeWidth={1.8}
            />
            <Command.Input
              autoFocus
              value={search}
              onValueChange={setSearch}
              placeholder={
                zh
                  ? "搜索 14 件作品、开源仓、切换风格或执行操作..."
                  : "Search 14 artifacts, repos, editions, or actions..."
              }
              className="h-full w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none focus-visible:outline-none"
            />
            {copiedMsg && (
              <span className="inline-flex items-center gap-1 rounded-[2px] bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-500 shrink-0">
                <Check className="size-3.5" /> {copiedMsg}
              </span>
            )}
            {search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearch("")}
                className="size-7 inline-flex items-center justify-center rounded-[2px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-alt)] cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={close}
              className="h-6 px-2 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer shrink-0"
            >
              ESC
            </button>
          </div>

          {/* Scrollable Results */}
          <Command.List className="max-h-[400px] overflow-y-auto p-2">
            <Command.Empty className="py-12 text-center space-y-2">
              <p className="text-sm text-[var(--fg-muted)]">
                {zh ? "没有找到匹配项" : "No matching results"}
              </p>
              <p className="font-mono text-xs text-[var(--fg-subtle)]">
                {zh
                  ? "试试搜索 Artifox、Y2K、Blade 或 MCP"
                  : "Try searching Artifox, Y2K, Blade, or MCP"}
              </p>
            </Command.Empty>

            <Command.Group
              heading={zh ? "设计风格 · EDITIONS" : "EDITIONS"}
              className={groupClass}
            >
              {editions.map((ed) => (
                <Command.Item
                  key={ed.id}
                  value={`edition ${ed.id} ${ed.label} ${ed.desc}`}
                  onSelect={() => switchWorld(ed.id)}
                  className={itemClass}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center shrink-0">
                      <Layers
                        className="size-3.5 text-[var(--accent)]"
                        strokeWidth={1.7}
                      />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--fg)] truncate">
                        {ed.label}
                      </div>
                      <div className="text-xs text-[var(--fg-subtle)] truncate">
                        {ed.desc}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {world === ed.id && (
                      <span className="px-1.5 py-0.5 rounded-[2px] bg-[var(--accent-soft)] font-mono text-xs text-[var(--accent)]">
                        {zh ? "当前" : "Active"}
                      </span>
                    )}
                    <kbd className="h-6 min-w-6 px-1.5 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--fg-subtle)]">
                      {ed.key}
                    </kbd>
                  </div>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={zh ? "快捷操作 · ACTIONS" : "ACTIONS"}
              className={groupClass}
            >
              <Command.Item
                value="theme dark light 深色 浅色"
                onSelect={() => {
                  toggleTheme();
                  close();
                }}
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    {theme === "dark" ? (
                      <Sun className="size-3.5" strokeWidth={1.7} />
                    ) : (
                      <Moon className="size-3.5" strokeWidth={1.7} />
                    )}
                  </span>
                  <span className="text-xs font-medium text-[var(--fg)]">
                    {theme === "dark"
                      ? zh
                        ? "切换到浅色模式"
                        : "Switch to Light Mode"
                      : zh
                        ? "切换到深色模式"
                        : "Switch to Dark Mode"}
                  </span>
                </div>
                <kbd className="h-6 min-w-6 px-1.5 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--fg-subtle)]">
                  D
                </kbd>
              </Command.Item>

              <Command.Item
                value="agent markdown llms.txt 源码视图"
                onSelect={() => {
                  toggleAgentMode();
                  close();
                }}
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    <Terminal
                      className="size-3.5 text-[var(--accent)]"
                      strokeWidth={1.7}
                    />
                  </span>
                  <span className="text-xs font-medium text-[var(--fg)]">
                    {zh
                      ? "切换 Agent Markdown 视图 (/llms.txt)"
                      : "Toggle Agent Markdown View (/llms.txt)"}
                  </span>
                </div>
                <kbd className="h-6 min-w-6 px-1.5 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--fg-subtle)]">
                  M
                </kbd>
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
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    <Languages className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="text-xs font-medium text-[var(--fg)]">
                    {zh ? "Switch to English (/en)" : "切换到中文 (/zh)"}
                  </span>
                </div>
              </Command.Item>

              <Command.Item
                value="home 首页"
                onSelect={() => {
                  window.location.href = `/${locale}/${window.location.search}`;
                }}
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    <Home className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="text-xs font-medium text-[var(--fg)]">
                    {zh ? "返回首页" : "Go Home"}
                  </span>
                </div>
              </Command.Item>

              <Command.Item
                value="projects 全部作品"
                onSelect={() => {
                  window.location.href = `/${locale}/projects/${window.location.search}`;
                }}
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    <FolderKanban className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="text-xs font-medium text-[var(--fg)]">
                    {zh ? "全部作品档案 (14)" : "All Artifacts Archive (14)"}
                  </span>
                </div>
              </Command.Item>

              <Command.Item
                value="copy email 邮箱"
                onSelect={() => copyText(PROFILE.email, PROFILE.email)}
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    <Mail className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="text-xs font-medium text-[var(--fg)]">
                    {zh
                      ? `复制邮箱 (${PROFILE.email})`
                      : `Copy Email (${PROFILE.email})`}
                  </span>
                </div>
              </Command.Item>

              <Command.Item
                value="copy llms curl"
                onSelect={() =>
                  copyText(`curl -s ${PROFILE.url}/llms.txt`, "/llms.txt")
                }
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    <Copy className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-xs text-[var(--fg)]">
                    curl -s https://hellokaton.me/llms.txt
                  </span>
                </div>
              </Command.Item>

              <Command.Item
                value="open llms"
                onSelect={() => {
                  window.open("/llms.txt", "_blank", "noopener,noreferrer");
                  close();
                }}
                className={itemClass}
              >
                <div className="flex items-center gap-3">
                  <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center">
                    <FileCode2 className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-xs text-[var(--fg)]">
                    /llms.txt
                  </span>
                </div>
                <ArrowUpRight className="size-3.5 text-[var(--fg-subtle)]" />
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={
                zh
                  ? `全部作品 · ARTIFACTS (${PROJECTS.length})`
                  : `ARTIFACTS (${PROJECTS.length})`
              }
              className={groupClass}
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
                  className={itemClass}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center shrink-0">
                      <Sparkles className="size-3.5" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--fg)] truncate">
                        {p.title}
                      </div>
                      <div className="text-xs text-[var(--fg-subtle)] truncate">
                        {p.subtitle[locale]}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--fg-subtle)] shrink-0 tabular">
                    {p.metric} <ArrowUpRight className="size-3.5" />
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={zh ? "开源仓库 · OPEN SOURCE" : "OPEN SOURCE"}
              className={groupClass}
            >
              {OSS_LEDGER.map((r) => (
                <Command.Item
                  key={r.fullName}
                  value={`${r.fullName} ${r.summary[locale]}`}
                  onSelect={() => {
                    window.open(r.url, "_blank", "noopener,noreferrer");
                    close();
                  }}
                  className={itemClass}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="size-7 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center shrink-0">
                      <Code2 className="size-3.5" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-medium text-[var(--fg)] truncate">
                        {r.fullName}
                      </div>
                      <div className="text-xs text-[var(--fg-subtle)] truncate">
                        {r.summary[locale]}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[var(--fg-subtle)] shrink-0 tabular">
                    ★ {r.stars.toLocaleString()}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>

          {/* Raycast / Linear Keyboard Legend Footer */}
          <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono text-xs text-[var(--fg-subtle)]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <kbd className="px-1 py-0.5 rounded-[2px] border border-[var(--border)] bg-[var(--surface)]">
                  ↑↓
                </kbd>
                <span>{zh ? "导航" : "Navigate"}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="px-1 py-0.5 rounded-[2px] border border-[var(--border)] bg-[var(--surface)] inline-flex items-center">
                  <CornerDownLeft className="size-3" />
                </kbd>
                <span>{zh ? "确认" : "Select"}</span>
              </span>
            </div>
            <span>hellokaton.me</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
