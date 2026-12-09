"use client";

import { useState } from "react";
import Image from "next/image";

interface ShowcaseView {
  id: string;
  label: string;
  src: string;
  alt: string;
  detail: string;
}

const VIEWS: ShowcaseView[] = [
  {
    id: "start",
    label: "Workspace",
    src: "/screenshots/start.png",
    alt: "Mugen on start showing recent threads, project folder selector, and the Winter style chat bar",
    detail: "Recent threads on the left, project folder and Research -> Execute controls in the composer.",
  },
  {
    id: "review",
    label: "Plan review",
    src: "/screenshots/review.png",
    alt: "Research finished in Mugen with an implementation plan waiting for review before Claude Sonnet executes it",
    detail: "Gemini researches read-only in plan mode, then pauses for approval before handing off to Claude.",
  },
  {
    id: "models",
    label: "Model picker",
    src: "/screenshots/models.png",
    alt: "Mugen model picker showing Claude, Antigravity, and Codex providers alongside reasoning effort options",
    detail: "Switch between Claude, Antigravity, and Codex models and adjust reasoning effort mid-thread.",
  },
  {
    id: "changes",
    label: "Changes & diffs",
    src: "/screenshots/changes.png",
    alt: "Mugen Changes panel displaying git branch status, inline file diff, and a commit action",
    detail: "Inspect git status and per-file diffs inline, then commit with one button while keeping push manual.",
  },
];

export function HeroShowcase() {
  const [activeId, setActiveId] = useState<string>(VIEWS[0].id);
  const current = VIEWS.find((v) => v.id === activeId) ?? VIEWS[0];

  return (
    <div className="mt-16 sm:mt-24 lg:mt-28">
      <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
        {/* Interactive view switcher header */}
        <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface)]/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div
            role="tablist"
            aria-label="Mugen desktop views"
            className="flex flex-wrap items-center gap-1.5"
          >
            {VIEWS.map((view) => {
              const selected = view.id === current.id;
              return (
                <button
                  key={view.id}
                  id={`hero-tab-${view.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`hero-panel-${view.id}`}
                  onClick={() => setActiveId(view.id)}
                  className={`min-h-[38px] rounded-[var(--radius-sm)] px-3 text-xs font-medium transition-colors sm:text-[13px] ${
                    selected
                      ? "bg-[var(--accent-soft)] text-[var(--accent-light)] ring-1 ring-inset ring-[var(--accent-border)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text)]"
                  }`}
                >
                  {view.label}
                </button>
              );
            })}
          </div>
          <p className="hidden text-xs text-[var(--text-muted)] lg:block">{current.detail}</p>
        </div>

        {/* Real 1440x900 product screenshot with reserved aspect ratio (R-40: no CLS, priority hero image) */}
        <div
          id={`hero-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`hero-tab-${current.id}`}
          className="relative aspect-[16/10] w-full bg-[#0a0a0a]"
        >
          <Image
            src={current.src}
            alt={current.alt}
            width={1440}
            height={900}
            priority
            fetchPriority="high"
            sizes="(max-width: 1380px) 100vw, 1300px"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-[var(--text-muted)] lg:hidden">
        {current.detail}
      </p>
    </div>
  );
}
