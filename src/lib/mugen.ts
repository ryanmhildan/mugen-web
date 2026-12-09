export const REPO_OWNER = "ryanmhildan";
export const REPO_NAME = "mugen";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LATEST_RELEASE_URL = `${REPO_URL}/releases/latest`;
export const FALLBACK_VERSION = "0.4.0";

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
    // Offline or GitHub API rate-limited: stay on verified v0.4.0 fallback without inventing stats.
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

export interface ProviderSpec {
  id: "claude" | "antigravity" | "codex";
  name: string;
  markSrc: string;
  markAlt: string;
  installLabel: string;
  installCmd: string;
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
    installLabel: "Official Claude Code CLI",
    installCmd: "claude --version",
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
    installLabel: "OpenAI Codex CLI or app",
    installCmd: "npm i -g @openai/codex",
    signInCmd: "codex login",
    protocol: "JSON-RPC over stdio",
    transport: "codex app-server per turn",
    summary:
      "Uses your ChatGPT or OpenAI Codex login with sandboxed approvals, file-change diffs, and reasoning effort controls.",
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
  { version: "v0.1.0", done: true, label: "Claude, Antigravity, and Codex adapters, shared event model, Ask first approvals, Windows installer" },
  { version: "v0.2.0", done: true, label: "Per-thread git worktrees and isolated branches, auto-update from GitHub Releases" },
  { version: "v0.3.0", done: true, label: "Image attachments for every agent, Linux .deb and AppImage builds via GitHub Actions" },
  { version: "v0.4.0", done: true, label: "@ file mentions, recent folder picker, Winter and Night interface styles" },
  { version: "Planned", done: false, label: "Native macOS builds (Apple Silicon and Intel)" },
  { version: "Planned", done: false, label: "Remote access with authentication" },
];
