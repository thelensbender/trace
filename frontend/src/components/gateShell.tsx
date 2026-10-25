export const inputClass =
  "w-full rounded-lg border border-[color:var(--border)] bg-[var(--page-bg)] px-4 py-3 text-sm text-[color:var(--text)] placeholder:text-[color:var(--text-muted)] focus:border-[color:var(--brand)] focus:outline-none focus:ring-2 focus:ring-[color:var(--brand)]";

export const primaryButton =
  "rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-hover)] disabled:cursor-not-allowed disabled:opacity-50";

export const ghostButton =
  "rounded-full border border-[color:var(--border)] px-4 py-2 text-sm font-medium text-[color:var(--text)] transition-colors hover:bg-[var(--button-T-hover)]";

export default function GateShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col bg-[var(--page-bg)] text-[color:var(--text)]">
      <header className="border-b border-[color:var(--border)] bg-[var(--card)] px-8 py-4">
        <span className="text-sm font-bold">Trace</span>
      </header>

      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-sm rounded-2xl border border-[color:var(--border)] bg-[var(--card)] p-8">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {subtitle && (
            <p className="mt-2 text-sm text-[color:var(--text-muted)]">
              {subtitle}
            </p>
          )}
          <div className="mt-6">{children}</div>
        </div>
      </div>

      <footer className="px-8 py-4 text-center text-xs text-[color:var(--text-muted)]">
        Built by students, for students.
      </footer>
    </main>
  );
}