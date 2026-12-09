"use client";

import { useState } from "react";
import Image from "next/image";

interface Stage {
  id: "research" | "review" | "execute";
  step: string;
  title: string;
  agentLabel: string;
  agentIcon: string;
  accessLabel: string;
  summary: string;
  detail: string;
  statusLine: string;
  screenshot: string;
  screenshotAlt: string;
}

const STAGES: Stage[] = [
  {
    id: "research",
    step: "01",
    title: "Research",
    agentLabel: "Gemini via Antigravity",
    agentIcon: "/marks/antigravity.svg",
    accessLabel: "Plan only",
    summary:
      "The research model inspects your repository read-only and produces a written implementation plan.",
    detail:
      "Messages are wrapped in a research prompt and run strictly in plan mode, so no files are edited while exploring the codebase.",
    statusLine: "Read-only scan complete. Implementation plan written.",
    screenshot: "/screenshots/models.png",
    screenshotAlt: "Choosing research and execution models inside Mugen",
  },
  {
    id: "review",
    step: "02",
    title: "Review",
    agentLabel: "Human checkpoint",
    agentIcon: "/favicon.svg",
    accessLabel: "Paused for approval",
    summary:
      "Mugen pauses when the plan is ready. Ask for changes to the plan, leave the flow, or approve it with an optional build note.",
    detail:
      "Nothing runs until you approve. If the plan misses an edge case, reply in the same thread and the research model revises it.",
    statusLine: "Plan ready for review. Waiting for your approval.",
    screenshot: "/screenshots/review.png",
    screenshotAlt: "Mugen plan review card waiting before Claude Sonnet executes the build",
  },
  {
    id: "execute",
    step: "03",
    title: "Execute",
    agentLabel: "Claude Sonnet or Codex",
    agentIcon: "/marks/claude.svg",
    accessLabel: "Accept edits",
    summary:
      "Approving hands the thread to your build model with up to 60,000 characters of conversation transcript as context.",
    detail:
      "Mugen clears the old provider session, records a visible handoff event in the thread, and runs the build model with the access level you picked.",
    statusLine: "Handed over with full research context. Applying approved edits.",
    screenshot: "/screenshots/night.png",
    screenshotAlt: "Mugen thread showing a mid-thread handoff event between Claude and Gemini",
  },
];

export function WorkflowShowcase() {
  const [active, setActive] = useState<Stage["id"]>("review");
  const current = STAGES.find((s) => s.id === active) ?? STAGES[1];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 xl:gap-20">
      {/* Left: Interactive stage visual */}
      <div className="min-w-0 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface)]/70 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Image
              src={current.agentIcon}
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <span className="text-sm font-medium text-[var(--text)]">{current.agentLabel}</span>
          </div>
          <span className="font-mono-code rounded-[var(--radius-sm)] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-xs text-[var(--accent-light)]">
            {current.accessLabel}
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#0a0a0a]">
          <Image
            src={current.screenshot}
            alt={current.screenshotAlt}
            width={1440}
            height={900}
            sizes="(max-width: 1024px) 100vw, 720px"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--surface)]/40 px-4 py-3 text-xs text-[var(--text-secondary)]">
          <span className="font-mono-code text-[var(--accent-light)]">{current.step}</span>{" "}
          {current.statusLine}
        </div>
      </div>

      {/* Right: Stage selector & explanation */}
      <div className="flex min-w-0 flex-col gap-6">
        <div>
          <h2 className="text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text)]">
            Research, review, then execute in one thread.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Pair one model for read-only codebase research with another model for writing code.
            Every provider maps into one shared event log, so switching agents keeps the whole
            conversation intact.
          </p>
        </div>

        <div role="tablist" aria-label="Research Review Execute stages" className="flex flex-col gap-2.5">
          {STAGES.map((stage) => {
            const selected = stage.id === current.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(stage.id)}
                className={`w-full rounded-[var(--radius-md)] border p-4 text-left transition-colors ${
                  selected
                    ? "border-[var(--accent-border)] bg-[var(--surface)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border)] hover:bg-[var(--surface)]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono-code text-xs font-medium ${
                        selected ? "text-[var(--accent-light)]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="text-[15px] font-semibold text-[var(--text)]">
                      {stage.title}
                    </span>
                  </div>
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    {stage.accessLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {stage.summary}
                </p>
                {selected && (
                  <p className="mt-2 border-t border-[var(--border-subtle)] pt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {stage.detail}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
