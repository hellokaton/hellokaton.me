"use client";

import { Terminal as TerminalIcon } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { useVisualStyle } from "@/components/style-provider";
import { OSS_LEDGER, PROFILE, PROJECTS } from "@/data/profile";
import { playChime, playTick } from "@/lib/sound";

interface Line {
  id: number;
  cmd?: string;
  out: string;
}

interface GeekTerminalProps {
  locale: "en" | "zh";
  welcome: string;
  placeholder: string;
}

const QUICK_CMDS = [
  "whoami",
  "ls",
  "stack",
  "blade",
  "agent",
  "wireframe",
  "style 2",
  "clear",
];

export function GeekTerminal({
  locale,
  welcome,
  placeholder,
}: GeekTerminalProps) {
  const { setStyle, cycleRenderMode, soundEnabled } = useVisualStyle();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>([
    {
      id: 1,
      cmd: "whoami --builder",
      out:
        locale === "zh"
          ? "Katon (@hellokaton) · UTC+8 · AI Native Builder · 24,300+ GitHub Stars · 近一年 34,888 次工程贡献"
          : "Katon (@hellokaton) · UTC+8 · AI Native Builder · 24,300+ GitHub Stars · 34,888 commits / 12m",
    },
  ]);
  const nextId = useRef(2);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    playTick(soundEnabled, 700);

    if (lower === "clear") {
      setLines([]);
      return;
    }

    let out = "";
    if (lower === "help") {
      out =
        "Commands: whoami | ls | stack | blade | agent | llms | wireframe | style 1|2|3 | socials | clear";
    } else if (lower.startsWith("whoami")) {
      out =
        locale === "zh"
          ? `${PROFILE.name} (@${PROFILE.handle}, 曾用名 ${PROFILE.formerly}) — 13 年工程沉淀，从 Blade/Tale 开源作者到多 Agent Harness 与 Artifox 独立构建者。`
          : `${PROFILE.name} (@${PROFILE.handle}, formerly ${PROFILE.formerly}) — 13 yrs from Blade/Tale OSS frameworks to multi-agent harnesses & Artifox.`;
    } else if (lower === "ls" || lower === "projects") {
      out = PROJECTS.slice(0, 8)
        .map((p) => `• ${p.title.padEnd(22)} [${p.metric}]`)
        .join("\n");
    } else if (lower === "stack") {
      out =
        "Frontend: Next.js 16.5 · React 19.3 · Tailwind v4.3 · Three.js · Motion\nBackend:  TypeScript · Python · Go · Java (Netty) · PostgreSQL 18 · Redis 8\nAI:       Agent Harnesses · MCP Protocol · Agent Skills · Claude Code · Codex";
    } else if (lower === "blade") {
      out = OSS_LEDGER.slice(0, 4)
        .map((r) => `★ ${String(r.stars).padStart(5)}  ${r.fullName}`)
        .join("\n");
    } else if (lower === "agent" || lower === "llms") {
      out =
        "Agent-Readable Surface (llms.txt v2):\n  curl -s https://hellokaton.me/llms.txt\n  curl -s https://hellokaton.me/llms-full.txt\n  curl -s https://hellokaton.me/en.md";
    } else if (lower === "wireframe") {
      cycleRenderMode();
      playChime(soundEnabled);
      out = "Toggled 3D Hero WebGL render mode (hybrid ↔ wireframe ↔ points).";
    } else if (lower === "style 1" || lower === "architect") {
      setStyle("architect");
      playChime(soundEnabled);
      out = "Switched visual edition → 01 Architect Blueprint.";
    } else if (lower === "style 2" || lower === "monolith") {
      setStyle("monolith");
      playChime(soundEnabled);
      out = "Switched visual edition → 02 Monolith Gold.";
    } else if (lower === "style 3" || lower === "kinetic") {
      setStyle("kinetic");
      playChime(soundEnabled);
      out = "Switched visual edition → 03 Kinetic Studio.";
    } else if (lower === "socials") {
      out = PROFILE.socials
        .map((s) => `${s.label.padEnd(16)} ${s.url}`)
        .join("\n");
    } else {
      out = `zsh: command not found: ${cmd}. Try 'help'.`;
    }

    setLines((prev) => [...prev.slice(-8), { id: nextId.current++, cmd, out }]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden font-mono text-xs">
      {/* Window chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-subtle)]">
        <div className="flex items-center gap-2 text-[var(--fg-muted)]">
          <TerminalIcon className="size-3.5 text-[var(--accent)]" />
          <span className="font-semibold text-[var(--fg)]">
            katon@hellokaton.me
          </span>
          <span className="text-[var(--fg-dim)]">~/workspace</span>
        </div>
        <span className="text-[10px] text-[var(--fg-dim)]">
          INTERACTIVE SHELL
        </span>
      </div>

      {/* Output stream */}
      <div className="p-4 space-y-3 min-h-[150px] max-h-[260px] overflow-y-auto">
        <div className="text-[11px] text-[var(--fg-dim)]">{welcome}</div>
        {lines.map((line) => (
          <div key={line.id} className="space-y-1">
            {line.cmd && (
              <div className="flex items-center gap-2">
                <span className="text-[var(--accent)]">❯</span>
                <span className="text-[var(--fg)] font-semibold">
                  {line.cmd}
                </span>
              </div>
            )}
            <pre className="whitespace-pre-wrap text-[11.5px] leading-relaxed text-[var(--fg-muted)] pl-4">
              {line.out}
            </pre>
          </div>
        ))}
      </div>

      {/* Input + quick chips */}
      <form
        onSubmit={onSubmit}
        className="border-t border-[var(--border)] px-4 py-2.5 flex items-center gap-2 bg-[var(--bg)]/40"
      >
        <span className="text-[var(--accent)] font-bold">❯</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          aria-label="Terminal command"
          className="flex-1 bg-transparent text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:outline-none text-xs"
        />
      </form>

      <div className="border-t border-[var(--border)]/70 px-4 py-2 flex flex-wrap gap-1.5 bg-[var(--surface-subtle)]/50">
        {QUICK_CMDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => runCommand(q)}
            className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[10.5px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            $ {q}
          </button>
        ))}
      </div>
    </div>
  );
}
