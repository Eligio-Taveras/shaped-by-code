export default function Footer() {
  return (
    <footer className="w-full border-t border-[var(--color-border)]">
      <div className="max-w-2xl mx-auto px-6 py-8 text-sm text-[var(--color-muted)]">
        <p>Shaped by Code &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
