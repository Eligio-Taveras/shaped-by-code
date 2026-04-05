export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--color-border)]">
      <div className="max-w-2xl mx-auto px-6 py-10 flex items-center justify-between text-sm text-[var(--color-muted)]">
        <p>Shaped by Code &copy; {new Date().getFullYear()}</p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Eligio-Taveras"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--color-foreground)] transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
