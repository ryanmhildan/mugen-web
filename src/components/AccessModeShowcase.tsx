"use client";

import { useState } from "react";
import { ACCESS_MODES, type AccessModeSpec } from "@/lib/mugen";

export function AccessModeShowcase() {
  const [selectedId, setSelectedId] = useState<AccessModeSpec["id"]>("ask");
  const mode = ACCESS_MODES.find((m) => m.id === selectedId) ?? ACCESS_MODES[1];

  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <h3 className="text-base font-semibold text-[var(--text)]">Per-thread access control</h3>
        <span className="font-mono-code text-xs text-[var(--text-muted)]">
          Mapped to each CLI sandbox
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Mugen access modes"
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {ACCESS_MODES.map((item) => {
          const active = item.id === mode.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[44px] rounded-[var(--radius-sm)] border px-3 py-2 text-left text-sm font-medium transition-colors ${
                active
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)]"
                  : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border)] hover:text-[var(--text)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface)] p-4">
        <p className="text-sm leading-relaxed text-[var(--text)]">{mode.description}</p>
        <dl className="mt-4 grid gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs sm:grid-cols-3">
          <div>
            <dt className="text-[var(--text-muted)]">File edits</dt>
            <dd className="mt-1 font-medium text-[var(--text)]">{mode.fileEdits}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Shell commands</dt>
            <dd className="mt-1 font-medium text-[var(--text)]">{mode.shellCommands}</dd>
          </div>
          <div>
            <dt className="text-[var(--text-muted)]">Typical use</dt>
            <dd className="mt-1 font-medium text-[var(--text-secondary)]">{mode.bestFor}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
