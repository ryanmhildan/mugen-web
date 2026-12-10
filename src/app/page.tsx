import Image from "next/image";
import Link from "next/link";
import { AccessModeShowcase } from "@/components/AccessModeShowcase";
import { CopyCommand } from "@/components/CopyCommand";
import { DownloadButton } from "@/components/DownloadButton";
import { HeroProviderTiles } from "@/components/HeroProviderTiles";
import { HeroShowcase } from "@/components/HeroShowcase";
import { CheckIcon, ExternalIcon, GitHubIcon } from "@/components/Icons";
import { SidePanelShowcase } from "@/components/SidePanelShowcase";
import { StylePreview } from "@/components/StylePreview";
import { WorkflowShowcase } from "@/components/WorkflowShowcase";
import { getMugenReleaseData, PROVIDERS, REPO_URL } from "@/lib/mugen";

const MONOREPO_PACKAGES = [
  {
    name: "packages/contracts",
    role: "Shared wire types (ClientMessage, ServerMessage, ThreadEvent) enforced across server and UI.",
  },
  {
    name: "apps/server",
    role: "Local Node 24 orchestrator on 127.0.0.1, SDK/ACP/JSON-RPC adapters, node-pty terminals, git worktrees, and built-in node:sqlite.",
  },
  {
    name: "apps/web",
    role: "React + Vite desktop UI, tabbed side panel, and token-based design system.",
  },
  {
    name: "apps/desktop",
    role: "Sandboxed Electron shell with context isolation, auto-update, and Windows/Linux installers.",
  },
];

const DAILY_DETAILS = [
  {
    title: "Attach screenshots and mention files",
    body: "Paste, drop, or attach up to 4 images per message and every agent sees them. Type @ in the composer to reference project files directly.",
  },
  {
    title: "Slash commands and transcript compaction",
    body: "Type / to switch access levels, open a panel, start a thread, or run Claude Code commands and skills. Long threads compact cleanly in the transcript.",
  },
  {
    title: "Import existing Claude Code sessions",
    body: "Pull transcripts from ~/.claude/projects and continue them as a forked branch. Your original Claude Code session file is never modified.",
  },
];

export default async function HomePage() {
  const release = await getMugenReleaseData();
  const coreProviders = PROVIDERS.filter((p) => p.tier === "core");
  const acpProviders = PROVIDERS.filter((p) => p.tier === "acp");

  return (
    <>
      {/* Hero */}
      <section className="hero-ambient relative overflow-x-clip">
        <div className="relative mx-auto max-w-[1380px] px-5 pb-24 pt-20 sm:px-8 sm:pb-36 sm:pt-28 lg:px-10 lg:pb-44 lg:pt-32">
          <HeroProviderTiles />

          <div className="relative mx-auto max-w-[920px] text-center">
            <h1 className="animate-hero-enter text-[clamp(2.45rem,5.6vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--text)]">
              One desktop for your coding agents.
            </h1>

            <p className="animate-hero-enter-delay-1 mx-auto mt-6 max-w-[700px] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Run Claude Code, Antigravity, Codex, OpenCode, Kiro, and more from one fast local
              interface. Research with Gemini, review the plan, and let Claude or Codex build it in
              the same thread.
            </p>

            <div className="animate-hero-enter-delay-2 mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <DownloadButton release={release} size="lg" />
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3 text-[15px] font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
              >
                <GitHubIcon size={16} />
                <span>Browse source</span>
                <ExternalIcon size={14} className="text-[var(--text-muted)]" />
              </a>
            </div>

            <p className="mt-4 text-xs text-[var(--text-muted)] sm:text-[13px]">
              v{release.version} · MIT open source ·{" "}
              <Link
                href="/download"
                className="text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text)]"
              >
                Windows (.exe), Ubuntu/Debian (.deb), Linux (.AppImage)
              </Link>
              {" · "}macOS planned
            </p>
          </div>

          <HeroShowcase />
        </div>
      </section>

      {/* Bring your own subscriptions */}
      <section id="providers" className="section-rule bg-[var(--bg)]">
        <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-40">
          <div className="max-w-[780px]">
            <h2 className="text-[clamp(1.85rem,3.5vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text)]">
              Bring the subscriptions and API configs you already have.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Mugen drives each agent through its official CLI and your local sign-in. It has no
              account of its own, resells no tokens, and never reads or forwards your credentials.
              Through OpenCode, you can also use Groq, OpenRouter, or any OpenAI-compatible key
              while keeping keys strictly in OpenCode&apos;s config.
            </p>
          </div>

          {/* 4 core providers */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
            {coreProviders.map((provider) => (
              <article
                key={provider.id}
                className="flex min-w-0 flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface)]">
                      <Image
                        src={provider.markSrc}
                        alt={provider.markAlt}
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px]"
                      />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[var(--text)]">
                        {provider.name}
                      </h3>
                      <p className="font-mono-code truncate text-xs text-[var(--text-muted)]">
                        {provider.protocol}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {provider.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                    Sign in locally
                  </p>
                  <CopyCommand
                    command={provider.signInCmd}
                    label={`${provider.name} sign-in command`}
                    compact
                  />
                </div>
              </article>
            ))}
          </div>

          {/* 3 shared-ACP agents added in v0.6.0 */}
          <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[var(--text)]">
                Also on Mugen&apos;s shared ACP adapter
              </p>
              <p className="font-mono-code text-xs text-[var(--text-muted)]">
                Models discovered directly from each CLI
              </p>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {acpProviders.map((provider) => (
                <div
                  key={provider.id}
                  className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface)]/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={provider.markSrc}
                        alt={provider.markAlt}
                        width={20}
                        height={20}
                        className="h-5 w-5 shrink-0"
                      />
                      <span className="text-sm font-semibold text-[var(--text)]">
                        {provider.name}
                      </span>
                    </div>
                    {provider.experimental && (
                      <span className="font-mono-code rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                        Experimental
                      </span>
                    )}
                  </div>
                  <CopyCommand
                    command={provider.signInCmd}
                    label={`${provider.name} sign-in command`}
                    compact
                  />
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-8 text-sm text-[var(--text-secondary)] sm:grid-cols-3">
            <li className="flex items-start gap-2.5">
              <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
              <span>Local server binds strictly to 127.0.0.1 with origin validation.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
              <span>Switch models or providers mid-thread without losing history.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
              <span>Settings -&gt; Providers detects CLI versions and login status automatically.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Research -> Review -> Execute */}
      <section id="workflow" className="section-rule bg-[var(--bg-elevated)]/40">
        <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-40">
          <WorkflowShowcase />
        </div>
      </section>

      {/* Side panel: Code, terminals, and browsers (v0.6.0 flagship) */}
      <section id="side-panel" className="section-rule bg-[var(--bg)]">
        <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-40">
          <div className="max-w-[780px]">
            <h2 className="text-[clamp(1.85rem,3.5vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text)]">
              Code, terminals, and browsers beside the chat.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Keep everything for a task inside one tabbed side panel: review diffs, read files
              with syntax highlighting, run persistent shells that survive thread switches, and
              open live browser tabs for the app your agent is building. Press + to add a tab.
            </p>
          </div>

          <div className="mt-10 lg:mt-12">
            <SidePanelShowcase />
          </div>
        </div>
      </section>

      {/* Git built-in & parallel worktrees */}
      <section id="git" className="section-rule bg-[var(--bg-elevated)]/40">
        <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-40">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16 xl:gap-20">
            <div className="min-w-0">
              <h2 className="text-[clamp(1.85rem,3.5vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text)]">
                Parallel threads on one repository, with Git built in.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                Give any thread its own git worktree and branch so several agents can edit the same
                project concurrently without touching your main checkout or stepping on each other.
              </p>

              <ul className="mt-7 space-y-3.5 text-sm text-[var(--text-secondary)]">
                <li className="flex items-start gap-2.5">
                  <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
                  <span>
                    <strong className="font-medium text-[var(--text)]">Isolated worktrees:</strong>{" "}
                    each thread runs in <code className="text-xs text-[var(--accent-light)]">~/.mugen/worktrees</code> on its own <code className="text-xs text-[var(--accent-light)]">mugen/*</code> branch.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
                  <span>
                    <strong className="font-medium text-[var(--text)]">Inline diffs and one-click commit:</strong>{" "}
                    review changed files against HEAD and commit from the Changes panel. Pushing
                    always stays manual.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
                  <span>
                    <strong className="font-medium text-[var(--text)]">Safe merge back:</strong>{" "}
                    merges with <code className="text-xs text-[var(--accent-light)]">merge --no-ff</code> only when your base branch is clean, and aborts automatically on conflict.
                  </span>
                </li>
              </ul>
            </div>

            <div className="min-w-0 space-y-4">
              <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface)]/70 px-4 py-3 text-xs">
                  <span className="font-mono-code text-[var(--text)]">
                    mugen/1a2b3c4d -&gt; main
                  </span>
                  <div className="font-mono-code flex items-center gap-2">
                    <span className="rounded bg-[var(--success-soft)] px-1.5 py-0.5 text-[var(--success)]">
                      +1
                    </span>
                    <span className="rounded bg-[var(--danger-soft)] px-1.5 py-0.5 text-[var(--danger)]">
                      -0
                    </span>
                    <span className="text-[var(--text-muted)]">pushing stays with you</span>
                  </div>
                </div>
                <div className="relative aspect-[16/10] w-full bg-[#0a0a0a]">
                  <Image
                    src="/screenshots/changes.png"
                    alt="Mugen Changes panel showing git status, diff lines, and Commit all button"
                    width={1440}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="h-full w-full object-cover object-right-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Control & daily workflow */}
      <section id="control" className="section-rule bg-[var(--bg)]">
        <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-40">
          <div className="max-w-[760px]">
            <h2 className="text-[clamp(1.85rem,3.5vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text)]">
              Built for control and long coding sessions.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              Decide how much autonomy each thread gets, attach screenshots or file mentions, and
              tailor the interface between Winter, Night, and Light styles.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-10 lg:mt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div className="min-w-0 space-y-6">
              <AccessModeShowcase />

              <div className="divide-y divide-[var(--border-subtle)] rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)]">
                {DAILY_DETAILS.map((item) => (
                  <div key={item.title} className="p-5">
                    <h3 className="text-[15px] font-semibold text-[var(--text)]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <StylePreview />
          </div>
        </div>
      </section>

      {/* Open source & architecture */}
      <section id="open-source" className="section-rule bg-[var(--bg-elevated)]/40">
        <div className="mx-auto max-w-[1380px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-40">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 xl:gap-20">
            <div className="min-w-0">
              <h2 className="text-[clamp(1.85rem,3.5vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text)]">
                MIT licensed. Inspect every adapter and run from source.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                Every provider sits behind a small async-generator adapter that emits one shared
                event model. Store threads locally in SQLite using Node 24&apos;s built-in{" "}
                <code className="text-sm text-[var(--accent-light)]">node:sqlite</code>.
              </p>

              <div className="mt-6 space-y-2.5">
                <CopyCommand
                  command="git clone https://github.com/ryanmhildan/mugen.git && cd mugen"
                  label="Clone Mugen repository"
                />
                <CopyCommand command="npm install && npm run dev" label="Install and run Mugen in browser" />
                <CopyCommand command="npm run desktop" label="Launch Electron desktop app" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/docs#architecture"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-raised)]"
                >
                  Read the architecture
                </Link>
                <a
                  href={`${REPO_URL}/fork`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[var(--radius-md)] px-4 py-2 text-sm font-medium text-[var(--accent-light)] transition-colors hover:bg-[var(--accent-soft)]"
                >
                  <span>Fork on GitHub</span>
                  <ExternalIcon size={14} />
                </a>
              </div>
            </div>

            <div className="min-w-0 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <h3 className="text-sm font-semibold text-[var(--text)]">Monorepo layout</h3>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  Node.js 24+ · TypeScript strict
                </span>
              </div>

              <dl className="mt-4 divide-y divide-[var(--border-subtle)]">
                {MONOREPO_PACKAGES.map((pkg) => (
                  <div key={pkg.name} className="py-3.5 first:pt-1 last:pb-1">
                    <dt className="font-mono-code text-sm font-medium text-[var(--accent-light)]">
                      {pkg.name}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pkg.role}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-rule bg-[var(--bg)]">
        <div className="mx-auto max-w-[900px] px-5 py-24 text-center sm:px-8 sm:py-32 lg:py-44">
          <h2 className="text-[clamp(1.95rem,4vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text)]">
            One interface for every coding agent you run.
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-base leading-relaxed text-[var(--text-secondary)]">
            Install Mugen v{release.version}, point it at the agent CLIs you already signed in to,
            and keep your threads, files, terminals, browsers, and worktrees in one window.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <DownloadButton release={release} size="lg" />
            <Link
              href="/download"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-3 text-[15px] font-medium text-[var(--text)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
            >
              All platforms & checksums
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
