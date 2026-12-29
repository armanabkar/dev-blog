import Avatar from "@/components/avatar";
import CoverImage from "@/components/cover-image";
import { type Author } from "@/interfaces/author";
import Link from "next/link";
import DateFormatter from "./date-formatter";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  excerpt: string;
  author: Author;
  slug: string;
};

export function HeroPost({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
}: Props) {
  return (
    <section>
      <div className="mb-8 md:mb-12">
        <CoverImage title={title} src={coverImage} slug={slug} priority />
      </div>
      <div className="md:grid md:grid-cols-2 md:gap-x-16 lg:gap-x-10 mb-20 md:mb-28">
        <div>
          <h3 className="mb-3 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            <Link
              href={`/posts/${encodeURIComponent(slug)}`}
              className="hover:text-accent transition-colors"
            >
              {title}
            </Link>
          </h3>
          <div className="text-sm md:text-base font-medium text-muted">
            <DateFormatter dateString={date} />
          </div>
        </div>
        <div>
          <p className="text-base md:text-lg leading-relaxed mb-5">{excerpt}</p>
          <Avatar name={author.name} picture={author.picture} />
        </div>
      </div>
    </section>
  );
}
