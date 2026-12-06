"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type VisualWorld = "obsidian" | "solaris" | "blueprint";
export type ColorTheme = "light" | "dark";

interface WorldContextValue {
  world: VisualWorld;
  setWorld: (w: VisualWorld) => void;
  theme: ColorTheme;
  setTheme: (t: ColorTheme) => void;
  toggleTheme: () => void;
  cmdkOpen: boolean;
  setCmdkOpen: (v: boolean) => void;
  agentMode: boolean;
  setAgentMode: (v: boolean) => void;
  toggleAgentMode: () => void;
  hydrated: boolean;
}

const WorldContext = createContext<WorldContextValue | null>(null);
const VALID_WORLDS: VisualWorld[] = ["obsidian", "solaris", "blueprint"];

export function StyleProvider({ children }: { children: ReactNode }) {
  const [world, setWorldState] = useState<VisualWorld>("obsidian");
  const [theme, setThemeState] = useState<ColorTheme>("dark");
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [agentMode, setAgentMode] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const htmlWorld = document.documentElement.dataset.world as
      | VisualWorld
      | undefined;
    const htmlTheme = document.documentElement.dataset.theme as
      | ColorTheme
      | undefined;

    if (htmlWorld && VALID_WORLDS.includes(htmlWorld)) {
      setWorldState(htmlWorld);
    }
    if (htmlTheme === "dark" || htmlTheme === "light") {
      setThemeState(htmlTheme);
    }
    const params = new URLSearchParams(window.location.search);
    if (params.get("cmdk") === "1") {
      setCmdkOpen(true);
    }
    setHydrated(true);
  }, []);

  const setTheme = useCallback((next: ColorTheme) => {
    setThemeState(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("hk-theme-v7", next);
    const url = new URL(window.location.href);
    url.searchParams.set("theme", next);
    window.history.replaceState({}, "", url.toString());
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ColorTheme = prev === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("hk-theme-v7", next);
      const url = new URL(window.location.href);
      url.searchParams.set("theme", next);
      window.history.replaceState({}, "", url.toString());
      return next;
    });
  }, []);

  const toggleAgentMode = useCallback(() => {
    setAgentMode((v) => !v);
  }, []);

  const setWorld = useCallback((next: VisualWorld) => {
    setWorldState(next);
    setAgentMode(false);
    document.documentElement.dataset.world = next;
    localStorage.setItem("hk-world-v7", next);

    const url = new URL(window.location.href);
    url.searchParams.delete("style");
    url.searchParams.set("world", next);
    window.history.replaceState({}, "", url.toString());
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

      if (e.key === "1") setWorld("obsidian");
      else if (e.key === "2") setWorld("solaris");
      else if (e.key === "3") setWorld("blueprint");
      else if (e.key.toLowerCase() === "d") toggleTheme();
      else if (e.key.toLowerCase() === "m") toggleAgentMode();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cmdkOpen, setWorld, toggleTheme, toggleAgentMode]);

  return (
    <WorldContext.Provider
      value={{
        world,
        setWorld,
        theme,
        setTheme,
        toggleTheme,
        cmdkOpen,
        setCmdkOpen,
        agentMode,
        setAgentMode,
        toggleAgentMode,
        hydrated,
      }}
    >
      {children}
    </WorldContext.Provider>
  );
}

export function useVisualWorld() {
  const ctx = useContext(WorldContext);
  if (!ctx) {
    throw new Error("useVisualWorld must be used inside StyleProvider");
  }
  return ctx;
}
