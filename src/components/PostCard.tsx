import Link from "next/link";
import { PostMeta } from "@/lib/posts";
import { format, parseISO } from "date-fns";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block py-6">
        <div className="flex items-center gap-3 text-sm text-[var(--color-muted)] mb-2">
          <time dateTime={post.date}>
            {format(parseISO(post.date), "MMMM d, yyyy")}
          </time>
          <span>&middot;</span>
          <span>{post.readingTime}</span>
        </div>
        <h2 className="text-xl font-semibold tracking-tight group-hover:text-[var(--color-accent)] transition-colors mb-2">
          {post.title}
        </h2>
        <p className="text-[var(--color-muted)] leading-relaxed">
          {post.excerpt}
        </p>
        {post.tags.length > 0 && (
          <div className="flex gap-2 mt-3">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-[var(--color-tag-bg)] text-[var(--color-tag-text)]"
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
