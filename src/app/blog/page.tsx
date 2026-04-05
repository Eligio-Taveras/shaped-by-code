import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const metadata = {
  title: "Writing | Shaped by Code",
  description: "All posts from Shaped by Code",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div>
      <p className="text-sm font-mono text-[var(--color-accent)] mb-4 tracking-wide">
        // all posts
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tighter mb-3">
        Writing
      </h1>
      <p className="text-[var(--color-muted)] mb-12">
        Stories from building software and the people behind it.
      </p>
      <div className="space-y-1">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
