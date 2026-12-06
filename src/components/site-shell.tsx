"use client";

import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";
import { CommandMenu } from "@/components/command-menu";
import { useVisualWorld, type VisualWorld } from "@/components/style-provider";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

interface SiteShellProps {
  locale: "en" | "zh";
  children: ReactNode;
}

const WORLDS: VisualWorld[] = ["minimalist", "framed", "devtool"];

export function SiteShell({ locale, children }: SiteShellProps) {
  const tNav = useTranslations("nav");
  const tWorlds = useTranslations("worlds");
  const pathname = usePathname();
  const router = useRouter();
  const { world, setWorld } = useVisualWorld();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLocale = () => {
    router.replace(pathname, { locale: locale === "zh" ? "en" : "zh" });
  };

  const containerWidth =
    world === "minimalist"
      ? "max-w-[740px]"
      : world === "framed"
        ? "max-w-[960px]"
        : "max-w-[1060px]";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      {/* Slim harmonized top utility bar with spring shared-element world switcher */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-xl">
        <div
          className={`mx-auto ${containerWidth} px-5 sm:px-6 h-14 flex items-center justify-between gap-3 transition-[max-width] duration-300`}
        >
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold tracking-tight text-[var(--fg)]"
          >
            <span className="inline-flex size-5 items-center justify-center rounded-md bg-[var(--cta-bg)] text-[var(--cta-fg)] font-mono text-[11px] font-bold">
              K
            </span>
            <span className="hidden sm:inline">hellokaton</span>
          </Link>

          {/* Spring Shared-Element Style Switcher (1 / 2 / 3) */}
          <div
            role="tablist"
            aria-label="Design Style Switcher"
            className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 shadow-2xs"
          >
            {WORLDS.map((w) => {
              const active = world === w;
              return (
                <button
                  key={w}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setWorld(w)}
                  className={`relative min-h-[30px] px-3 sm:px-3.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-[var(--cta-fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-world-pill"
                      transition={{
                        type: "spring",
                        stiffness: 440,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--cta-bg)]"
                    />
                  )}
                  <span className="relative z-10">{tWorlds(w)}</span>
                </button>
              );
            })}
          </div>

          {/* Right concise nav */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 text-xs font-medium text-[var(--fg-muted)]"
          >
            <Link
              href="/projects"
              className={`px-2.5 py-2 min-h-[38px] inline-flex items-center rounded-lg hover:text-[var(--fg)] transition-colors ${pathname === "/projects" ? "text-[var(--fg)]" : ""}`}
            >
              {tNav("work")}
            </Link>
            <a
              href={`/${locale}#oss`}
              className="px-2.5 py-2 min-h-[38px] inline-flex items-center rounded-lg hover:text-[var(--fg)] transition-colors"
            >
              {tNav("oss")}
            </a>
            <button
              type="button"
              onClick={toggleLocale}
              className="ml-1 px-2.5 py-1.5 min-h-[34px] inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              {locale === "zh" ? "EN" : "中文"}
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-1">
            <button
              type="button"
              onClick={toggleLocale}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-xs font-mono font-medium text-[var(--fg)] cursor-pointer"
            >
              {locale === "zh" ? "EN" : "中"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? tNav("close") : tNav("menu")}
              aria-expanded={mobileMenuOpen}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[var(--fg)] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] px-5 py-3 flex flex-col gap-1"
          >
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[42px] px-3 flex items-center text-sm font-medium text-[var(--fg)] rounded-lg"
            >
              {tNav("allWork")}
            </Link>
            <a
              href={`/${locale}#oss`}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[42px] px-3 flex items-center text-sm font-medium text-[var(--fg)] rounded-lg"
            >
              {tNav("oss")}
            </a>
            <a
              href={`/${locale}#contact`}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[42px] px-3 flex items-center text-sm font-medium text-[var(--fg)] rounded-lg"
            >
              {tNav("contact")}
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <CommandMenu locale={locale} />
    </div>
  );
}
