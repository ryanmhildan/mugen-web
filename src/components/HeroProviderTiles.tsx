"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const TILES = [
  {
    name: "Claude Code",
    src: "/marks/claude.svg",
    position: "left-[2%] top-[10%] -rotate-6",
    depth: 10,
  },
  {
    name: "Antigravity",
    src: "/marks/antigravity.svg",
    position: "right-[4%] top-[6%] rotate-6",
    depth: 14,
  },
  {
    name: "Codex",
    src: "/marks/codex.svg",
    position: "right-[8%] top-[44%] -rotate-3",
    depth: 8,
  },
];

export function HeroProviderTiles() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const el = containerRef.current;
    if (!el) return;

    function onMove(e: PointerEvent) {
      if (!el) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 hidden h-[440px] lg:block"
      style={{ ["--px" as string]: "0", ["--py" as string]: "0" }}
    >
      {TILES.map((tile) => (
        <div
          key={tile.name}
          className={`absolute flex h-14 w-14 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]/90 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out ${tile.position}`}
          style={{
            transform: `translate3d(calc(var(--px) * ${tile.depth}px), calc(var(--py) * ${tile.depth}px), 0)`,
          }}
        >
          <Image src={tile.src} alt="" width={28} height={28} className="h-7 w-7" />
        </div>
      ))}
    </div>
  );
}
