import { describe, expect, it, vi } from "vitest";
import { isValidElement, type ReactElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { getAllPosts } from "@/lib/api";
import Index from "@/app/page";
import NotFound from "@/app/not-found";
import { metadata as layoutMetadata, default as RootLayout } from "@/app/layout";
import SearchPage, { metadata as searchMetadata } from "@/app/suche/page";
import Post, {
  generateMetadata as postMetadata,
  generateStaticParams as postStaticParams,
  dynamicParams as postDynamicParams,
} from "@/app/posts/[slug]/page";
import Author, {
  generateMetadata as authorMetadata,
  generateStaticParams as authorStaticParams,
} from "@/app/authors/[slug]/page";
import Category, {
  generateMetadata as categoryMetadata,
  generateStaticParams as categoryStaticParams,
} from "@/app/categories/[slug]/page";

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: { href: string; children?: ReactNode }) => (
    <a href={typeof href === "string" ? href : String(href)} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    <img src={src} alt={alt} />
  ),
}));

vi.mock("next/font/google", () => ({
  Inter: () => ({ className: "inter", variable: "inter", style: {} }),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const html = (element: ReactElement) => renderToStaticMarkup(element);

/** Collects every React element inside a tree. */
function collect(node: ReactNode, found: ReactElement[] = []): ReactElement[] {
  if (Array.isArray(node)) {
    node.forEach((child) => collect(child, found));
    return found;
  }
  if (!isValidElement(node)) return found;
  found.push(node);
  const props = node.props as { children?: ReactNode; fallback?: ReactNode };
  collect(props.children, found);
  collect(props.fallback, found);
  return found;
}

function findByName(node: ReactNode, name: string) {
  return collect(node).find(
    (element) => typeof element.type === "function" && element.type.name === name
  );
}

describe("RootLayout", () => {
  it("locks search engine indexing", () => {
    expect(layoutMetadata.robots).toEqual({ index: false, follow: false });
    expect(String(layoutMetadata.title)).toContain("Scriptum");
  });

  it("renders lang, children and footer", () => {
    const markup = html(
      <RootLayout>
        <div>Seiteninhalt</div>
      </RootLayout>
    );
    expect(markup).toContain('lang="de"');
    expect(markup).toContain("Seiteninhalt");
    expect(markup).toContain("Auf GitHub ansehen");
  });
});

describe("Index page", () => {
  it("shows the newest post as hero and the rest as more stories", () => {
    const posts = getAllPosts();
    const markup = html(<Index />);
    expect(markup).toContain(posts[0].title);
    expect(markup).toContain("Weitere Beiträge");
  });
});

describe("NotFound page", () => {
  it("renders the 404 message and a link home", () => {
    const markup = html(<NotFound />);
    expect(markup).toContain("404");
    expect(markup).toContain("Seite nicht gefunden");
    expect(markup).toContain('href="/"');
  });
});

describe("Post page", () => {
  it("renders a known post with its content and tags", async () => {
    const element = await Post({
      params: Promise.resolve({ slug: "two-sum-problem-javascript" }),
    });
    const markup = html(element);
    expect(markup).toContain("Two-Sum-Problem in JavaScript");
    expect(markup).toContain('href="/categories/JavaScript"');
  });

  it("calls notFound for an unknown post", async () => {
    await expect(
      Post({ params: Promise.resolve({ slug: "gibt-es-nicht" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("builds metadata for a known post", async () => {
    const meta = await postMetadata({
      params: Promise.resolve({ slug: "two-sum-problem-javascript" }),
    });
    expect(String(meta.title)).toContain("Two-Sum-Problem in JavaScript");
    expect(meta.description).toBeTruthy();
    expect(meta.openGraph?.images).toEqual([
      "/assets/blog/two-sum-javascript/cover.webp",
    ]);
  });

  it("calls notFound for metadata of an unknown post", async () => {
    await expect(
      postMetadata({ params: Promise.resolve({ slug: "gibt-es-nicht" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("lists every post in generateStaticParams and disables dynamic params", async () => {
    const params = await postStaticParams();
    expect(params).toHaveLength(getAllPosts().length);
    expect(params.map((entry) => entry.slug)).toContain(
      "two-sum-problem-javascript"
    );
    expect(postDynamicParams).toBe(false);
  });
});

describe("Author page", () => {
  it("renders the posts of a known author", async () => {
    const element = await Author({ params: Promise.resolve({ slug: "jane-doe" }) });
    const markup = html(element);
    expect(markup).toContain("Jane Doe");
    expect(markup).toContain("Two-Sum-Problem in JavaScript");
  });

  it("decodes an encoded author slug", async () => {
    const element = await Author({
      params: Promise.resolve({ slug: "Jane%20Doe" }),
    });
    expect(html(element)).toContain("Jane Doe");
  });

  it("calls notFound for an unknown author", async () => {
    await expect(
      Author({ params: Promise.resolve({ slug: "niemand" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("builds metadata and static params", async () => {
    const meta = await authorMetadata({
      params: Promise.resolve({ slug: "Jane%20Doe" }),
    });
    expect(String(meta.title)).toContain("Jane Doe");

    const params = await authorStaticParams();
    expect(params.map((entry) => entry.slug).sort()).toEqual([
      "Arman",
      "Jane Doe",
      "John Doe",
    ]);
  });
});

describe("Category page", () => {
  it("renders the posts of a known category", async () => {
    const element = await Category({ params: Promise.resolve({ slug: "Swift" }) });
    const markup = html(element);
    expect(markup).toContain("Swift");
    expect(markup).toContain("Das Schlüsselwort final in Swift");
  });

  it("accepts encoded category names", async () => {
    const element = await Category({
      params: Promise.resolve({ slug: "Two%20Sum" }),
    });
    expect(html(element)).toContain("Two-Sum-Problem in JavaScript");
  });

  it("calls notFound for an unknown category", async () => {
    await expect(
      Category({ params: Promise.resolve({ slug: "Unbekannt" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("builds metadata and unique static params", async () => {
    const meta = await categoryMetadata({
      params: Promise.resolve({ slug: "swift" }),
    });
    expect(String(meta.title)).toContain("Swift");

    const params = (await categoryStaticParams()).map((entry) => entry.slug);
    expect(params).toContain("Swift");
    expect(params).toContain("JavaScript");
    expect(new Set(params).size).toBe(params.length);
  });
});

describe("Search page", () => {
  const renderSearch = async (q?: string) => {
    const page = SearchPage({
      searchParams: Promise.resolve(q === undefined ? {} : { q }),
    });
    const content = findByName(page, "SearchContent");
    expect(content).toBeDefined();
    const resolved = await (
      content!.type as (props: unknown) => Promise<ReactElement>
    )(content!.props);
    return html(resolved);
  };

  it("renders the search form without a query", async () => {
    const markup = await renderSearch();
    expect(markup).toContain("Suche");
    expect(markup).toContain('action="/suche"');
    expect(markup).toContain('name="q"');
    expect(markup).not.toContain("gefunden.");
  });

  it("shows matching posts and the result count", async () => {
    const markup = await renderSearch("swift vererbung");
    expect(markup).toContain("Suchergebnisse für „swift vererbung“");
    expect(markup).toContain("2 Beiträge");
    expect(markup).toContain("Das Schlüsselwort final in Swift");
  });

  it("shows a message when nothing matches", async () => {
    const markup = await renderSearch("xyz-nicht-vorhanden");
    expect(markup).toContain("Keine Beiträge für „xyz-nicht-vorhanden“ gefunden.");
  });

  it("renders the suspense fallback", () => {
    const page = SearchPage({ searchParams: Promise.resolve({}) });
    const fallback = findByName(page, "SearchFallback");
    expect(fallback).toBeDefined();
    expect(html(fallback!)).toContain("Suche");
  });

  it("defines metadata", () => {
    expect(String(searchMetadata.title)).toContain("Suche");
    expect(searchMetadata.description).toBe("Blogbeiträge durchsuchen.");
  });
});
