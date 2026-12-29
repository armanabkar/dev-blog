import type { Post } from "@/interfaces/post";
import { PostPreview } from "./post-preview";

type Props = {
  posts: Post[];
  title?: string;
};

export function MoreStories({ posts, title = "Weitere Beiträge" }: Props) {
  return (
    <section>
      {title && (
        <h2 className="mb-10 text-2xl md:text-4xl font-bold tracking-tight leading-tight text-muted">
          {title.replace(/^\w/, (c) => c.toUpperCase())}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-16 lg:gap-x-24 gap-y-16 md:gap-y-24 mb-28">
        {posts.map((post) => (
          <PostPreview
            key={post.slug}
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
            slug={post.slug}
            excerpt={post.excerpt}
          />
        ))}
      </div>
    </section>
  );
}
