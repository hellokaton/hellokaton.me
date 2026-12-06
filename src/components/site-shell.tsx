"use client";

import {
  Command as CommandIcon,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { type ReactNode, useEffect, useState } from "react";
import { CommandMenu } from "@/components/command-menu";
import { useVisualStyle, type VisualStyle } from "@/components/style-provider";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { playChime, playTick } from "@/lib/sound";

interface SiteShellProps {
  locale: "en" | "zh";
  children: ReactNode;
}

const STYLE_KEYS: VisualStyle[] = ["architect", "monolith", "kinetic"];

export function SiteShell({ locale, children }: SiteShellProps) {
  const tNav = useTranslations("nav");
  const tStyles = useTranslations("styles");
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { style, setStyle, soundEnabled, setSoundEnabled, setCmdkOpen } =
    useVisualStyle();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const containerMax =
    style === "kinetic"
      ? "max-w-6xl"
      : style === "monolith"
        ? "max-w-5xl"
        : "max-w-4xl";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      {/* Hairline scroll progress rail */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
      />

      {/* Sticky Top Architectural Navigation */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/82 backdrop-blur-md">
        <div
          className={`mx-auto ${containerMax} px-4 sm:px-6 h-14 flex items-center justify-between gap-3 transition-all duration-300`}
        >
          {/* Left: Custom Geometric HK Monogram + Primary Links */}
          <div className="flex items-center gap-5">
            <Link
              href="/"
              onClick={() => playTick(soundEnabled, 760)}
              className="flex items-center gap-2.5 group"
            >
              <span className="inline-flex size-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-bold tracking-tighter text-[var(--accent)] group-hover:border-[var(--accent)] transition-colors">
                HK
              </span>
              <span className="font-mono text-xs font-semibold tracking-tight text-[var(--fg)] hidden sm:inline">
                hellokaton
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-4 text-xs font-medium text-[var(--fg-muted)]">
              <Link
                href="/"
                className={`hover:text-[var(--fg)] transition-colors ${pathname === "/" ? "text-[var(--fg)]" : ""}`}
              >
                {tNav("overview")}
              </Link>
              <Link
                href="/projects"
                className={`hover:text-[var(--fg)] transition-colors ${pathname === "/projects" ? "text-[var(--fg)]" : ""}`}
              >
                {tNav("work")}
              </Link>
              <a
                href={`/${locale}#oss`}
                className="hover:text-[var(--fg)] transition-colors"
              >
                {tNav("oss")}
              </a>
              <a
                href={`/${locale}#terminal`}
                className="hover:text-[var(--fg)] transition-colors"
              >
                {tNav("terminal")}
              </a>
            </nav>
          </div>

          {/* Center/Right: Live 3-Style Preview Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              role="tablist"
              aria-label={tNav("styleLabel")}
              className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5"
            >
              {STYLE_KEYS.map((s) => {
                const active = style === s;
                return (
                  <button
                    key={s}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playChime(soundEnabled);
                      setStyle(s);
                    }}
                    className={`relative px-2 sm:px-2.5 py-1 rounded-md font-mono text-[10.5px] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[var(--surface)] text-[var(--fg)] shadow-xs font-semibold"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {tStyles(s)}
                  </button>
                );
              })}
            </div>

            {/* Command Palette trigger */}
            <button
              type="button"
              onClick={() => {
                playTick(soundEnabled, 820);
                setCmdkOpen(true);
              }}
              aria-label="Open command menu"
              className="hidden sm:inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[10.5px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <CommandIcon className="size-3" />
              <span>K</span>
            </button>

            {/* Locale toggle */}
            <button
              type="button"
              onClick={() => {
                playTick(soundEnabled, 680);
                router.replace(pathname, {
                  locale: locale === "zh" ? "en" : "zh",
                });
              }}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[10.5px] font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {locale === "zh" ? "EN" : "中"}
            </button>

            {/* Sound toggle */}
            <button
              type="button"
              onClick={() => setSoundEnabled(!soundEnabled)}
              aria-label="Toggle sound"
              className="hidden sm:inline-flex size-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="size-3.5" />
              ) : (
                <VolumeX className="size-3.5" />
              )}
            </button>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => {
                playTick(soundEnabled, 620);
                setTheme(resolvedTheme === "dark" ? "light" : "dark");
              }}
              aria-label="Toggle theme"
              className="inline-flex size-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              {mounted && resolvedTheme === "light" ? (
                <Moon className="size-3.5" />
              ) : (
                <Sun className="size-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <CommandMenu locale={locale} />
    </div>
  );
}
