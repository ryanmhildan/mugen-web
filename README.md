<div align="center">

<img src="public/favicon.svg" width="72" height="72" alt="Mugen logo">

# Mugen Web

**Website, download hub, and documentation for [Mugen](https://github.com/ryanmhildan/mugen).**

[Pages](#pages) ·
[Development](#development) ·
[Project structure](#project-structure) ·
[Deploy](#deploy) ·
[Mugen Desktop](https://github.com/ryanmhildan/mugen)

![Next.js 15](https://img.shields.io/badge/Next.js-15-000000)
![React 19](https://img.shields.io/badge/React-19-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06b6d4)
![Node.js 24+](https://img.shields.io/badge/Node.js-24%2B-3c873a)

</div>

The public site for [Mugen](https://github.com/ryanmhildan/mugen), the local desktop interface for running Claude Code, Antigravity, Codex, OpenCode, Kiro, Grok Build, and Muse Code from one window using your existing subscriptions.

Built with Next.js App Router, React 19, TypeScript, and Tailwind CSS v4. Release versions, installer links, and repository star counts are fetched from the GitHub API with 1-hour ISR caching and fall back to the verified `v0.6.0` release metadata when offline or rate-limited.

## Pages

| Route | What it covers |
| --- | --- |
| `/` | Product overview, OS-aware download CTA, interactive desktop screenshot viewer, BYOS and shared-ACP provider commands, interactive Research -> Review -> Execute walkthrough, tabbed side panel showcase (changes, files, terminals, browsers), Git worktree highlights, per-thread access mode matrix, interface style previews, and monorepo overview |
| `/download` | Latest release download cards with client-side OS detection (Windows `.exe`, Ubuntu/Debian `.deb`, Linux `.AppImage`, macOS roadmap note), SHA-256 release link, agent CLI setup commands, and build-from-source instructions |
| `/docs` | Quick start, provider setup and protocol comparison table, mid-thread handoff and Research -> Review -> Execute, permissions and `127.0.0.1` trust boundaries, Git worktrees and Claude Code session import, system architecture, and roadmap |

## Development

Requires [Node.js 24](https://nodejs.org) or newer.

```powershell
git clone https://github.com/ryanmhildan/mugen-web.git
cd mugen-web
npm install
npm run dev
```

Open `http://localhost:3000`.

### Checks and production build

```powershell
npm run typecheck     # TypeScript strict check (tsc --noEmit)
npm run build         # Production Next.js build
npm run start         # Serve the built production app locally
```

## Project structure

| Path | What it holds |
| --- | --- |
| [`src/app/page.tsx`](src/app/page.tsx) | Landing page (`/`) |
| [`src/app/download/page.tsx`](src/app/download/page.tsx) | Installer downloads, agent setup, and build-from-source guide (`/download`) |
| [`src/app/docs/page.tsx`](src/app/docs/page.tsx) | Product and architecture documentation (`/docs`) |
| [`src/app/layout.tsx`](src/app/layout.tsx) | Root layout, `Inter` and `JetBrains Mono` fonts, Open Graph metadata, header and footer shell |
| [`src/app/globals.css`](src/app/globals.css) | Dark neutral and wisteria-violet design tokens, focus and cursor base rules, reduced-motion handling |
| [`src/lib/mugen.ts`](src/lib/mugen.ts) | GitHub Releases and repo fetcher (`revalidate: 3600`), provider specs, access modes, and roadmap data |
| [`src/components/`](src/components) | Header, footer, OS-aware download controls, copyable CLI blocks, and interactive feature showcases |
| [`public/marks/`](public/marks) | Official provider SVG marks (Claude, Antigravity, Codex, OpenCode, Kiro, Grok, Muse) from LobeHub Icons |
| [`public/screenshots/`](public/screenshots) | Desktop screenshots copied from the Mugen repository |

## Environment variables

No environment variables are required to run or deploy the site. One optional variable controls canonical metadata URLs:

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://mugen.vercel.app` | Base URL used by Next.js `metadataBase` to resolve Open Graph and Twitter card images |

## Deploy

The site is designed for [Vercel](https://vercel.com) with default Next.js settings:

1. Import `ryanmhildan/mugen-web` in Vercel.
2. Keep the default build command (`npm run build`) and output settings.
3. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom domain once connected.

Because the project uses standard Next.js App Router APIs with no platform-specific adapters, it can also be hosted on any Node.js or Next.js-compatible provider.

## Updating screenshots and release info

- **Release version and download URLs:** Update automatically via GitHub Releases API (`ryanmhildan/mugen/releases/latest`). Update `FALLBACK_VERSION` in [`src/lib/mugen.ts`](src/lib/mugen.ts) when you want to bump the offline fallback.
- **Screenshots:** Copy updated PNGs from `mugen/docs/screenshots/` into `public/screenshots/` so the website stays in sync with the desktop app.

## Trademarks & attribution

Claude is a trademark of Anthropic. Antigravity and Gemini are trademarks of Google. Codex, ChatGPT, and GPT are trademarks of OpenAI. Kiro is a product of Amazon Web Services, Grok of xAI, and Muse of Meta. Provider icons come from [LobeHub Icons](https://github.com/lobehub/lobe-icons) (MIT). Mugen is an independent open-source project and is not affiliated with or endorsed by these companies.
