import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CopyCommand } from "@/components/CopyCommand";
import { ExternalIcon } from "@/components/Icons";
import { PlatformDownloads } from "@/components/PlatformDownloads";
import { getMugenReleaseData, PROVIDERS, RELEASES_URL } from "@/lib/mugen";

export const metadata: Metadata = {
  title: "Download",
  description:
    "Download Mugen desktop installers for Windows (.exe) and Linux (.deb, .AppImage), set up Claude Code, Antigravity, Codex, OpenCode, Kiro, Grok Build, or Muse Code, or build from source.",
};

export default async function DownloadPage() {
  const release = await getMugenReleaseData();

  return (
    <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      {/* Header */}
      <div className="max-w-[740px]">
        <p className="font-mono-code text-xs text-[var(--accent-light)]">
          Latest release · {release.tag}
        </p>
        <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
          Download Mugen
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
          Desktop installers bundle the Electron shell and local server while reusing the agent
          CLIs already on your machine, keeping the download around 120 MB. Windows installers and
          Linux AppImages update automatically from GitHub Releases.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
          <a
            href={release.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--accent-light)] underline decoration-[var(--accent-border)] underline-offset-4 hover:text-[var(--text)]"
          >
            <span>Release notes & SHA-256 checksums</span>
            <ExternalIcon size={14} />
          </a>
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            <span>All releases on GitHub</span>
            <ExternalIcon size={14} />
          </a>
        </div>
      </div>

      {/* Platform cards */}
      <section aria-label="Installers by operating system" className="mt-10">
        <PlatformDownloads release={release} />
      </section>

      {/* Set up an agent */}
      <section id="agents" className="section-rule mt-16 pt-14">
        <div className="max-w-[760px]">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] sm:text-3xl">
            Install at least one coding agent
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            Mugen runs the CLIs you sign in to locally. Open Settings -&gt; Providers inside Mugen
            to verify detected binaries, check versions, or point Mugen at a custom path. Through
            OpenCode, you can also configure API-key providers such as Groq or OpenRouter while
            keeping keys inside OpenCode&apos;s config.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PROVIDERS.map((provider) => (
            <div
              key={provider.id}
              className="flex min-w-0 flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <Image
                      src={provider.markSrc}
                      alt={provider.markAlt}
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[var(--text)]">
                        {provider.name}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">{provider.installLabel}</p>
                    </div>
                  </div>
                  {provider.experimental && (
                    <span className="font-mono-code shrink-0 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                      Experimental
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <p className="text-xs text-[var(--text-muted)]">Install or verify CLI</p>
                    {provider.installUrl && (
                      <a
                        href={provider.installUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[var(--accent-light)] hover:text-[var(--text)]"
                      >
                        <span>Docs</span>
                        <ExternalIcon size={12} />
                      </a>
                    )}
                  </div>
                  <CopyCommand
                    command={provider.installCmd}
                    label={`${provider.name} install`}
                    compact
                  />
                </div>
                <div>
                  <p className="mb-1 text-xs text-[var(--text-muted)]">Sign in</p>
                  <CopyCommand
                    command={provider.signInCmd}
                    label={`${provider.name} sign in`}
                    compact
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)]">
          <Image
            src="/screenshots/settings-providers.png"
            alt="Mugen Settings Providers screen showing detected agent CLIs and authentication status"
            width={1440}
            height={360}
            sizes="(max-width: 1380px) 100vw, 1300px"
            className="h-auto w-full"
          />
        </div>
      </section>

      {/* Run from source */}
      <section id="source" className="section-rule mt-16 pt-14">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)] sm:text-3xl">
              Run in the browser or build from source
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              Requires Node.js 24 or newer. Running{" "}
              <code className="text-sm text-[var(--accent-light)]">npm run dev</code> starts both
              the local WebSocket server and the web UI at{" "}
              <code className="text-sm text-[var(--accent-light)]">http://localhost:5180</code>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              On Linux, <code className="text-xs text-[var(--text)]">npm install</code> compiles
              the terminal&apos;s native module (<code className="text-xs text-[var(--text)]">node-pty</code>),
              so install Python, <code className="text-xs text-[var(--text)]">make</code>, and a
              C++ compiler first (
              <code className="text-xs text-[var(--accent-light)]">
                sudo apt install build-essential python3
              </code>
              ).
            </p>
            <div className="mt-5">
              <Link
                href="/docs"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]"
              >
                Read full setup docs
              </Link>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <div>
              <p className="mb-1.5 text-xs font-medium text-[var(--text-muted)]">
                1. Clone and start the browser interface
              </p>
              <CopyCommand
                command="git clone https://github.com/ryanmhildan/mugen.git && cd mugen && npm install && npm run dev"
                label="Clone and run Mugen in browser"
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-medium text-[var(--text-muted)]">
                2. Build and launch the Electron desktop app
              </p>
              <CopyCommand command="npm run desktop" label="Launch Electron desktop app" />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-medium text-[var(--text-muted)]">
                3. Package an installer for your current OS (outputs to apps/desktop/release)
              </p>
              <CopyCommand command="npm run dist" label="Build desktop installer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
