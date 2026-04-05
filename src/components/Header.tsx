import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-[var(--color-border)]">
      <nav className="max-w-2xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight hover:opacity-70 transition-opacity"
        >
          shaped by code
        </Link>
        <div className="flex items-center gap-6 text-sm text-[var(--color-muted)]">
          <Link
            href="/blog"
            className="hover:text-[var(--color-foreground)] transition-colors"
          >
            Writing
          </Link>
          <Link
            href="/about"
            className="hover:text-[var(--color-foreground)] transition-colors"
          >
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}
