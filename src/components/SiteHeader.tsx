"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { REPO_URL } from "@/lib/mugen";
import { GitHubIcon, MugenMark } from "./Icons";

interface SiteHeaderProps {
  stars: number | null;
  version: string;
}

const NAV_ITEMS = [
  { href: "/docs", label: "Docs" },
  { href: "/download", label: "Download" },
];

export function SiteHeader({ stars, version }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const formattedStars =
    stars !== null
      ? stars >= 1000
        ? `${(stars / 1000).toFixed(1).replace(/\.0$/, "")}k`
        : String(stars)
      : null;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[15px] font-semibold tracking-[-0.015em] text-[var(--text)] transition-opacity hover:opacity-90"
        >
          <MugenMark size={26} />
          <span>Mugen</span>
          <span className="font-mono-code hidden text-xs font-normal text-[var(--text-muted)] sm:inline">
            v{version}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--surface-raised)] text-[var(--text)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
          >
            <GitHubIcon size={15} />
            <span>GitHub</span>
            {formattedStars && (
              <span className="font-mono-code border-l border-[var(--border)] pl-2 text-xs text-[var(--text-secondary)]">
                {formattedStars}
              </span>
            )}
          </a>
        </nav>

        {/* Mobile menu button with explicit label (antislop-layoutmobile: no bare hamburger) */}
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface)] md:hidden"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[44px] items-center rounded-[var(--radius-md)] px-3.5 text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                      : "text-[var(--text)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[15px] font-medium text-[var(--text)]"
            >
              <span className="inline-flex items-center gap-2">
                <GitHubIcon size={16} />
                GitHub repository
              </span>
              {formattedStars && (
                <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                  {formattedStars} stars
                </span>
              )}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
