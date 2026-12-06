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
  Palette,
  Search,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { PROFILE, PROJECTS } from "@/data/profile";
import { usePathname, useRouter } from "@/i18n/navigation";
import { playChime, playTick } from "@/lib/sound";

export function CommandMenu({ locale }: { locale: "en" | "zh" }) {
  const t = useTranslations("cmdk");
  const tWorlds = useTranslations("worlds");
  const router = useRouter();
  const pathname = usePathname();
  const { cmdkOpen, setCmdkOpen, world, setWorld, soundEnabled } =
    useVisualWorld();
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

  const switchWorld = (next: VisualWorld) => {
    playChime(soundEnabled);
    setWorld(next);
    close();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/55 backdrop-blur-sm"
      onClick={close}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          <div className="flex items-center border-b border-[var(--border)] px-4">
            <Search className="size-4 text-[var(--fg-muted)] mr-3 shrink-0" />
            <Command.Input
              autoFocus
              placeholder={t("placeholder")}
              className="h-13 w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:outline-none"
            />
            {copiedMsg && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 shrink-0 mr-2">
                <Check className="size-3.5" /> {copiedMsg}
              </span>
            )}
            <button
              type="button"
              onClick={close}
              className="px-2 py-1 rounded border border-[var(--border)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
            >
              ESC
            </button>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2.5 text-sm">
            <Command.Empty className="py-8 text-center text-sm text-[var(--fg-muted)]">
              {t("empty")}
            </Command.Empty>

            <Command.Group
              heading={t("groupWorld")}
              className="mb-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--fg-muted)]"
            >
              {(["minimalist", "framed", "devtool"] as const).map((w) => (
                <Command.Item
                  key={w}
                  value={`world ${w} ${tWorlds(w)}`}
                  onSelect={() => switchWorld(w)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Palette className="size-4 text-[var(--fg-muted)]" />
                    <span>{tWorlds(w)}</span>
                  </span>
                  {world === w && (
                    <span className="font-mono text-xs text-[var(--fg-muted)]">
                      Active
                    </span>
                  )}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading={t("groupNav")}
              className="mb-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--fg-muted)]"
            >
              <Command.Item
                value="home 首页"
                onSelect={() => {
                  playTick(soundEnabled);
                  router.push("/");
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Home className="size-4 text-[var(--fg-muted)]" />
                <span>/{locale}</span>
              </Command.Item>
              <Command.Item
                value="projects 作品"
                onSelect={() => {
                  playTick(soundEnabled);
                  router.push("/projects");
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <FolderKanban className="size-4 text-[var(--fg-muted)]" />
                <span>/{locale}/projects</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={t("groupActions")}
              className="mb-2 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--fg-muted)]"
            >
              <Command.Item
                value="language english chinese 语言"
                onSelect={() => {
                  router.replace(pathname, {
                    locale: locale === "zh" ? "en" : "zh",
                  });
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Languages className="size-4 text-[var(--fg-muted)]" />
                <span>{t("toggleLang")}</span>
              </Command.Item>
              <Command.Item
                value="copy llms curl"
                onSelect={() =>
                  copyText(`curl -s ${PROFILE.url}/llms.txt`, "/llms.txt")
                }
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Copy className="size-4 text-[var(--fg-muted)]" />
                <span>{t("copyLlms")}</span>
              </Command.Item>
              <Command.Item
                value="open llms"
                onSelect={() => {
                  window.open("/llms.txt", "_blank", "noopener,noreferrer");
                  close();
                }}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <FileCode2 className="size-4 text-[var(--fg-muted)]" />
                <span>{t("openLlms")}</span>
              </Command.Item>
              <Command.Item
                value="copy email"
                onSelect={() => copyText(PROFILE.email, PROFILE.email)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
              >
                <Copy className="size-4 text-[var(--fg-muted)]" />
                <span>{t("copyEmail")}</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading={t("groupProjects")}
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--fg-muted)]"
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
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-[var(--fg)] aria-selected:bg-[var(--surface-alt)] cursor-pointer"
                >
                  <span>{p.title}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                    {p.metric} <ArrowUpRight className="size-3.5" />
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
