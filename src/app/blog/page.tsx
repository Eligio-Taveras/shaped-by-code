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
      <h1 className="text-3xl font-bold tracking-tight mb-2">Writing</h1>
      <p className="text-[var(--color-muted)] mb-10">
        Stories from building software and the people behind it.
      </p>
      <div className="divide-y divide-[var(--color-border)]">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
