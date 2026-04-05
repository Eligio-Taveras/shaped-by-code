import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs } from "@/lib/posts";
import { format, parseISO } from "date-fns";
import { MDXRemote } from "@/components/MDXRemote";
import Giscus from "@/components/Giscus";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = getPostBySlug(slug);
    return {
      title: `${post.title} | Shaped by Code`,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: "article",
        publishedTime: post.date,
        tags: post.tags,
      },
    };
  } catch {
    return { title: "Post Not Found" };
  }
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article>
      <header className="mb-12">
        <Link
          href="/blog"
          className="text-sm font-mono text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors mb-6 inline-block"
        >
          &larr; Back to posts
        </Link>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tighter mb-4 leading-[1.1]">
          {post.title}
        </h1>
        <div className="flex items-center gap-3 text-sm text-[var(--color-muted)]">
          <time dateTime={post.date}>
            {format(parseISO(post.date), "MMMM d, yyyy")}
          </time>
          <span className="text-[var(--color-border)]">/</span>
          <span>{post.readingTime}</span>
        </div>
        {post.tags.length > 0 && (
          <div className="flex gap-2 mt-5">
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
      </header>

      <div className="prose">
        <MDXRemote source={post.content} />
      </div>

      <Giscus />
    </article>
  );
}
