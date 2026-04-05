export const metadata = {
  title: "About | Shaped by Code",
  description: "About the author of Shaped by Code",
};

export default function About() {
  return (
    <div>
      <p className="text-sm font-mono text-[var(--color-accent)] mb-4 tracking-wide">
        // about
      </p>
      <div className="prose">
        <h1>The person behind the code</h1>
        <p>
          I&apos;m a software engineer who&apos;s spent years building games,
          distributed systems, data pipelines, and engineering teams. Each chapter
          left me with something I still carry today &mdash; a mental model, a
          technique, a hard lesson about people or process or architecture.
        </p>
        <p>
          This blog is where I share those stories. Some are technical. Some are
          about leadership. Most are both. What they have in common is that
          they&apos;re real.
        </p>
        <p>
          I started writing because I realized nobody outside my company knows what
          I&apos;ve built or how I think. That felt like a gap worth closing.
        </p>
      </div>
    </div>
  );
}
