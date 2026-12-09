import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[640px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono-code text-xs text-[var(--accent-light)]">404</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[var(--text)] sm:text-3xl">
        Page not found.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        The page you requested does not exist on this site. Go back to the home page, view the
        documentation, or download the latest release.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          Go to home
        </Link>
        <Link
          href="/download"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-raised)]"
        >
          Download Mugen
        </Link>
      </div>
    </div>
  );
}
