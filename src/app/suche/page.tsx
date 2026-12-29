import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/container";
import Header from "@/components/header";
import { MoreStories } from "@/components/more-stories";
import { getAllPosts, searchPosts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Suche | Scriptum",
  description: "Blogbeiträge durchsuchen.",
};

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

async function SearchContent({
  searchParams,
}: {
  searchParams: Props["searchParams"];
}) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = (rawQuery ?? "").trim();
  const results = query ? searchPosts(getAllPosts(), query) : [];

  return (
    <>
      <section className="mb-24">
        <h1 className="mb-8 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
          Suche
        </h1>
        <form
          action="/suche"
          method="get"
          role="search"
          className="flex flex-col sm:flex-row gap-3 max-w-2xl"
        >
          <label htmlFor="search-input" className="sr-only">
            Suchbegriff
          </label>
          <input
            id="search-input"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Beiträge durchsuchen …"
            className="flex-1 rounded-lg border border-border bg-surface px-4 py-2.5 text-base text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          />
          <button
            type="submit"
            className="bg-accent text-on-accent hover:bg-accent-hover border border-accent font-semibold px-6 py-2.5 duration-200 transition-colors rounded-lg"
          >
            Suchen
          </button>
        </form>

        {query && (
          <p className="mt-5 text-sm text-muted" role="status">
            {results.length === 0
              ? `Keine Beiträge für „${query}“ gefunden.`
              : `${results.length} ${
                  results.length === 1 ? "Beitrag" : "Beiträge"
                } für „${query}“ gefunden.`}
          </p>
        )}
      </section>

      {results.length > 0 && (
        <MoreStories posts={results} title={`Suchergebnisse für „${query}“`} />
      )}
    </>
  );
}

function SearchFallback() {
  return (
    <section className="mb-24">
      <h1 className="mb-8 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
        Suche
      </h1>
      <div className="h-12 max-w-2xl rounded-lg bg-surface border border-border" />
    </section>
  );
}

export default function SearchPage(props: Props) {
  return (
    <main>
      <Container>
        <Header />
        <Suspense fallback={<SearchFallback />}>
          <SearchContent searchParams={props.searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}
