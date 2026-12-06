"use client";

import { ArrowUpRight, Check, Copy, Terminal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE_EXPO } from "@/components/motion-primitives";
import { useVisualWorld } from "@/components/style-provider";
import { PROFILE } from "@/data/profile";

export function AgentDrawer({ locale }: { locale: "zh" | "en" }) {
  const { agentCardOpen, setAgentCardOpen } = useVisualWorld();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <AnimatePresence>
      {agentCardOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Agent Native Interface"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setAgentCardOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-[var(--border-strong)] bg-[var(--surface)] rounded-[4px] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--surface-alt)]">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--fg)]">
                <Terminal className="size-3.5" strokeWidth={1.7} />
                <span>AGENT PROTOCOL · hellokaton.me</span>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setAgentCardOpen(false)}
                className="size-7 inline-flex items-center justify-center rounded-[2px] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--border)] cursor-pointer"
              >
                <X className="size-4" strokeWidth={1.65} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {locale === "zh"
                  ? "这个站不仅给人类看，也为自主 Agent 原生设计。任意大模型或 CLI 可直接拉取结构化 Markdown 身份图谱："
                  : "Built for both human eyes and autonomous agents. Any LLM or CLI can fetch the structured identity graph directly:"}
              </p>

              <div className="space-y-2 font-mono text-xs">
                {[
                  {
                    key: "llms",
                    cmd: `curl -s ${PROFILE.url}/llms.txt`,
                    href: "/llms.txt",
                  },
                  {
                    key: "md",
                    cmd: `curl -s ${PROFILE.url}/${locale}.md`,
                    href: `/${locale}.md`,
                  },
                  {
                    key: "full",
                    cmd: `curl -s ${PROFILE.url}/llms-full.txt`,
                    href: "/llms-full.txt",
                  },
                ].map((row) => (
                  <div
                    key={row.key}
                    className="flex items-center justify-between gap-2 px-3 py-2.5 border border-[var(--border)] bg-[var(--bg)] rounded-[2px]"
                  >
                    <code className="truncate text-[var(--fg)]">{row.cmd}</code>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label={`Copy ${row.cmd}`}
                        onClick={() => copy(row.key, row.cmd)}
                        className="size-7 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer"
                      >
                        {copiedKey === row.key ? (
                          <Check className="size-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="size-3.5" strokeWidth={1.65} />
                        )}
                      </button>
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${row.href}`}
                        className="size-7 inline-flex items-center justify-center rounded-[2px] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      >
                        <ArrowUpRight className="size-3.5" strokeWidth={1.65} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
