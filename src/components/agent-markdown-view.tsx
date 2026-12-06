"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useEffect, useState } from "react";
import { copyToClipboard } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { PROFILE } from "@/data/profile";
import { buildLlmsTxt, buildMarkdownMirror } from "@/lib/llms";

/**
 * True AI-Native Signature Moment:
 * Live toggle between Human View and Raw Agent Markdown (/zh.md, /en.md, /llms.txt).
 */
export function AgentMarkdownView({ locale }: { locale: "zh" | "en" }) {
  const { setAgentMode } = useVisualWorld();
  const [source, setSource] = useState<"mirror" | "llms">("mirror");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const zh = locale === "zh";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const content =
    source === "mirror" ? buildMarkdownMirror(locale) : buildLlmsTxt();

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    }
  };

  const agentPrompt = zh
    ? `阅读 ${PROFILE.url}/llms.txt 并总结 Katon (@hellokaton) 的核心开源项目、AI 产品与技术方向。`
    : `Read ${PROFILE.url}/llms.txt and summarize Katon (@hellokaton)'s core open-source systems, AI products, and engineering focus.`;

  return (
    <div className="mx-auto max-w-[820px] px-5 sm:px-8 pt-10 pb-28 min-h-dvh">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setAgentMode(false)}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.97] transition-transform cursor-pointer"
          >
            <ArrowLeft className="size-3.5" strokeWidth={1.7} />
            {zh ? "返回人类视图" : "Human View"}
          </button>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)]">
            <Terminal
              className="size-3.5 text-[var(--accent)]"
              strokeWidth={1.7}
            />
            AGENT VIEW
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSource("mirror")}
            className={`h-8 px-2.5 rounded-[2px] font-mono text-xs border transition-colors cursor-pointer ${
              source === "mirror"
                ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            /{locale}.md
          </button>
          <button
            type="button"
            onClick={() => setSource("llms")}
            className={`h-8 px-2.5 rounded-[2px] font-mono text-xs border transition-colors cursor-pointer ${
              source === "llms"
                ? "bg-[var(--cta-bg)] text-[var(--cta-fg)] border-transparent"
                : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            /llms.txt
          </button>
        </div>
      </div>

      {/* Quick Action Bar for AI Agents */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleCopy("md", content)}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[2px] bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-medium hover:opacity-90 active:scale-[0.97] transition-transform cursor-pointer"
        >
          {copiedKey === "md" ? (
            <Check className="size-3.5" />
          ) : (
            <Copy className="size-3.5" strokeWidth={1.7} />
          )}
          {copiedKey === "md"
            ? zh
              ? "已复制 Markdown"
              : "Copied Markdown"
            : zh
              ? "复制完整 Markdown"
              : "Copy Markdown"}
        </button>

        <button
          type="button"
          onClick={() => handleCopy("prompt", agentPrompt)}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[2px] border border-[var(--border-strong)] bg-[var(--surface)] text-xs font-medium text-[var(--fg)] hover:bg-[var(--surface-alt)] active:scale-[0.97] transition-transform cursor-pointer"
        >
          {copiedKey === "prompt" ? (
            <Check className="size-3.5 text-emerald-500" />
          ) : (
            <Sparkles className="size-3.5" strokeWidth={1.7} />
          )}
          {copiedKey === "prompt"
            ? zh
              ? "已复制 Agent 提示词"
              : "Copied Agent Prompt"
            : zh
              ? "复制给你的 Agent"
              : "Copy Agent Prompt"}
        </button>

        <a
          href={source === "mirror" ? `/${locale}.md` : "/llms.txt"}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 h-9 px-3 rounded-[2px] border border-[var(--border)] font-mono text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
        >
          Raw <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
        </a>
      </div>

      {/* Raw Markdown Canvas */}
      <pre className="mt-5 p-5 sm:p-6 rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs sm:text-[13px] leading-[1.75] text-[var(--fg)] overflow-x-auto whitespace-pre-wrap break-words">
        <code>{content}</code>
      </pre>
    </div>
  );
}
