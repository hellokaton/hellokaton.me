import type { ColorTheme, ThreeStudioHandle } from "@/lib/three-studio";

type Locale = "zh" | "en";

const rootEl = document.getElementById("atelier-root");
if (rootEl) {
  const locale: Locale = rootEl.dataset.locale === "en" ? "en" : "zh";
  const zh = locale === "zh";

  const getTheme = (): ColorTheme =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark";

  let threeHandle: ThreeStudioHandle | null = null;
  let threeLoading = false;
  let currentScreenImage = "/images/artifox_hero.webp";

  const syncThemeLinks = (theme: ColorTheme) => {
    const suffix = theme === "light" ? "?theme=light" : "";
    document
      .querySelectorAll<HTMLAnchorElement>("a[data-base-href]")
      .forEach((a) => {
        const base = a.dataset.baseHref;
        if (base) a.setAttribute("href", `${base}${suffix}`);
      });
  };

  const toggleTheme = () => {
    const next: ColorTheme = getTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("hk-theme-v12", next);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.set("theme", next);
    window.history.replaceState({}, "", url.toString());
    syncThemeLinks(next);
    threeHandle?.setTheme(next);
  };

  syncThemeLinks(getTheme());

  /* ---- 1. Lazy Three.js 3D Monitor Upgrade (Zero First-Paint Cost) ---- */
  const stageEl = document.getElementById("hero-3d-stage");
  const underlayEl = document.getElementById("hero-monitor-underlay");
  const mountEl = document.getElementById("hero-3d-mount");
  const screenImgEl = document.getElementById(
    "hero-screen-img",
  ) as HTMLImageElement | null;

  const initThree = () => {
    if (threeLoading || threeHandle || !mountEl) return;
    threeLoading = true;
    import("@/lib/three-studio")
      .then(({ mountThreeStudio }) => {
        if (!mountEl) return;
        threeHandle = mountThreeStudio(mountEl, {
          theme: getTheme(),
          screenImage: currentScreenImage,
          onReady: () => {
            mountEl.classList.remove("opacity-0");
            mountEl.classList.add("opacity-100");
            if (underlayEl) {
              underlayEl.classList.remove("opacity-100");
              underlayEl.classList.add("opacity-0", "pointer-events-none");
              underlayEl.setAttribute("aria-hidden", "true");
            }
          },
        });
      })
      .catch(() => {
        threeLoading = false;
      });
  };

  // Upgrade immediately if the user hovers/touches the 3D monitor stage
  stageEl?.addEventListener("pointerenter", initThree, { once: true });
  stageEl?.addEventListener("pointerdown", initThree, { once: true });
  stageEl?.addEventListener("touchstart", initThree, {
    once: true,
    passive: true,
  });

  // Also upgrade gently in idle time well AFTER window.load so LCP/TBT stay untouched
  const scheduleIdle3d = () => {
    const startAfterPaint = () => {
      const win = window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number },
        ) => number;
      };
      if (win.requestIdleCallback) {
        win.requestIdleCallback(initThree, { timeout: 2200 });
      } else {
        setTimeout(initThree, 800);
      }
    };
    setTimeout(startAfterPaint, 900);
  };

  if (document.readyState === "complete") {
    scheduleIdle3d();
  } else {
    window.addEventListener("load", scheduleIdle3d, { once: true });
  }

  // Screen switcher buttons work instantaneously at 0ms (CSS underlay + 3D sync)
  const screenBtns = document.querySelectorAll<HTMLButtonElement>(
    "[data-screen-image]",
  );
  screenBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.dataset.screenImage;
      const label = btn.dataset.screenLabel || "";
      if (!img) return;
      currentScreenImage = img;
      if (screenImgEl) {
        screenImgEl.src = img;
        screenImgEl.alt = label;
      }
      screenBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("border-[var(--accent)]", active);
        b.classList.toggle("bg-[var(--accent-soft)]", active);
        b.classList.toggle("text-[var(--accent)]", active);
        b.classList.toggle("border-[var(--border)]", !active);
        b.classList.toggle("bg-[var(--surface)]", !active);
        b.classList.toggle("text-[var(--fg-muted)]", !active);
      });
      if (threeHandle) {
        threeHandle.setScreen(img);
      } else {
        initThree();
      }
    });
  });

  /* ---- 2. Delegated Spotlight Glow + Subtle 3D Tilt (Zero motion/react) ---- */
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (finePointer) {
    document
      .querySelectorAll<HTMLElement>(".spotlight-card")
      .forEach((card) => {
        const hasTilt = card.hasAttribute("data-tilt") && !reducedMotion;
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);
          if (hasTilt && rect.width > 0 && rect.height > 0) {
            const rx = (0.5 - y / rect.height) * 7.2;
            const ry = (x / rect.width - 0.5) * 7.2;
            card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
          }
        });
        card.addEventListener("mouseleave", () => {
          if (hasTilt) card.style.transform = "";
        });
      });

    if (!reducedMotion) {
      document.querySelectorAll<HTMLElement>(".magnetic-cta").forEach((el) => {
        el.addEventListener("mousemove", (e) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        el.addEventListener("mouseleave", () => {
          el.style.transform = "";
        });
      });
    }
  }

  /* ---- 3. Eyebrow TextScramble on Hover ---- */
  const scrambleEl = document.querySelector<HTMLElement>("[data-scramble]");
  if (scrambleEl && !reducedMotion) {
    const target = scrambleEl.dataset.scramble || scrambleEl.textContent || "";
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-·";
    let raf = 0;
    scrambleEl.addEventListener("mouseenter", () => {
      cancelAnimationFrame(raf);
      let frame = 0;
      const total = 14;
      const step = () => {
        frame++;
        const locked = Math.floor((frame / total) * target.length);
        let out = "";
        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          out +=
            i < locked || ch === " "
              ? ch
              : glyphs[Math.floor(Math.random() * glyphs.length)];
        }
        scrambleEl.textContent = out;
        if (frame < total) raf = requestAnimationFrame(step);
        else scrambleEl.textContent = target;
      };
      raf = requestAnimationFrame(step);
    });
  }

  /* ---- 4. Interactive 52-Week GitHub Heatmap ---- */
  const hmGrid = document.getElementById("hm-grid");
  const hmReadout = document.getElementById("hm-readout");
  const hmPeaksBtn = document.getElementById("hm-peaks-btn");

  if (hmGrid && hmReadout) {
    const defaultLabel = hmReadout.textContent || "";
    const showCell = (target: EventTarget | null) => {
      const btn = (target as HTMLElement | null)?.closest<HTMLElement>(
        ".hm-cell",
      );
      if (!btn) return;
      const d = btn.dataset.d;
      const c = btn.dataset.c;
      if (d && c !== undefined) {
        hmReadout.textContent = zh
          ? `${d} · ${c} 次贡献`
          : `${d} · ${c} contributions`;
      }
    };
    hmGrid.addEventListener("mouseover", (e) => showCell(e.target));
    hmGrid.addEventListener("focusin", (e) => showCell(e.target));
    hmGrid.addEventListener("mouseleave", () => {
      hmReadout.textContent = defaultLabel;
    });
  }

  hmPeaksBtn?.addEventListener("click", () => {
    if (!hmGrid) return;
    const next = hmGrid.dataset.peaks === "1" ? "0" : "1";
    hmGrid.dataset.peaks = next;
    const on = next === "1";
    hmPeaksBtn.setAttribute("aria-pressed", String(on));
    hmPeaksBtn.classList.toggle("border-[var(--accent)]", on);
    hmPeaksBtn.classList.toggle("bg-[var(--accent-soft)]", on);
    hmPeaksBtn.classList.toggle("text-[var(--accent)]", on);
    hmPeaksBtn.classList.toggle("border-[var(--border)]", !on);
    hmPeaksBtn.classList.toggle("bg-[var(--surface)]", !on);
    hmPeaksBtn.classList.toggle("text-[var(--fg-muted)]", !on);
  });

  /* ---- 5. OSS Clone Button Clipboard Copy ---- */
  document
    .querySelectorAll<HTMLButtonElement>("[data-clone-repo]")
    .forEach((btn) => {
      const repo = btn.dataset.cloneRepo;
      if (!repo) return;
      const origHtml = btn.innerHTML;
      btn.addEventListener("click", async () => {
        const cmd = `git clone https://github.com/${repo}.git`;
        let ok = false;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(cmd);
            ok = true;
          }
        } catch {}
        if (!ok) {
          try {
            const ta = document.createElement("textarea");
            ta.value = cmd;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            ok = document.execCommand("copy");
            ta.remove();
          } catch {}
        }
        if (ok) {
          btn.innerHTML = `<svg class="size-3 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span class="text-[var(--accent)]">${zh ? "已复制" : "Copied"}</span>`;
          setTimeout(() => {
            btn.innerHTML = origHtml;
          }, 1500);
        }
      });
    });

  /* ---- 6. Live UTC+8 Studio Clock ---- */
  const clockEl = document.getElementById("utc8-clock-text");
  if (clockEl) {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Shanghai",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      clockEl.textContent = `UTC+8 ${fmt.format(new Date())}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---- 7. Theme, Command Menu (⌘K) & Agent Markdown View (M) ---- */
  let overlaysPromise: Promise<typeof import("@/lib/atelier-overlays")> | null =
    null;
  const loadOverlays = () => {
    if (!overlaysPromise) {
      overlaysPromise = import("@/lib/atelier-overlays");
    }
    return overlaysPromise;
  };

  document.querySelectorAll("[data-toggle-theme]").forEach((el) => {
    el.addEventListener("click", toggleTheme);
  });

  document.querySelectorAll("[data-open-cmdk]").forEach((el) => {
    el.addEventListener("click", () => {
      void loadOverlays().then((m) =>
        m.openCommandMenu(locale, { onToggleTheme: toggleTheme }),
      );
    });
  });

  document.querySelectorAll("[data-toggle-agent]").forEach((el) => {
    el.addEventListener("click", () => {
      void loadOverlays().then((m) => m.toggleAgentView(locale));
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (overlaysPromise) {
        void overlaysPromise.then((m) => {
          m.closeCommandMenu();
          m.closeAgentView();
        });
      }
      return;
    }

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      void loadOverlays().then((m) =>
        m.openCommandMenu(locale, { onToggleTheme: toggleTheme }),
      );
      return;
    }

    const target = e.target as HTMLElement | null;
    const isInput =
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable);
    if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key.toLowerCase() === "d") {
      toggleTheme();
    } else if (e.key.toLowerCase() === "m") {
      void loadOverlays().then((m) => m.toggleAgentView(locale));
    }
  });

  if (new URLSearchParams(window.location.search).get("cmdk") === "1") {
    void loadOverlays().then((m) =>
      m.openCommandMenu(locale, { onToggleTheme: toggleTheme }),
    );
  }
}
