import Link from "next/link";
import { RELEASES_URL, REPO_URL } from "@/lib/mugen";
import { MugenMark } from "./Icons";

export function SiteFooter() {
  return (
    <footer className="section-rule bg-[var(--bg)]">
      <div className="mx-auto max-w-[1380px] px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <MugenMark size={22} />
            <p className="text-sm text-[var(--text-secondary)]">
              <span className="font-medium text-[var(--text)]">Mugen</span> (無限) · MIT licensed
              source code
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link
              href="/docs"
              className="inline-flex min-h-[44px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              Docs
            </Link>
            <Link
              href="/download"
              className="inline-flex min-h-[44px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              Download
            </Link>
            <Link
              href="/docs#architecture"
              className="inline-flex min-h-[44px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              Architecture
            </Link>
            <Link
              href="/docs#roadmap"
              className="inline-flex min-h-[44px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              Roadmap
            </Link>
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              Releases
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              GitHub
            </a>
          </nav>
        </div>

        <p className="mt-6 border-t border-[var(--border-subtle)] pt-6 text-xs leading-relaxed text-[var(--text-muted)]">
          Claude is a trademark of Anthropic. Antigravity and Gemini are trademarks of Google.
          Codex, ChatGPT, and GPT are trademarks of OpenAI. Kiro is a product of Amazon Web
          Services, Grok of xAI, and Muse of Meta. Provider icons from LobeHub Icons (MIT). Mugen
          is an independent open-source project and is not affiliated with or endorsed by these
          companies.
        </p>
      </div>
    </footer>
  );
}
