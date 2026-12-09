# Mugen Web

Marketing site, download hub, and documentation for [Mugen](https://github.com/ryanmhildan/mugen).

## Stack

- Next.js (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Deployed on Vercel (uses ISR with 1-hour revalidation against GitHub Releases)

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run typecheck
npm run build
```

## Deploy to Vercel

Connect this repository in Vercel with default Next.js settings (`npm run build`). No environment variables are required.
