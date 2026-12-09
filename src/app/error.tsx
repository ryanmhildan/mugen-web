"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[640px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono-code text-xs text-[var(--danger)]">Page error</p>
      <h1 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[var(--text)] sm:text-3xl">
        Could not load this view.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        {error.message || "An unexpected error occurred while rendering the page."}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-raised)]"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
