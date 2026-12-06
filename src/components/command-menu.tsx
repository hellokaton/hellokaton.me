"use client";

import { Command } from "cmdk";
import {
  ArrowUpRight,
  Box,
  Check,
  Copy,
  FileCode2,
  FolderKanban,
  Home,
  Languages,
  Moon,
  Palette,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useState } from "react";
import { useVisualStyle, type VisualStyle } from "@/components/style-provider";
import { PROFILE, PROJECTS } from "@/data/profile";
import { usePathname, useRouter } from "@/i18n/navigation";
import { playChime, playTick } from "@/lib/sound";

export function CommandMenu({ locale }: { locale: "en" | "zh" }) {
  const t = useTranslations("cmdk");
  const tStyles = useTranslations("styles");
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const {
    cmdkOpen,
    setCmdkOpen,
    style,
    setStyle,
    soundEnabled,
    setSoundEnabled,
    cycleRenderMode,
  } = useVisualStyle();
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  if (!cmdkOpen) return null;

  const close = () => setCmdkOpen(false);

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    playChime(soundEnabled);
    setCopiedMsg(label);
    setTimeout(() => {
      setCopiedMsg(null);
      close();
    }, 650);
  };

  const switchStyle = (next: VisualStyle) => {
    playChime(soundEnabled);
    setStyle(next);
    close();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          <div className="flex items-center border-b border-[var(--border)] px-3.5">
            <Terminal className="size-4 text-[var(--accent)] mr-2.5 shrink-0" />
            <Command.Input
              autoFocus
              placeholder={t("placeholder")}
              className="h-12 w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:outline-none"
            />
            {copiedMsg && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-500 shrink-0 mr-2">
                <Check className="size-3.5" /> {copiedMsg}
              </span>
            )}
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-[var(--border)] text-[var(--fg-dim)]">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-8 text-center font-mono text-xs text-[var(--fg-dim)]">
              {t("empty")}
            </Command.Empty>

            <Command.Group
              heading={t("groupStyle")}
              className="mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--fg-dim)]"
            >
              {(["architect", "monolith", "kinetic"] as const).map((s) => (
                <Command.Item
                  key={s}
                  value={`style ${s} ${tStyles(s)}`}
                  onSelect={() => switchStyle(s)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Palette className="size-3.5 text-[var(--accent)]" />
                    <span>{tStyles(s)}</span>
                  </span>
                  {style === s && (
                    <span className="font-mono text-[10px] text-[var(--accent)]">
                      ACTIVE
                    </span>
                  )}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={t("groupNav")}
              className="mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--fg-dim)]"
            >
              <Command.Item
                value="home index 首页"
                onSelect={() => {
                  playTick(soundEnabled);
                  router.push("/");
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <Home className="size-3.5 text-[var(--fg-muted)]" />
                <span>/{locale}</span>
              </Command.Item>
              <Command.Item
                value="projects work 作品集"
                onSelect={() => {
                  playTick(soundEnabled);
                  router.push("/projects");
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <FolderKanban className="size-3.5 text-[var(--fg-muted)]" />
                <span>/{locale}/projects</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={t("groupActions")}
              className="mb-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--fg-dim)]"
            >
              <Command.Item
                value="theme dark light 主题"
                onSelect={() => {
                  playTick(soundEnabled);
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="size-3.5 text-[var(--fg-muted)]" />
                ) : (
                  <Moon className="size-3.5 text-[var(--fg-muted)]" />
                )}
                <span>{t("toggleTheme")}</span>
              </Command.Item>

              <Command.Item
                value="language english chinese 语言 中英文"
                onSelect={() => {
                  playTick(soundEnabled);
                  router.replace(pathname, {
                    locale: locale === "zh" ? "en" : "zh",
                  });
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <Languages className="size-3.5 text-[var(--fg-muted)]" />
                <span>{t("toggleLang")}</span>
              </Command.Item>

              <Command.Item
                value="wireframe 3d webgl 线框"
                onSelect={() => {
                  playTick(soundEnabled, 820);
                  cycleRenderMode();
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <Box className="size-3.5 text-[var(--fg-muted)]" />
                <span>{t("toggleWireframe")}</span>
              </Command.Item>

              <Command.Item
                value="sound audio 音效"
                onSelect={() => {
                  setSoundEnabled(!soundEnabled);
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="size-3.5 text-[var(--fg-muted)]" />
                ) : (
                  <VolumeX className="size-3.5 text-[var(--fg-muted)]" />
                )}
                <span>{t("toggleSound")}</span>
              </Command.Item>

              <Command.Item
                value="copy llms curl agent"
                onSelect={() =>
                  copyText(`curl -s ${PROFILE.url}/llms.txt`, "curl /llms.txt")
                }
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <Copy className="size-3.5 text-[var(--fg-muted)]" />
                <span>{t("copyLlms")}</span>
              </Command.Item>

              <Command.Item
                value="open llms markdown"
                onSelect={() => {
                  window.open("/llms.txt", "_blank", "noopener,noreferrer");
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <FileCode2 className="size-3.5 text-[var(--fg-muted)]" />
                <span>{t("openLlms")}</span>
              </Command.Item>

              <Command.Item
                value="copy email 邮箱"
                onSelect={() => copyText(PROFILE.email, PROFILE.email)}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
              >
                <Copy className="size-3.5 text-[var(--fg-muted)]" />
                <span>{t("copyEmail")}</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={t("groupProjects")}
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[var(--fg-dim)]"
            >
              {PROJECTS.slice(0, 8).map((p) => (
                <Command.Item
                  key={p.id}
                  value={`${p.title} ${p.stack.join(" ")}`}
                  onSelect={() => {
                    const href = p.liveUrl || p.repoUrl;
                    if (href)
                      window.open(href, "_blank", "noopener,noreferrer");
                    close();
                  }}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-[var(--fg)] aria-selected:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <span>{p.title}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--fg-dim)]">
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
