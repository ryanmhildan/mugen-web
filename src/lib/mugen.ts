export const REPO_OWNER = "ryanmhildan";
export const REPO_NAME = "mugen";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LATEST_RELEASE_URL = `${REPO_URL}/releases/latest`;
export const FALLBACK_VERSION = "0.6.0";

export type PlatformKey = "windows" | "linux-deb" | "linux-appimage" | "macos";

export interface ReleaseAssetInfo {
  platform: PlatformKey;
  label: string;
  shortLabel: string;
  system: string;
  filename: string;
  url: string;
  available: boolean;
  installHint: string;
  note: string;
}

export interface MugenReleaseData {
  version: string;
  tag: string;
  releaseUrl: string;
  publishedAt: string | null;
  stars: number | null;
  assets: Record<PlatformKey, ReleaseAssetInfo>;
}

function buildDefaultAssets(version: string): Record<PlatformKey, ReleaseAssetInfo> {
  const tag = `v${version}`;
  const base = `${REPO_URL}/releases/download/${tag}`;
  return {
    windows: {
      platform: "windows",
      label: "Download for Windows",
      shortLabel: "Windows (.exe)",
      system: "Windows 10 / 11 (x64)",
      filename: `Mugen-Setup-${version}.exe`,
      url: `${base}/Mugen-Setup-${version}.exe`,
      available: true,
      installHint: `Mugen-Setup-${version}.exe`,
      note: "Self-updating NSIS installer (~120 MB). Uses your installed agent CLIs.",
    },
    "linux-deb": {
      platform: "linux-deb",
      label: "Download for Ubuntu / Debian",
      shortLabel: "Ubuntu / Debian (.deb)",
      system: "Ubuntu 24.04+, Debian (amd64)",
      filename: `Mugen-${version}-amd64.deb`,
      url: `${base}/Mugen-${version}-amd64.deb`,
      available: true,
      installHint: `sudo apt install ./Mugen-${version}-amd64.deb`,
      note: "Recommended on Ubuntu 24.04+ so Chromium sandboxing works out of the box.",
    },
    "linux-appimage": {
      platform: "linux-appimage",
      label: "Download AppImage",
      shortLabel: "Other Linux (.AppImage)",
      system: "Linux (x86_64 AppImage)",
      filename: `Mugen-${version}-x86_64.AppImage`,
      url: `${base}/Mugen-${version}-x86_64.AppImage`,
      available: true,
      installHint: `chmod +x Mugen-${version}-x86_64.AppImage && ./Mugen-${version}-x86_64.AppImage`,
      note: "Portable Linux build with built-in auto-update from GitHub Releases.",
    },
    macos: {
      platform: "macos",
      label: "macOS (Planned)",
      shortLabel: "macOS (Planned)",
      system: "macOS (Apple Silicon & Intel)",
      filename: "Planned on roadmap",
      url: `${REPO_URL}#roadmap`,
      available: false,
      installHint: "npm run dev",
      note: "Native macOS installers are on the roadmap. Run from source with Node.js 24+ in the meantime.",
    },
  };
}

interface GitHubReleaseApi {
  tag_name?: string;
  html_url?: string;
  published_at?: string;
  assets?: Array<{
    name?: string;
    browser_download_url?: string;
  }>;
}

interface GitHubRepoApi {
  stargazers_count?: number;
}

export async function getMugenReleaseData(): Promise<MugenReleaseData> {
  let version = FALLBACK_VERSION;
  let tag = `v${FALLBACK_VERSION}`;
  let releaseUrl = LATEST_RELEASE_URL;
  let publishedAt: string | null = null;
  let stars: number | null = null;
  let assets = buildDefaultAssets(version);

  try {
    const [releaseRes, repoRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`, {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      }),
    ]);

    if (releaseRes.ok) {
      const release = (await releaseRes.json()) as GitHubReleaseApi;
      if (release.tag_name) {
        tag = release.tag_name;
        version = release.tag_name.replace(/^v/, "");
        assets = buildDefaultAssets(version);
      }
      if (release.html_url) {
        releaseUrl = release.html_url;
      }
      if (release.published_at) {
        publishedAt = release.published_at;
      }
      if (Array.isArray(release.assets)) {
        for (const asset of release.assets) {
          const name = asset.name ?? "";
          const downloadUrl = asset.browser_download_url;
          if (!downloadUrl) continue;
          if (name.endsWith(".exe")) {
            assets.windows = {
              ...assets.windows,
              filename: name,
              url: downloadUrl,
              installHint: name,
            };
          } else if (name.endsWith(".deb")) {
            assets["linux-deb"] = {
              ...assets["linux-deb"],
              filename: name,
              url: downloadUrl,
              installHint: `sudo apt install ./${name}`,
            };
          } else if (name.endsWith(".AppImage")) {
            assets["linux-appimage"] = {
              ...assets["linux-appimage"],
              filename: name,
              url: downloadUrl,
              installHint: `chmod +x ${name} && ./${name}`,
            };
          }
        }
      }
    }

    if (repoRes.ok) {
      const repo = (await repoRes.json()) as GitHubRepoApi;
      if (typeof repo.stargazers_count === "number" && repo.stargazers_count > 0) {
        stars = repo.stargazers_count;
      }
    }
  } catch {
    // Offline or GitHub API rate-limited: stay on verified v0.6.0 fallback without inventing stats.
  }

  return {
    version,
    tag,
    releaseUrl,
    publishedAt,
    stars,
    assets,
  };
}

export type ProviderId =
  | "claude"
  | "antigravity"
  | "codex"
  | "opencode"
  | "kiro"
  | "grok"
  | "muse";

export interface ProviderSpec {
  id: ProviderId;
  name: string;
  markSrc: string;
  markAlt: string;
  tier: "core" | "acp";
  experimental?: boolean;
  installLabel: string;
  installCmd: string;
  installUrl?: string;
  signInCmd: string;
  protocol: string;
  transport: string;
  summary: string;
}

export const PROVIDERS: ProviderSpec[] = [
  {
    id: "claude",
    name: "Claude Code",
    markSrc: "/marks/claude.svg",
    markAlt: "Claude logo",
    tier: "core",
    installLabel: "Official Claude Code CLI",
    installCmd: "claude --version",
    installUrl: "https://claude.com/product/claude-code",
    signInCmd: "claude auth login",
    protocol: "@anthropic-ai/claude-agent-sdk",
    transport: "SDK query() + session resume",
    summary:
      "Runs through your existing Claude subscription. Supports Claude Code slash commands, skills, and non-destructive session import.",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    markSrc: "/marks/antigravity.svg",
    markAlt: "Antigravity logo",
    tier: "core",
    installLabel: "Antigravity CLI 1.5.1+",
    installCmd: "agy update",
    signInCmd: "agy",
    protocol: "ACP over stdio",
    transport: "JSON-RPC lines via agy acp",
    summary:
      "Connects to Gemini models through your Google sign-in. Runs plan mode, permissions, and image attachments over ACP.",
  },
  {
    id: "codex",
    name: "Codex",
    markSrc: "/marks/codex.svg",
    markAlt: "Codex logo",
    tier: "core",
    installLabel: "OpenAI Codex CLI or app",
    installCmd: "npm i -g @openai/codex",
    signInCmd: "codex login",
    protocol: "JSON-RPC over stdio",
    transport: "codex app-server per turn",
    summary:
      "Uses your ChatGPT or OpenAI Codex login with sandboxed approvals, file-change diffs, and reasoning effort controls.",
  },
  {
    id: "opencode",
    name: "OpenCode",
    markSrc: "/marks/opencode.svg",
    markAlt: "OpenCode logo",
    tier: "core",
    installLabel: "OpenCode CLI 1.18.0+",
    installCmd: "npm i -g opencode-ai",
    signInCmd: "opencode auth login",
    protocol: "ACP over stdio",
    transport: "opencode acp (reads configured models)",
    summary:
      "Use Groq, OpenRouter, or any OpenAI-compatible API key configured in OpenCode. Keys stay in OpenCode's config, never in Mugen.",
  },
  {
    id: "kiro",
    name: "Kiro",
    markSrc: "/marks/kiro.svg",
    markAlt: "Kiro logo",
    tier: "acp",
    installLabel: "Kiro CLI (AWS)",
    installCmd: "kiro-cli --version",
    installUrl: "https://kiro.dev/docs/cli/",
    signInCmd: "kiro-cli login",
    protocol: "Shared ACP adapter",
    transport: "ACP over stdio (models read from agent)",
    summary:
      "Runs through Mugen's shared ACP adapter using your local Kiro CLI sign-in, automatically discovering models exposed by the agent.",
  },
  {
    id: "grok",
    name: "Grok Build",
    markSrc: "/marks/grok.svg",
    markAlt: "Grok logo",
    tier: "acp",
    experimental: true,
    installLabel: "Grok Build CLI (xAI)",
    installCmd: "grok --version",
    installUrl: "https://docs.grok.com/build/overview",
    signInCmd: "grok login",
    protocol: "Shared ACP adapter",
    transport: "ACP over stdio (experimental)",
    summary:
      "Connected through the shared ACP adapter with models read from the CLI. Currently experimental while real-CLI verification completes.",
  },
  {
    id: "muse",
    name: "Muse Code",
    markSrc: "/marks/muse.svg",
    markAlt: "Muse logo",
    tier: "acp",
    experimental: true,
    installLabel: "Muse Code CLI (Meta)",
    installCmd: "muse --version",
    installUrl: "https://dev.meta.ai/docs/muse-code",
    signInCmd: "muse",
    protocol: "Shared ACP adapter",
    transport: "ACP over stdio (experimental)",
    summary:
      "Run muse and sign in with /login. Connected via the shared ACP adapter and currently marked experimental.",
  },
];

export interface SidePanelTabSpec {
  id: "changes" | "files" | "terminals" | "browser";
  label: string;
  headline: string;
  description: string;
  detail: string;
  highlights: string[];
}

export const SIDE_PANEL_TABS: SidePanelTabSpec[] = [
  {
    id: "changes",
    label: "Changes",
    headline: "Git status and inline diffs right next to the chat",
    description:
      "Inspect every modified, added, or untracked file against HEAD without leaving the thread, then commit with one button while keeping push manual.",
    detail: "git status --porcelain · 300 KB diff cap · manual push",
    highlights: [
      "Per-file unified diffs scoped strictly to the thread folder or worktree",
      "One-click commit (git add -A) with your own commit message",
      "Merge worktree branches back into main with merge --no-ff",
    ],
  },
  {
    id: "files",
    label: "Files",
    headline: "Browse repository files with syntax highlighting",
    description:
      "Open files from the active project folder or worktree in tabs alongside the conversation so you can verify edits and read surrounding context.",
    detail: "Project tree · syntax-highlighted viewer · multi-tab",
    highlights: [
      "Follows the thread's checkout or isolated worktree automatically",
      "Open multiple files side by side with browser-style + tabs",
      "Pairs directly with @ file mentions in the composer",
    ],
  },
  {
    id: "terminals",
    label: "Terminals",
    headline: "Real shells that stay alive across threads",
    description:
      "Spawn as many interactive terminals in the project folder as you need. Dev servers, watchers, and test runners keep running while you switch threads.",
    detail: "node-pty · persistent background shells · multiple tabs",
    highlights: [
      "Real PTY shells opened directly inside your thread's project folder",
      "Processes survive thread switches so dev servers never drop",
      "Press + to open another shell tab whenever you need one",
    ],
  },
  {
    id: "browser",
    label: "Browser tabs",
    headline: "Preview the app your agent is building beside the chat",
    description:
      "Open as many embedded browser tabs as you need inside the side panel to inspect localhost previews while steering the agent on the left.",
    detail: "Embedded browser tabs · press + to add · live preview",
    highlights: [
      "Keep localhost previews open right beside the agent transcript",
      "Open multiple URLs across browser tabs without alt-tabbing",
      "Take a screenshot and drop it straight back into the composer",
    ],
  },
];

export interface AccessModeSpec {
  id: "plan" | "ask" | "acceptEdits" | "full";
  label: string;
  shortRule: string;
  description: string;
  fileEdits: string;
  shellCommands: string;
  bestFor: string;
}

export const ACCESS_MODES: AccessModeSpec[] = [
  {
    id: "plan",
    label: "Plan only",
    shortRule: "Read-only research",
    description:
      "Reads files, searches the codebase, and drafts a written plan. No files are modified and no mutating commands run.",
    fileEdits: "Blocked",
    shellCommands: "Read-only only",
    bestFor: "The Research stage of Research -> Review -> Execute.",
  },
  {
    id: "ask",
    label: "Ask first",
    shortRule: "Approve every action",
    description:
      "Every file edit and shell command pauses in a permission card until you explicitly allow or refuse it.",
    fileEdits: "Waits for approval",
    shellCommands: "Waits for approval",
    bestFor: "Sensitive refactors, unfamiliar repositories, and production configs.",
  },
  {
    id: "acceptEdits",
    label: "Accept edits",
    shortRule: "Auto-edit, guard shell",
    description:
      "Applies code edits and basic file operations automatically while keeping arbitrary shell commands gated.",
    fileEdits: "Allowed",
    shellCommands: "Restricted",
    bestFor: "Executing an approved implementation plan quickly.",
  },
  {
    id: "full",
    label: "Full access",
    shortRule: "Unattended in worktree",
    description:
      "Allows file edits and shell commands without prompting. Pair it with a dedicated git worktree to isolate changes from your main checkout.",
    fileEdits: "Allowed",
    shellCommands: "Allowed",
    bestFor: "Isolated feature threads running tests and builds end to end.",
  },
];

export const ROADMAP_ITEMS = [
  {
    version: "v0.1.0",
    done: true,
    label: "Claude, Antigravity, and Codex adapters, shared event model, Ask first approvals, Windows installer",
  },
  {
    version: "v0.2.0",
    done: true,
    label: "Per-thread git worktrees and isolated branches, auto-update from GitHub Releases",
  },
  {
    version: "v0.3.0",
    done: true,
    label: "Image attachments for every agent, Linux .deb and AppImage builds via GitHub Actions",
  },
  {
    version: "v0.4.0",
    done: true,
    label: "@ file mentions, recent folder picker, Winter and Night interface styles",
  },
  {
    version: "v0.5.0",
    done: true,
    label: "Slash commands (Mugen and Claude Code skills), compaction in the transcript",
  },
  {
    version: "v0.6.0",
    done: true,
    label: "Tabbed side panel (changes, files, terminals, browsers), OpenCode, Kiro, Grok Build, and Muse Code",
  },
  {
    version: "Planned",
    done: false,
    label: "Verify Grok Build and Muse Code against their real CLIs",
  },
  {
    version: "Planned",
    done: false,
    label: "Native macOS builds (Apple Silicon and Intel)",
  },
  {
    version: "Planned",
    done: false,
    label: "Remote access with authentication",
  },
];
