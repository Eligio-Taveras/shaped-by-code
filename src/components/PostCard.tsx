import Link from "next/link";
import { PostMeta } from "@/lib/posts";
import { format, parseISO } from "date-fns";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group">
      <Link
        href={`/blog/${post.slug}`}
        className="block py-8 px-5 -mx-5 rounded-xl hover:bg-[var(--color-surface-hover)] transition-colors"
      >
        <div className="flex items-center gap-3 text-sm text-[var(--color-muted)] mb-3">
          <time dateTime={post.date}>
            {format(parseISO(post.date), "MMM d, yyyy")}
          </time>
          <span className="text-[var(--color-border)]">/</span>
          <span>{post.readingTime}</span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-[var(--color-foreground)] group-hover:text-[var(--color-accent)] transition-colors mb-2">
          {post.title}
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed text-[0.95rem]">
          {post.excerpt}
        </p>
        {post.tags.length > 0 && (
          <div className="flex gap-2 mt-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-[var(--color-tag-bg)] text-[var(--color-tag-text)] border border-[var(--color-border)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>
    </article>
  );
}
