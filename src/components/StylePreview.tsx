"use client";

import { useState } from "react";
import Image from "next/image";

const STYLES = [
  {
    id: "winter",
    label: "Winter",
    src: "/screenshots/start.png",
    alt: "Mugen Winter interface style with snow settling on the frosted chat bar",
    caption: "Dark neutrals with subtle snow and frost around the composer.",
  },
  {
    id: "night",
    label: "Night",
    src: "/screenshots/night.png",
    alt: "Mugen Night interface style with wisteria accents and no snow",
    caption: "Clean near-black surfaces paired with the wisteria accent.",
  },
  {
    id: "light",
    label: "Light",
    src: "/screenshots/light.png",
    alt: "Mugen Light theme showing a Gemini thread with the jade accent",
    caption: "Plain paper light theme with configurable accents and text sizes.",
  },
  {
    id: "commands",
    label: "Slash menu",
    src: "/screenshots/commands.png",
    alt: "Mugen slash command menu displaying built-in commands and Claude Code skills",
    caption: "Type / to change access level, open Changes, or run Claude Code skills.",
  },
];

export function StylePreview() {
  const [active, setActive] = useState(STYLES[0].id);
  const current = STYLES.find((s) => s.id === active) ?? STYLES[0];

  return (
    <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface)]/70 px-4 py-3">
        <span className="text-sm font-medium text-[var(--text)]">Interface styles & commands</span>
        <div role="tablist" aria-label="Mugen appearance previews" className="flex flex-wrap gap-1">
          {STYLES.map((item) => {
            const selected = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(item.id)}
                className={`min-h-[36px] rounded-[var(--radius-sm)] px-2.5 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-[var(--accent-soft)] text-[var(--accent-light)] ring-1 ring-inset ring-[var(--accent-border)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full bg-[#0a0a0a]">
        <Image
          src={current.src}
          alt={current.alt}
          width={1440}
          height={900}
          sizes="(max-width: 1024px) 100vw, 560px"
          className="h-full w-full object-cover object-top"
        />
      </div>

      <p className="border-t border-[var(--border-subtle)] px-4 py-3 text-xs text-[var(--text-secondary)]">
        {current.caption}
      </p>
    </div>
  );
}
