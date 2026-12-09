"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

interface CopyCommandProps {
  command: string;
  label?: string;
  compact?: boolean;
}

export function CopyCommand({ command, label, compact = false }: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement("textarea");
      el.value = command;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div
      className={`group flex w-full min-w-0 max-w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg)] ${
        compact ? "px-3 py-1.5" : "px-3.5 py-2.5"
      }`}
    >
      <code className="font-mono-code block min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-[13px] text-[var(--text)]">
        {command}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `Copied ${label ?? command}` : `Copy ${label ?? command}`}
        className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-transparent px-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface-raised)] hover:text-[var(--text)] active:scale-[0.98]"
      >
        {copied ? (
          <>
            <CheckIcon size={14} className="text-[var(--success)]" />
            <span className="text-[var(--success)]">Copied</span>
          </>
        ) : (
          <CopyIcon size={14} />
        )}
      </button>
    </div>
  );
}
