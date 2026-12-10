"use client";

import { useState } from "react";
import { SIDE_PANEL_TABS, type SidePanelTabSpec } from "@/lib/mugen";
import { CheckIcon } from "./Icons";

export function SidePanelShowcase() {
  const [activeId, setActiveId] = useState<SidePanelTabSpec["id"]>("terminals");
  const current = SIDE_PANEL_TABS.find((t) => t.id === activeId) ?? SIDE_PANEL_TABS[0];

  return (
    <div className="min-w-0 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)]">
      {/* Tab strip modeled after Mugen's v0.6.0 side panel */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface)]/70 px-4 py-3">
        <div role="tablist" aria-label="Mugen side panel tabs" className="flex flex-wrap gap-1.5">
          {SIDE_PANEL_TABS.map((tab) => {
            const selected = tab.id === current.id;
            return (
              <button
                key={tab.id}
                id={`sidepanel-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`sidepanel-view-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={`min-h-[38px] rounded-[var(--radius-sm)] px-3 text-xs font-medium transition-colors sm:text-[13px] ${
                  selected
                    ? "bg-[var(--accent-soft)] text-[var(--accent-light)] ring-1 ring-inset ring-[var(--accent-border)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono-code text-xs text-[var(--text-muted)]">v0.6 side panel</span>
      </div>

      <div
        id={`sidepanel-view-${current.id}`}
        role="tabpanel"
        aria-labelledby={`sidepanel-tab-${current.id}`}
        className="p-6 sm:p-8"
      >
        <p className="font-mono-code text-xs text-[var(--accent-light)]">{current.detail}</p>
        <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[var(--text)] sm:text-2xl">
          {current.headline}
        </h3>
        <p className="mt-3 max-w-[680px] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {current.description}
        </p>

        <ul className="mt-6 grid gap-3 border-t border-[var(--border-subtle)] pt-6 text-sm text-[var(--text-secondary)] sm:grid-cols-3">
          {current.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
