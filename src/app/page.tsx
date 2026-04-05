import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default function Home() {
  const posts = getAllPosts();
  const latestPosts = posts.slice(0, 5);

  return (
    <div>
      <section className="mb-20 pt-4">
        <p className="text-sm font-mono text-[var(--color-accent)] mb-4 tracking-wide">
          // a developer&apos;s journal
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tighter mb-5 leading-[1.1]">
          Shaped by Code
        </h1>
        <p className="text-lg text-[var(--color-muted)] leading-relaxed max-w-md">
          Stories about building software, growing teams, and the lessons that
          stick with you.
        </p>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-[var(--color-muted)]">
            Recent Posts
          </h2>
          {posts.length > 5 && (
            <Link
              href="/blog"
              className="text-sm text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors"
            >
              All posts &rarr;
            </Link>
          )}
        </div>
        <div className="space-y-1">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
