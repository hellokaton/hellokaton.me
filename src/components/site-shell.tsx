"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { CommandMenu } from "@/components/command-menu";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { playChime, playTick } from "@/lib/sound";

interface SiteShellProps {
  locale: "en" | "zh";
  children: ReactNode;
}

const WORLDS: VisualWorld[] = ["paper", "cinema", "playground"];

export function SiteShell({ locale, children }: SiteShellProps) {
  const tNav = useTranslations("nav");
  const tWorlds = useTranslations("worlds");
  const pathname = usePathname();
  const router = useRouter();
  const { world, setWorld, soundEnabled } = useVisualWorld();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLocale = () => {
    playTick(soundEnabled, 680);
    router.replace(pathname, { locale: locale === "zh" ? "en" : "zh" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      {/* Quiet, restrained top bar — max 4 clear decisions, >=44px touch targets */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => {
              playTick(soundEnabled, 740);
              setMobileMenuOpen(false);
            }}
            className="inline-flex items-center gap-2.5 min-h-[44px] text-base font-semibold tracking-tight text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
          >
            <span
              className={
                world === "paper"
                  ? "font-serif text-xl font-normal"
                  : world === "cinema"
                    ? "font-display font-bold tracking-wide uppercase text-sm"
                    : "font-hardware font-bold tracking-tight"
              }
            >
              Katon
            </span>
          </Link>

          {/* Desktop Navigation — clean 4 items */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 text-sm font-medium text-[var(--fg-muted)]"
          >
            <Link
              href="/projects"
              className={`px-3.5 py-2.5 min-h-[44px] inline-flex items-center rounded-lg hover:text-[var(--fg)] transition-colors ${pathname === "/projects" ? "text-[var(--fg)] font-semibold" : ""}`}
            >
              {tNav("work")}
            </Link>
            <a
              href={`/${locale}#oss`}
              className="px-3.5 py-2.5 min-h-[44px] inline-flex items-center rounded-lg hover:text-[var(--fg)] transition-colors"
            >
              {tNav("oss")}
            </a>
            <a
              href={`/${locale}#contact`}
              className="px-3.5 py-2.5 min-h-[44px] inline-flex items-center rounded-lg hover:text-[var(--fg)] transition-colors"
            >
              {tNav("contact")}
            </a>
            <button
              type="button"
              onClick={toggleLocale}
              className="ml-2 px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-lg border border-[var(--border)] text-sm font-medium text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {locale === "zh" ? "English" : "中文"}
            </button>
          </nav>

          {/* Mobile Controls — >=44x44px hit targets */}
          <div className="flex md:hidden items-center gap-1">
            <button
              type="button"
              onClick={toggleLocale}
              className="min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center rounded-lg text-sm font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
            >
              {locale === "zh" ? "EN" : "中"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? tNav("close") : tNav("menu")}
              aria-expanded={mobileMenuOpen}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[var(--fg)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-5 py-3 flex flex-col gap-1"
          >
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] px-3 flex items-center text-base font-medium text-[var(--fg)] rounded-lg hover:bg-[var(--surface-alt)]"
            >
              {tNav("allWork")}
            </Link>
            <a
              href={`/${locale}#oss`}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] px-3 flex items-center text-base font-medium text-[var(--fg)] rounded-lg hover:bg-[var(--surface-alt)]"
            >
              {tNav("oss")}
            </a>
            <a
              href={`/${locale}#contact`}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] px-3 flex items-center text-base font-medium text-[var(--fg)] rounded-lg hover:bg-[var(--surface-alt)]"
            >
              {tNav("contact")}
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1 pb-24">{children}</main>

      {/* Floating 3-World Direction Preview Switcher (isolated from main header) */}
      <div
        role="tablist"
        aria-label="Visual World Preview"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 backdrop-blur-md p-1.5 shadow-xl"
      >
        {WORLDS.map((w) => {
          const active = world === w;
          return (
            <button
              key={w}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                playChime(soundEnabled);
                setWorld(w);
              }}
              className={`min-h-[38px] px-3.5 sm:px-4 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-[var(--cta-bg)] text-[var(--cta-fg)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {tWorlds(w)}
            </button>
          );
        })}
      </div>

      <CommandMenu locale={locale} />
    </div>
  );
}
