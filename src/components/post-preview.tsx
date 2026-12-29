import { type Author } from "@/interfaces/author";
import Link from "next/link";
import Avatar from "./avatar";
import CoverImage from "./cover-image";
import DateFormatter from "./date-formatter";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  excerpt: string;
  author: Author;
  slug: string;
};

export function PostPreview({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
}: Props) {
  return (
    <article>
      <div className="mb-4">
        <CoverImage slug={slug} title={title} src={coverImage} />
      </div>
      <h3 className="text-2xl md:text-3xl mb-2 leading-snug font-bold tracking-tight">
        <Link
          href={`/posts/${encodeURIComponent(slug)}`}
          className="hover:text-accent transition-colors"
        >
          {title}
        </Link>
      </h3>
      <div className="text-sm font-medium mb-3 text-muted">
        <DateFormatter dateString={date} />
      </div>
      <p className="text-base leading-relaxed mb-4 text-foreground/85">
        {excerpt}
      </p>
      <Avatar name={author.name} picture={author.picture} />
    </article>
  );
}
