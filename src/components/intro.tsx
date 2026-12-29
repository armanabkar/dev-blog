import { SITE_TITLE, CATEGORIES } from "@/lib/constants";
import Link from "next/link";
import { SearchLink } from "@/components/search-link";

export function Intro() {
  return (
    <section className="flex-col md:flex-row flex items-center md:justify-between gap-6 mt-10 md:mt-14 mb-16 md:mb-14">
      <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none">
        {SITE_TITLE}
        <span className="text-accent">.</span>
      </h1>
      <div>
        <p className="text-center md:text-left text-base md:text-lg mt-4 md:mt-0 md:pl-8 font-medium text-muted">
          Notizen &amp; Ideen aus der Welt der Webentwicklung.
        </p>
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-4 md:pl-8">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/categories/${encodeURIComponent(category)}`}
              title={category}
              className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-semibold text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              {category}
            </Link>
          ))}
          <SearchLink />
        </div>
      </div>
    </section>
  );
}
