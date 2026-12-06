"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type VisualStyle = "architect" | "monolith" | "kinetic";
export type RenderMode = "hybrid" | "wireframe" | "points";

interface StyleContextValue {
  style: VisualStyle;
  setStyle: (s: VisualStyle) => void;
  renderMode: RenderMode;
  setRenderMode: (m: RenderMode) => void;
  cycleRenderMode: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  cmdkOpen: boolean;
  setCmdkOpen: (v: boolean) => void;
  terminalOpen: boolean;
  setTerminalOpen: (v: boolean) => void;
}

const StyleContext = createContext<StyleContextValue | null>(null);

const VALID_STYLES: VisualStyle[] = ["architect", "monolith", "kinetic"];

export function StyleProvider({ children }: { children: ReactNode }) {
  const [style, setStyleState] = useState<VisualStyle>("architect");
  const [renderMode, setRenderMode] = useState<RenderMode>("hybrid");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [cmdkOpen, setCmdkOpen] = useState<boolean>(false);
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);

  // Sync ?style= query param or localStorage on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("style") as VisualStyle | null;
    if (q && VALID_STYLES.includes(q)) {
      setStyleState(q);
      document.documentElement.dataset.style = q;
      localStorage.setItem("hk-style", q);
      return;
    }
    const saved = localStorage.getItem("hk-style") as VisualStyle | null;
    if (saved && VALID_STYLES.includes(saved)) {
      setStyleState(saved);
      document.documentElement.dataset.style = saved;
    } else {
      document.documentElement.dataset.style = "architect";
    }
  }, []);

  const setStyle = useCallback((next: VisualStyle) => {
    setStyleState(next);
    document.documentElement.dataset.style = next;
    localStorage.setItem("hk-style", next);
    const url = new URL(window.location.href);
    url.searchParams.set("style", next);
    window.history.replaceState({}, "", url.toString());
  }, []);

  const cycleRenderMode = useCallback(() => {
    setRenderMode((prev) =>
      prev === "hybrid"
        ? "wireframe"
        : prev === "wireframe"
          ? "points"
          : "hybrid",
    );
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K for Command Palette, W for 3D Wireframe, 1/2/3 for styles
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((o) => !o);
        return;
      }

      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.toLowerCase() === "w") {
        cycleRenderMode();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cycleRenderMode]);

  return (
    <StyleContext.Provider
      value={{
        style,
        setStyle,
        renderMode,
        setRenderMode,
        cycleRenderMode,
        soundEnabled,
        setSoundEnabled,
        cmdkOpen,
        setCmdkOpen,
        terminalOpen,
        setTerminalOpen,
      }}
    >
      {children}
    </StyleContext.Provider>
  );
}

export function useVisualStyle() {
  const ctx = useContext(StyleContext);
  if (!ctx) {
    throw new Error("useVisualStyle must be used inside StyleProvider");
  }
  return ctx;
}
