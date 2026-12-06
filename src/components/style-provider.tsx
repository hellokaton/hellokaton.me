"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type VisualWorld = "paper" | "cinema" | "playground";

interface WorldContextValue {
  world: VisualWorld;
  setWorld: (w: VisualWorld) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  cmdkOpen: boolean;
  setCmdkOpen: (v: boolean) => void;
}

const WorldContext = createContext<WorldContextValue | null>(null);
const VALID_WORLDS: VisualWorld[] = ["paper", "cinema", "playground"];

export function StyleProvider({ children }: { children: ReactNode }) {
  const [world, setWorldState] = useState<VisualWorld>("paper");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [cmdkOpen, setCmdkOpen] = useState<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("world") ||
      params.get("style")) as VisualWorld | null;
    if (q && VALID_WORLDS.includes(q)) {
      setWorldState(q);
      document.documentElement.dataset.world = q;
      localStorage.setItem("hk-world", q);
      return;
    }
    const saved = localStorage.getItem("hk-world") as VisualWorld | null;
    if (saved && VALID_WORLDS.includes(saved)) {
      setWorldState(saved);
      document.documentElement.dataset.world = saved;
    } else {
      document.documentElement.dataset.world = "paper";
    }
  }, []);

  const setWorld = useCallback((next: VisualWorld) => {
    setWorldState(next);
    document.documentElement.dataset.world = next;
    localStorage.setItem("hk-world", next);
    const url = new URL(window.location.href);
    url.searchParams.delete("style");
    url.searchParams.set("world", next);
    window.history.replaceState({}, "", url.toString());
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K, Escape to close, 1/2/3 to switch worlds
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCmdkOpen(false);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((o) => !o);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "1") setWorld("paper");
      else if (e.key === "2") setWorld("cinema");
      else if (e.key === "3") setWorld("playground");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setWorld]);

  return (
    <WorldContext.Provider
      value={{
        world,
        setWorld,
        soundEnabled,
        setSoundEnabled,
        cmdkOpen,
        setCmdkOpen,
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
