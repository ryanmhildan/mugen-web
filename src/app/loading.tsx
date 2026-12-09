export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[60vh] max-w-[1200px] flex-col items-center justify-center px-5 py-20 text-center"
    >
      <div className="h-7 w-7 rounded-full border-2 border-[var(--border)] border-t-[var(--accent-light)] motion-safe:animate-spin" />
      <p className="mt-4 text-sm text-[var(--text-secondary)]">Loading Mugen release info...</p>
    </div>
  );
}
