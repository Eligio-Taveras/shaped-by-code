import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default function Home() {
  const posts = getAllPosts();
  const latestPosts = posts.slice(0, 5);

  return (
    <div>
      <section className="mb-16">
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          Shaped by Code
        </h1>
        <p className="text-lg text-[var(--color-muted)] leading-relaxed max-w-lg">
          Stories about being a developer and how it shaped me as a human.
          Personal stories and how they shaped me as a developer.
        </p>
      </section>

      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-medium uppercase tracking-wide text-[var(--color-muted)]">
            Recent Writing
          </h2>
          {posts.length > 5 && (
            <Link
              href="/blog"
              className="text-sm text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
            >
              View all &rarr;
            </Link>
          )}
        </div>
        <div className="divide-y divide-[var(--color-border)]">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
