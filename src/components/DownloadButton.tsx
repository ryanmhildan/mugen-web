"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { MugenReleaseData, PlatformKey } from "@/lib/mugen";
import { LinuxIcon, WindowsIcon } from "./Icons";

interface DownloadButtonProps {
  release: MugenReleaseData;
  size?: "md" | "lg";
}

function detectPlatform(): PlatformKey {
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

export function DownloadButton({ release, size = "lg" }: DownloadButtonProps) {
  const [platform, setPlatform] = useState<PlatformKey>("windows");

  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  const sizeClass =
    size === "lg"
      ? "min-h-[48px] px-6 py-3 text-[15px]"
      : "min-h-[44px] px-5 py-2.5 text-sm";

  if (platform === "macos") {
    return (
      <Link
        href="/download"
        className={`inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-md)] bg-[var(--accent)] font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)] active:bg-[var(--accent-active)] ${sizeClass}`}
      >
        <WindowsIcon size={16} />
        <span>Download Mugen v{release.version}</span>
      </Link>
    );
  }

  const asset = release.assets[platform];
  const isLinux = platform === "linux-deb" || platform === "linux-appimage";

  return (
    <a
      href={asset.url}
      className={`inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-md)] bg-[var(--accent)] font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)] active:bg-[var(--accent-active)] ${sizeClass}`}
    >
      {isLinux ? <LinuxIcon size={17} /> : <WindowsIcon size={16} />}
      <span>{asset.label}</span>
    </a>
  );
}
