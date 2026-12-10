import type { Metadata } from "next";
import Link from "next/link";
import { CopyCommand } from "@/components/CopyCommand";
import { CheckIcon, ExternalIcon } from "@/components/Icons";
import { ACCESS_MODES, PROVIDERS, REPO_URL, ROADMAP_ITEMS, SIDE_PANEL_TABS } from "@/lib/mugen";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Documentation for installing Mugen, connecting Claude Code, Antigravity, Codex, OpenCode, Kiro, Grok Build, and Muse Code, using the tabbed side panel, git worktrees, and Mugen's architecture.",
};

const DOC_SECTIONS = [
  { id: "install", label: "Quick start" },
  { id: "providers", label: "Providers & protocols" },
  { id: "workflows", label: "Research -> Review -> Execute" },
  { id: "side-panel", label: "Side panel & terminals" },
  { id: "permissions", label: "Permissions & security" },
  { id: "git", label: "Git, worktrees & import" },
  { id: "architecture", label: "Architecture" },
  { id: "roadmap", label: "Roadmap" },
];

const PROTOCOL_ROWS = [
  {
    aspect: "Integration",
    claude: "@anthropic-ai/claude-agent-sdk query()",
    acp: "agy acp, opencode acp, Kiro, Grok Build, Muse Code",
    codex: "codex app-server spawned per turn",
  },
  {
    aspect: "Wire format",
    claude: "SDK message objects",
    acp: "ACP JSON-RPC lines on stdio",
    codex: "JSON-RPC lines on stdio",
  },
  {
    aspect: "Models",
    claude: "Anthropic Claude models",
    acp: "Built-in (Antigravity) or read from the agent CLI",
    codex: "OpenAI Codex models",
  },
  {
    aspect: "Session resume",
    claude: "SDK session_id",
    acp: "session/new or session/resume",
    codex: "thread/start or thread/resume",
  },
  {
    aspect: "Approvals (Ask first)",
    claude: "canUseTool callback",
    acp: "session/request_permission",
    codex: "item/*/requestApproval",
  },
  {
    aspect: "File changes",
    claude: "Edit / Write tool inputs mapped to diffs",
    acp: "Diffs in tool_call_update",
    codex: "Unified diffs in fileChange items",
  },
  {
    aspect: "Images",
    claude: "Base64 image blocks",
    acp: "Base64 image blocks in session/prompt",
    codex: "localImage with stored file path",
  },
];

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="grid items-start gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
        {/* Desktop sidebar TOC */}
        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <p className="text-xs font-semibold text-[var(--text-muted)]">On this page</p>
          <nav aria-label="Documentation sections" className="mt-3 flex flex-col gap-1">
            {DOC_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-[var(--radius-sm)] px-3 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--text)]"
              >
                {section.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <a
              href={`${REPO_URL}/blob/main/docs/architecture.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-light)] hover:text-[var(--text)]"
            >
              <span>Full architecture.md on GitHub</span>
              <ExternalIcon size={13} />
            </a>
          </div>
        </aside>

        {/* Main documentation column */}
        <div className="min-w-0 max-w-[820px]">
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text)]">
            Mugen Documentation
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            How to install Mugen, connect Claude Code, Antigravity, Codex, OpenCode, and ACP
            agents, use the tabbed side panel, isolate work in git worktrees, and understand the
            local event architecture.
          </p>

          {/* Mobile TOC */}
          <details className="mt-6 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] p-4 lg:hidden">
            <summary className="text-sm font-medium text-[var(--text)]">
              Jump to section
            </summary>
            <nav aria-label="Mobile documentation sections" className="mt-3 flex flex-col gap-1">
              {DOC_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </details>

          {/* 1. Quick start */}
          <section id="install" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Quick start
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Install a prebuilt package from the{" "}
              <Link
                href="/download"
                className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] underline-offset-4 hover:text-[var(--text)]"
              >
                Download page
              </Link>{" "}
              (Windows <code className="text-sm text-[var(--text)]">.exe</code>, Ubuntu/Debian{" "}
              <code className="text-sm text-[var(--text)]">.deb</code>, or Linux{" "}
              <code className="text-sm text-[var(--text)]">.AppImage</code>), or run Mugen directly
              from source with Node.js 24 or newer.
            </p>
            <div className="mt-4 space-y-2.5">
              <CopyCommand
                command="git clone https://github.com/ryanmhildan/mugen.git && cd mugen"
                label="Clone Mugen"
              />
              <CopyCommand command="npm install && npm run dev" label="Run Mugen dev server" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Open <code className="text-[var(--accent-light)]">http://localhost:5180</code>, pick
              a project folder, and start a thread. On Linux,{" "}
              <code className="text-[var(--text)]">npm install</code> builds the terminal native
              module (<code className="text-[var(--text)]">node-pty</code>), so install{" "}
              <code className="text-[var(--accent-light)]">build-essential python3</code> first.
              Run <code className="text-[var(--text)]">npm run typecheck</code> and{" "}
              <code className="text-[var(--text)]">npm test</code> to verify locally without any
              agent or network access.
            </p>
          </section>

          {/* 2. Providers & protocols */}
          <section id="providers" className="section-rule mt-12 scroll-mt-24 pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Providers and protocols
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Mugen connects to each coding agent through its official CLI and your existing local
              sign-in. Every provider adapter normalizes its native wire format into one shared{" "}
              <code className="text-[var(--accent-light)]">ThreadEvent</code> stream, so the UI and
              SQLite database never depend on a specific provider. OpenCode, Kiro, Grok Build, and
              Muse Code share Mugen&apos;s ACP adapter (Grok Build and Muse Code are currently
              experimental).
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PROVIDERS.map((p) => (
                <div
                  key={p.id}
                  className="min-w-0 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--text)]">{p.name}</p>
                    {p.experimental && (
                      <span className="font-mono-code rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)]">
                        Experimental
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{p.installLabel}</p>
                  <div className="mt-3">
                    <CopyCommand command={p.signInCmd} label={`${p.name} login`} compact />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface)] text-[var(--text)]">
                    <th className="px-4 py-3 font-semibold">Aspect</th>
                    <th className="px-4 py-3 font-semibold">Claude Code</th>
                    <th className="px-4 py-3 font-semibold">ACP agents</th>
                    <th className="px-4 py-3 font-semibold">Codex</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                  {PROTOCOL_ROWS.map((row) => (
                    <tr key={row.aspect}>
                      <th className="px-4 py-3 font-medium text-[var(--text)]">{row.aspect}</th>
                      <td className="px-4 py-3">{row.claude}</td>
                      <td className="px-4 py-3">{row.acp}</td>
                      <td className="px-4 py-3">{row.codex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Workflows */}
          <section id="workflows" className="section-rule mt-12 scroll-mt-24 pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Switching agents, compaction, and Research -&gt; Review -&gt; Execute
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              You can switch models or providers in the middle of any thread. Because the new
              provider has no session to resume,{" "}
              <code className="text-[var(--accent-light)]">handoff.ts</code> serializes the
              conversation so far (messages, tool calls, and results, capped at 60,000 characters
              while preserving the opening task message and the newest turns) and hands it to the
              new agent as context. Long sessions also support transcript compaction and slash
              commands via <code className="text-[var(--text)]">/</code>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              When starting a thread in{" "}
              <strong className="text-[var(--text)]">Research -&gt; Review -&gt; Execute</strong>{" "}
              mode, the research model runs strictly in plan mode without modifying files. Once a
              plan is written, Mugen pauses for review. Approving hands the thread over to your
              chosen execution model at the access level you configured.
            </p>
          </section>

          {/* 4. Side panel */}
          <section id="side-panel" className="section-rule mt-12 scroll-mt-24 pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Side panel: changes, files, terminals, and browsers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Added in v0.6.0, Mugen includes a tabbed side panel next to the conversation. Press{" "}
              <code className="text-[var(--text)]">+</code> to add new tabs as you would in a
              browser. Real terminal shells stay alive in the background even when you switch to
              another thread.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SIDE_PANEL_TABS.map((tab) => (
                <div
                  key={tab.id}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                >
                  <p className="text-sm font-semibold text-[var(--text)]">{tab.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {tab.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Permissions & security */}
          <section id="permissions" className="section-rule mt-12 scroll-mt-24 pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Permissions and trust boundaries
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {ACCESS_MODES.map((mode) => (
                <div
                  key={mode.id}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                >
                  <p className="text-sm font-semibold text-[var(--text)]">{mode.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {mode.description}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li className="flex items-start gap-2.5">
                <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
                <span>
                  <strong className="text-[var(--text)]">No credential storage:</strong> Mugen
                  never reads, stores, or forwards provider tokens or API keys. Signing in opens
                  each CLI&apos;s native login flow in a terminal window, and OpenCode API keys
                  stay in OpenCode&apos;s own config.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
                <span>
                  <strong className="text-[var(--text)]">Local-only binding:</strong> the server
                  listens only on <code className="text-[var(--accent-light)]">127.0.0.1</code> and
                  checks the WebSocket <code className="text-[var(--accent-light)]">Origin</code>{" "}
                  header.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckIcon size={16} className="mt-0.5 shrink-0 text-[var(--success)]" />
                <span>
                  <strong className="text-[var(--text)]">Local data directory:</strong> threads,
                  events, and attachments live in{" "}
                  <code className="text-[var(--accent-light)]">~/.mugen/mugen.db</code> (override
                  with <code className="text-[var(--text)]">MUGEN_HOME</code>).
                </span>
              </li>
            </ul>
          </section>

          {/* 6. Git, worktrees & session import */}
          <section id="git" className="section-rule mt-12 scroll-mt-24 pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Git, worktrees, and session import
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              The Changes panel calls your local <code className="text-[var(--text)]">git</code>{" "}
              binary to display <code className="text-[var(--text)]">status --porcelain</code> and
              diffs against <code className="text-[var(--text)]">HEAD</code> (capped at 300 KB per
              file, skipping binaries). Commits run <code className="text-[var(--text)]">git add -A</code>;
              Mugen never pushes to remotes.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Enabling a worktree creates an isolated directory in{" "}
              <code className="text-[var(--accent-light)]">~/.mugen/worktrees/&lt;repo-hash&gt;/&lt;id&gt;</code>{" "}
              on a <code className="text-[var(--accent-light)]">mugen/*</code> branch. Merging uses{" "}
              <code className="text-[var(--text)]">merge --no-ff</code> only when your base branch
              is clean, and aborts cleanly if conflicts occur.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              You can also import existing Claude Code transcripts from{" "}
              <code className="text-[var(--accent-light)]">~/.claude/projects</code>. The first
              turn resumes with <code className="text-[var(--text)]">forkSession</code>, leaving
              Claude Code&apos;s original JSONL session untouched.
            </p>
          </section>

          {/* 7. Architecture */}
          <section id="architecture" className="section-rule mt-12 scroll-mt-24 pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              The React UI communicates over a local WebSocket with the Node 24 server. All thread
              events are appended to SQLite so any reconnecting window reconstructs the full
              transcript from stored events.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
              <code>{`Web UI (React + Vite) <-- WebSocket --> Server (Node 24, 127.0.0.1 only)
                                         |- Orchestrator: threads, turns, events
                                         |- SQLite (node:sqlite): ~/.mugen/mugen.db
                                         |- Git, worktrees, terminals (node-pty)
                                         \`- Provider adapters
                                             |- Claude: @anthropic-ai/claude-agent-sdk
                                             |- Antigravity: ACP over \`agy acp\`
                                             |- OpenCode: ACP over \`opencode acp\`
                                             |- Kiro, Grok Build, Muse Code: shared ACP adapter
                                             \`- Codex: JSON-RPC over \`codex app-server\``}</code>
            </pre>
          </section>

          {/* 8. Roadmap */}
          <section id="roadmap" className="section-rule mt-12 scroll-mt-24 pt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--text)]">
              Roadmap
            </h2>
            <ul className="mt-4 space-y-3">
              {ROADMAP_ITEMS.map((item) => (
                <li
                  key={`${item.version}-${item.label}`}
                  className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-sm"
                >
                  <span
                    className={`font-mono-code mt-0.5 shrink-0 rounded px-2 py-0.5 text-xs ${
                      item.done
                        ? "bg-[var(--success-soft)] text-[var(--success)]"
                        : "bg-[var(--accent-soft)] text-[var(--accent-light)]"
                    }`}
                  >
                    {item.version}
                  </span>
                  <span className="text-[var(--text-secondary)]">{item.label}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
