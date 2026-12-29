import Link from "next/link";

type props = {
  tags?: string[];
};

export function PostTags({ tags = [] }: props) {
  return (
    <div className="flex flex-wrap gap-2 max-w-2xl mx-auto">
      {tags?.map((tag) => (
        <Link
          key={tag}
          href={`/categories/${encodeURIComponent(tag)}`}
          className="rounded-full border border-border bg-surface px-3 py-1 text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
        >
          {tag}
        </Link>
      ))}
    </div>
  );
}
