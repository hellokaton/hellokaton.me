"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ColorTheme = "light" | "dark";

interface ThemeContextValue {
  theme: ColorTheme;
  setTheme: (t: ColorTheme) => void;
  toggleTheme: () => void;
  cmdkOpen: boolean;
  setCmdkOpen: (v: boolean) => void;
  agentMode: boolean;
  setAgentMode: (v: boolean) => void;
  toggleAgentMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function StyleProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ColorTheme>("dark");
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [agentMode, setAgentMode] = useState(false);

  useEffect(() => {
    const htmlTheme = document.documentElement.dataset.theme as
      | ColorTheme
      | undefined;
    if (htmlTheme === "dark" || htmlTheme === "light") {
      setThemeState(htmlTheme);
    }
    const params = new URLSearchParams(window.location.search);
    if (params.get("cmdk") === "1") {
      setCmdkOpen(true);
    }
  }, []);

  const setTheme = useCallback((next: ColorTheme) => {
    setThemeState(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("hk-theme-v12", next);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set("theme", next);
    window.history.replaceState({}, "", url.toString());
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ColorTheme = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("hk-theme-v12", next);
      } catch {}
      const url = new URL(window.location.href);
      url.searchParams.set("theme", next);
      window.history.replaceState({}, "", url.toString());
      return next;
    });
  }, []);

  const toggleAgentMode = useCallback(() => {
    setAgentMode((v) => !v);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCmdkOpen(false);
        setAgentMode(false);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((o) => !o);
        return;
      }

      if (cmdkOpen) return;

      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.toLowerCase() === "d") toggleTheme();
      else if (e.key.toLowerCase() === "m") toggleAgentMode();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cmdkOpen, toggleTheme, toggleAgentMode]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        cmdkOpen,
        setCmdkOpen,
        agentMode,
        setAgentMode,
        toggleAgentMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useVisualWorld() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useVisualWorld must be used inside StyleProvider");
  }
  return ctx;
}
