import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getMugenReleaseData } from "@/lib/mugen";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mugen.vercel.app"),
  title: {
    default: "Mugen: One desktop for your coding agents",
    template: "%s | Mugen",
  },
  description:
    "Run Claude Code, Antigravity, Codex, OpenCode, Kiro, Grok Build, and Muse Code in one local desktop interface with tabbed files, terminals, browsers, and git worktrees.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Mugen: One desktop for your coding agents",
    description:
      "Run Claude Code, Antigravity, Codex, OpenCode, and ACP coding agents in one local desktop with files, terminals, browsers, and git worktrees.",
    type: "website",
    images: [
      {
        url: "/screenshots/start.png",
        width: 1440,
        height: 900,
        alt: "Mugen desktop interface showing recent threads and a new thread composer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mugen: One desktop for your coding agents",
    description:
      "Run Claude Code, Antigravity, Codex, OpenCode, and ACP coding agents in one local desktop with files, terminals, browsers, and git worktrees.",
    images: ["/screenshots/start.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const release = await getMugenReleaseData();

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader stars={release.stars} version={release.version} />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
