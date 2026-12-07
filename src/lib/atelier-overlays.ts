import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { buildLlmsTxt, buildMarkdownMirror } from "@/lib/llms";

type Locale = "zh" | "en";

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* =========================================================
   1. On-Demand Agent Markdown View (/zh.md, /en.md, /llms.txt)
   ========================================================= */

let agentOverlayEl: HTMLDivElement | null = null;

export function isAgentViewOpen(): boolean {
  return Boolean(agentOverlayEl);
}

export function closeAgentView(): void {
  if (!agentOverlayEl) return;
  agentOverlayEl.remove();
  agentOverlayEl = null;
  const mainShell = document.getElementById("atelier-main-shell");
  if (mainShell) mainShell.style.display = "";
  document
    .querySelectorAll<HTMLButtonElement>("[data-dock-agent]")
    .forEach((btn) => {
      btn.setAttribute("aria-pressed", "false");
      btn.classList.remove("bg-[var(--cta-bg)]", "text-[var(--cta-fg)]");
      btn.classList.add(
        "text-[var(--fg-muted)]",
        "hover:text-[var(--fg)]",
        "hover:bg-[var(--surface-alt)]",
      );
    });
}

export function toggleAgentView(locale: Locale, forceState?: boolean): void {
  const open = forceState ?? !agentOverlayEl;
  if (!open) {
    closeAgentView();
    return;
  }
  if (agentOverlayEl) return;

  const zh = locale === "zh";
  let source: "mirror" | "llms" = "mirror";

  const mainShell = document.getElementById("atelier-main-shell");
  if (mainShell) mainShell.style.display = "none";

  document
    .querySelectorAll<HTMLButtonElement>("[data-dock-agent]")
    .forEach((btn) => {
      btn.setAttribute("aria-pressed", "true");
      btn.classList.add("bg-[var(--cta-bg)]", "text-[var(--cta-fg)]");
      btn.classList.remove(
        "text-[var(--fg-muted)]",
        "hover:text-[var(--fg)]",
        "hover:bg-[var(--surface-alt)]",
      );
    });

  const agentPrompt = zh
    ? `阅读 ${PROFILE.url}/llms.txt 并总结 Katon (@hellokaton) 的核心开源项目、AI 产品与技术方向。`
    : `Read ${PROFILE.url}/llms.txt and summarize Katon (@hellokaton)'s core open-source systems, AI products, and engineering focus.`;

  const wrapper = document.createElement("div");
  wrapper.id = "atelier-agent-view";
  wrapper.className =
    "mx-auto max-w-[820px] px-5 sm:px-8 pt-10 pb-28 min-h-dvh bg-[var(--bg)] text-[var(--fg)]";

  const render = () => {
    const content =
      source === "mirror" ? buildMarkdownMirror(locale) : buildLlmsTxt();
    const rawHref = source === "mirror" ? `/${locale}.md` : "/llms.txt";

    wrapper.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--border)]">
        <div class="flex items-center gap-3">
          <button type="button" data-av-back class="inline-flex items-center gap-1.5 h-9 px-3 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.97] transition-transform cursor-pointer">
            <svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
            ${zh ? "返回人类视图" : "Human View"}
          </button>
          <span class="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)]">
            <svg class="size-3.5 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
            AGENT VIEW
          </span>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" data-av-src="mirror" class="h-8 px-2.5 rounded-[2px] font-mono text-xs border transition-colors cursor-pointer ${
            source === "mirror"
              ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
              : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
          }">/${locale}.md</button>
          <button type="button" data-av-src="llms" class="h-8 px-2.5 rounded-[2px] font-mono text-xs border transition-colors cursor-pointer ${
            source === "llms"
              ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
              : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
          }">/llms.txt</button>
        </div>
      </div>

      <div class="mt-5 flex flex-wrap items-center gap-2">
        <button type="button" data-av-copy="md" class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[2px] bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-medium hover:opacity-90 active:scale-[0.97] transition-transform cursor-pointer">
          ${zh ? "复制完整 Markdown" : "Copy Markdown"}
        </button>
        <button type="button" data-av-copy="prompt" class="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.97] transition-transform cursor-pointer">
          ${zh ? "复制给你的 Agent" : "Copy Agent Prompt"}
        </button>
        <a href="${rawHref}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 h-9 px-3 rounded-[2px] border border-[var(--border)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]">
          Raw ↗
        </a>
      </div>

      <pre class="mt-5 p-5 sm:p-6 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs sm:text-[13px] leading-[1.75] text-[var(--fg)] overflow-x-auto whitespace-pre-wrap break-words"><code>${escapeHtml(content)}</code></pre>
    `;

    wrapper
      .querySelector("[data-av-back]")
      ?.addEventListener("click", closeAgentView);

    wrapper
      .querySelectorAll<HTMLButtonElement>("[data-av-src]")
      .forEach((b) => {
        b.addEventListener("click", () => {
          source = b.dataset.avSrc === "llms" ? "llms" : "mirror";
          render();
        });
      });

    wrapper
      .querySelector<HTMLButtonElement>('[data-av-copy="md"]')
      ?.addEventListener("click", async (e) => {
        const btn = e.currentTarget as HTMLButtonElement;
        if (await copyText(content)) {
          btn.textContent = zh ? "✓ 已复制 Markdown" : "✓ Copied Markdown";
          setTimeout(() => {
            btn.textContent = zh ? "复制完整 Markdown" : "Copy Markdown";
          }, 1600);
        }
      });

    wrapper
      .querySelector<HTMLButtonElement>('[data-av-copy="prompt"]')
      ?.addEventListener("click", async (e) => {
        const btn = e.currentTarget as HTMLButtonElement;
        if (await copyText(agentPrompt)) {
          btn.textContent = zh ? "✓ 已复制 Agent 提示词" : "✓ Copied Prompt";
          setTimeout(() => {
            btn.textContent = zh ? "复制给你的 Agent" : "Copy Agent Prompt";
          }, 1600);
        }
      });
  };

  render();
  const main = document.querySelector("main") || document.body;
  main.appendChild(wrapper);
  agentOverlayEl = wrapper;
  window.scrollTo({ top: 0, behavior: "instant" });
}

/* =========================================================
   2. On-Demand Raycast / Linear Command Palette (⌘K)
   ========================================================= */

interface CmdEntry {
  group: "actions" | "artifacts" | "oss";
  title: string;
  subtitle?: string;
  meta?: string;
  kbd?: string;
  searchText: string;
  monoTitle?: boolean;
  run: () => void | Promise<void>;
}

let cmdkEl: HTMLDivElement | null = null;
let prevBodyOverflow = "";

export function isCommandMenuOpen(): boolean {
  return Boolean(cmdkEl);
}

export function closeCommandMenu(): void {
  if (!cmdkEl) return;
  cmdkEl.remove();
  cmdkEl = null;
  document.body.style.overflow = prevBodyOverflow;
}

export function openCommandMenu(
  locale: Locale,
  callbacks: { onToggleTheme: () => void },
): void {
  if (cmdkEl) {
    closeCommandMenu();
    return;
  }

  const zh = locale === "zh";
  const isDark = document.documentElement.dataset.theme !== "light";

  prevBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  const overlay = document.createElement("div");
  overlay.id = "atelier-cmdk";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Command Menu");
  overlay.className =
    "fixed inset-0 z-50 flex items-start justify-center pt-[10vh] sm:pt-[12vh] px-4 bg-black/65 backdrop-blur-md";

  let copiedBadgeEl: HTMLSpanElement | null = null;
  const flashCopy = async (text: string, label: string) => {
    if (await copyText(text)) {
      if (copiedBadgeEl) {
        copiedBadgeEl.textContent = `✓ ${label}`;
        copiedBadgeEl.style.display = "inline-flex";
      }
      setTimeout(closeCommandMenu, 650);
    }
  };

  const entries: CmdEntry[] = [
    {
      group: "actions",
      title: isDark
        ? zh
          ? "切换到浅色模式"
          : "Switch to Light Mode"
        : zh
          ? "切换到深色模式"
          : "Switch to Dark Mode",
      kbd: "D",
      searchText: "theme dark light 深色 浅色",
      run: () => {
        callbacks.onToggleTheme();
        closeCommandMenu();
      },
    },
    {
      group: "actions",
      title: zh
        ? "切换 Agent Markdown 视图 (/llms.txt)"
        : "Toggle Agent Markdown View (/llms.txt)",
      kbd: "M",
      searchText: "agent markdown llms.txt 源码视图",
      run: () => {
        closeCommandMenu();
        toggleAgentView(locale);
      },
    },
    {
      group: "actions",
      title: zh ? "Switch to English (/en)" : "切换到中文 (/zh)",
      searchText: "language english chinese 语言",
      run: () => {
        const next = zh ? "/en/" : "/zh/";
        window.location.href = `${next}${window.location.search}`;
      },
    },
    {
      group: "actions",
      title: zh
        ? `全部作品档案 (${PROJECTS.length})`
        : `All Artifacts Archive (${PROJECTS.length})`,
      searchText: "projects 全部作品 archive",
      run: () => {
        window.location.href = `/${locale}/projects/${window.location.search}`;
      },
    },
    {
      group: "actions",
      title: zh
        ? `复制邮箱 (${PROFILE.email})`
        : `Copy Email (${PROFILE.email})`,
      searchText: "copy email 邮箱",
      run: () => flashCopy(PROFILE.email, PROFILE.email),
    },
    {
      group: "actions",
      title: "curl -s https://hellokaton.me/llms.txt",
      monoTitle: true,
      searchText: "copy llms curl",
      run: () => flashCopy(`curl -s ${PROFILE.url}/llms.txt`, "/llms.txt"),
    },
    {
      group: "actions",
      title: "/llms.txt",
      monoTitle: true,
      meta: "↗",
      searchText: "open llms",
      run: () => {
        window.open("/llms.txt", "_blank", "noopener,noreferrer");
        closeCommandMenu();
      },
    },
    ...PROJECTS.map<CmdEntry>((p) => ({
      group: "artifacts",
      title: p.title,
      subtitle: p.subtitle[locale],
      meta: `${p.metric} ↗`,
      searchText: `${p.title} ${p.subtitle[locale]} ${p.stack.join(" ")}`,
      run: () => {
        const href = p.liveUrl || p.repoUrl;
        if (href) window.open(href, "_blank", "noopener,noreferrer");
        closeCommandMenu();
      },
    })),
    ...OSS_LEDGER.map<CmdEntry>((r) => ({
      group: "oss",
      title: r.fullName,
      subtitle: r.summary[locale],
      meta: `★ ${r.stars.toLocaleString()}`,
      monoTitle: true,
      searchText: `${r.fullName} ${r.summary[locale]}`,
      run: () => {
        window.open(r.url, "_blank", "noopener,noreferrer");
        closeCommandMenu();
      },
    })),
  ];

  overlay.innerHTML = `
    <div data-cmdk-card class="w-full max-w-[640px] overflow-hidden rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.7)]">
      <div class="flex items-center gap-3 border-b border-[var(--border)] px-4 h-[54px]">
        <svg class="size-4 text-[var(--accent)] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <input data-cmdk-input type="text" autocomplete="off" spellcheck="false" placeholder="${
          zh
            ? `搜索 ${PROJECTS.length} 件作品、开源仓或执行快捷操作...`
            : `Search ${PROJECTS.length} artifacts, repos, or actions...`
        }" class="h-full w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:outline-none" />
        <span data-cmdk-copied style="display:none" class="items-center gap-1 rounded-[2px] bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-500 shrink-0"></span>
        <button type="button" data-cmdk-esc class="h-6 px-2 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer shrink-0">ESC</button>
      </div>
      <div data-cmdk-list class="max-h-[400px] overflow-y-auto p-2"></div>
      <div class="flex items-center justify-between gap-4 border-t border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono text-xs text-[var(--fg-subtle)]">
        <div class="flex items-center gap-3">
          <span class="inline-flex items-center gap-1"><kbd class="px-1 py-0.5 rounded-[2px] border border-[var(--border)] bg-[var(--surface)]">↑↓</kbd><span>${zh ? "导航" : "Navigate"}</span></span>
          <span class="inline-flex items-center gap-1"><kbd class="px-1 py-0.5 rounded-[2px] border border-[var(--border)] bg-[var(--surface)]">↵</kbd><span>${zh ? "确认" : "Select"}</span></span>
        </div>
        <span>hellokaton.me</span>
      </div>
    </div>
  `;

  overlay.addEventListener("click", closeCommandMenu);
  overlay
    .querySelector("[data-cmdk-card]")
    ?.addEventListener("click", (e) => e.stopPropagation());
  overlay
    .querySelector("[data-cmdk-esc]")
    ?.addEventListener("click", closeCommandMenu);

  const input = overlay.querySelector<HTMLInputElement>("[data-cmdk-input]");
  const listEl = overlay.querySelector<HTMLDivElement>("[data-cmdk-list]");
  if (!input || !listEl) return;
  copiedBadgeEl = overlay.querySelector<HTMLSpanElement>("[data-cmdk-copied]");

  let filtered: CmdEntry[] = entries;
  let activeIdx = 0;

  const groupLabels: Record<CmdEntry["group"], string> = {
    actions: zh ? "快捷操作 · ACTIONS" : "ACTIONS",
    artifacts: zh
      ? `全部作品 · ARTIFACTS (${PROJECTS.length})`
      : `ARTIFACTS (${PROJECTS.length})`,
    oss: zh ? "开源仓库 · OPEN SOURCE" : "OPEN SOURCE",
  };

  const renderList = () => {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? entries.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.searchText.toLowerCase().includes(q),
        )
      : entries;

    if (activeIdx >= filtered.length) activeIdx = 0;

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="py-12 text-center space-y-2">
          <p class="text-sm text-[var(--fg-muted)]">${zh ? "没有找到匹配项" : "No matching results"}</p>
          <p class="font-mono text-xs text-[var(--fg-subtle)]">${zh ? "试试搜索 Artifox、Y2K、Blade 或 MCP" : "Try searching Artifox, Y2K, Blade, or MCP"}</p>
        </div>
      `;
      return;
    }

    let html = "";
    let lastGroup: string | null = null;
    filtered.forEach((item, idx) => {
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        html += `<div class="px-3 py-1.5 mt-1 first:mt-0 font-mono text-xs tracking-wider text-[var(--fg-subtle)]">${groupLabels[item.group]}</div>`;
      }
      const selected = idx === activeIdx;
      html += `
        <button type="button" data-cmdk-idx="${idx}" data-selected="${selected}" class="w-full text-left relative flex items-center justify-between gap-3 rounded-[3px] px-3 py-2.5 text-sm cursor-pointer select-none transition-colors ${
          selected
            ? "bg-[var(--surface-alt)] text-[var(--fg)] before:bg-[var(--accent)]"
            : "text-[var(--fg-muted)] hover:bg-[var(--surface-alt)]/60 before:bg-transparent"
        } before:content-[''] before:absolute before:left-0 before:top-1.5 before:bottom-1.5 before:w-[2px]">
          <div class="min-w-0 flex-1">
            <div class="${item.monoTitle ? "font-mono" : ""} text-xs font-medium text-[var(--fg)] truncate">${escapeHtml(item.title)}</div>
            ${item.subtitle ? `<div class="text-xs text-[var(--fg-subtle)] truncate">${escapeHtml(item.subtitle)}</div>` : ""}
          </div>
          ${
            item.kbd
              ? `<kbd class="h-6 min-w-6 px-1.5 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] bg-[var(--bg)] font-mono text-xs text-[var(--fg-subtle)] shrink-0">${item.kbd}</kbd>`
              : item.meta
                ? `<span class="font-mono text-xs text-[var(--fg-subtle)] shrink-0 tabular">${escapeHtml(item.meta)}</span>`
                : ""
          }
        </button>
      `;
    });

    listEl.innerHTML = html;

    listEl
      .querySelectorAll<HTMLButtonElement>("[data-cmdk-idx]")
      .forEach((btn) => {
        btn.addEventListener("mouseenter", () => {
          const next = Number(btn.dataset.cmdkIdx);
          if (next !== activeIdx) {
            activeIdx = next;
            updateSelectedClasses();
          }
        });
        btn.addEventListener("click", () => {
          const item = filtered[Number(btn.dataset.cmdkIdx)];
          if (item) void item.run();
        });
      });
  };

  const updateSelectedClasses = () => {
    listEl
      .querySelectorAll<HTMLButtonElement>("[data-cmdk-idx]")
      .forEach((btn) => {
        const isSel = Number(btn.dataset.cmdkIdx) === activeIdx;
        btn.dataset.selected = String(isSel);
        btn.classList.toggle("bg-[var(--surface-alt)]", isSel);
        btn.classList.toggle("text-[var(--fg)]", isSel);
        btn.classList.toggle("before:bg-[var(--accent)]", isSel);
        btn.classList.toggle("text-[var(--fg-muted)]", !isSel);
        btn.classList.toggle("before:bg-transparent", !isSel);
        if (isSel) btn.scrollIntoView({ block: "nearest" });
      });
  };

  input.addEventListener("input", () => {
    activeIdx = 0;
    renderList();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        activeIdx = (activeIdx + 1) % filtered.length;
        updateSelectedClasses();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
        updateSelectedClasses();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[activeIdx];
      if (item) void item.run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeCommandMenu();
    }
  });

  renderList();
  document.body.appendChild(overlay);
  cmdkEl = overlay;
  requestAnimationFrame(() => input.focus());
}
