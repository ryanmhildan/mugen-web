"use client";

import { useEffect, useState } from "react";
import type { MugenReleaseData, PlatformKey } from "@/lib/mugen";
import { CopyCommand } from "./CopyCommand";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./Icons";

interface PlatformDownloadsProps {
  release: MugenReleaseData;
}

function detectClientPlatform(): PlatformKey {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("linux") && !ua.includes("android")) {
    if (ua.includes("ubuntu") || ua.includes("debian")) return "linux-deb";
    return "linux-appimage";
  }
  if (ua.includes("mac os") || ua.includes("macintosh")) {
    return "macos";
  }
  return "windows";
}

const ORDER: PlatformKey[] = ["windows", "linux-deb", "linux-appimage", "macos"];

export function PlatformDownloads({ release }: PlatformDownloadsProps) {
  const [detected, setDetected] = useState<PlatformKey | null>(null);

  useEffect(() => {
    setDetected(detectClientPlatform());
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {ORDER.map((key) => {
        const asset = release.assets[key];
        const isRecommended = detected === key && asset.available;
        const Icon =
          key === "windows" ? WindowsIcon : key === "macos" ? AppleIcon : LinuxIcon;

        return (
          <article
            key={key}
            className={`flex min-w-0 flex-col justify-between rounded-[var(--radius-xl)] border p-6 ${
              isRecommended
                ? "border-[var(--accent-border)] bg-[var(--surface)]"
                : "border-[var(--border)] bg-[var(--bg-elevated)]"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text)]">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-[var(--text)]">
                      {asset.shortLabel}
                    </h2>
                    <p className="text-xs text-[var(--text-muted)]">{asset.system}</p>
                  </div>
                </div>

                {isRecommended && (
                  <span className="font-mono-code rounded-[var(--radius-sm)] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-xs text-[var(--accent-light)]">
                    Detected OS
                  </span>
                )}
                {!asset.available && (
                  <span className="font-mono-code rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">
                    Coming soon
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {asset.note}
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {asset.available ? (
                <>
                  <a
                    href={asset.url}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isRecommended
                        ? "bg-[var(--accent)] text-[var(--accent-text)] hover:bg-[var(--accent-hover)] active:bg-[var(--accent-active)]"
                        : "border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                    }`}
                  >
                    <span>Download {asset.filename}</span>
                  </a>
                  {key !== "windows" && (
                    <CopyCommand
                      command={asset.installHint}
                      label={`Install command for ${asset.shortLabel}`}
                      compact
                    />
                  )}
                </>
              ) : (
                <a
                  href="#source"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]"
                >
                  Run from source on macOS
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
