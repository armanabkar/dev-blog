import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Avatar from "@/components/avatar";
import Container from "@/components/container";
import CoverImage from "@/components/cover-image";
import DateFormatter from "@/components/date-formatter";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { HeroPost } from "@/components/hero-post";
import { Intro } from "@/components/intro";
import { MoreStories } from "@/components/more-stories";
import { PostBody } from "@/components/post-body";
import { PostHeader } from "@/components/post-header";
import { PostPreview } from "@/components/post-preview";
import { PostTags } from "@/components/post-tags";
import { PostTitle } from "@/components/post-title";
import { SearchLink } from "@/components/search-link";
import { SITE_TITLE } from "@/lib/constants";
import type { Post } from "@/interfaces/post";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string | { pathname?: string };
    children?: React.ReactNode;
  }) => (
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

const html = (element: React.ReactElement) => renderToStaticMarkup(element);

const author = { name: "Jane Doe", picture: "/assets/jane.jpeg" };

const post: Post = {
  slug: "two-sum-problem-javascript",
  title: "Two-Sum-Problem in JavaScript",
  date: "2025-02-22T05:35:07.322Z",
  coverImage: "/assets/blog/two-sum/cover.webp",
  author,
  excerpt: "Gegeben ist ein Array von Zahlen und ein Zielwert.",
  ogImage: { url: "/assets/blog/two-sum/cover.webp" },
  content: "Inhalt",
  tags: ["JavaScript", "Two Sum"],
};

describe("Container", () => {
  it("renders its children", () => {
    expect(html(<Container>Hallo</Container>)).toContain("Hallo");
  });
});

describe("Avatar", () => {
  it("links to the encoded author page and shows the picture", () => {
    const markup = html(<Avatar name="Jane Doe" picture="/jane.jpeg" />);
    expect(markup).toContain('href="/authors/Jane%20Doe"');
    expect(markup).toContain('alt="Jane Doe"');
    expect(markup).toContain('src="/jane.jpeg"');
    expect(markup).toContain("Jane Doe");
  });
});

describe("CoverImage", () => {
  it("wraps the image in a post link when a slug is given", () => {
    const markup = html(
      <CoverImage title="Titel" src="/cover.webp" slug="mein slug" />
    );
    expect(markup).toContain('href="/posts/mein%20slug"');
    expect(markup).toContain('alt="Titelbild für Titel"');
    expect(markup).toContain('src="/cover.webp"');
  });

  it("renders only the image without a slug", () => {
    const markup = html(<CoverImage title="Titel" src="/cover.webp" />);
    expect(markup).not.toContain("<a ");
    expect(markup).toContain('src="/cover.webp"');
  });
});

describe("DateFormatter", () => {
  it("formats a valid date in German", () => {
    const markup = html(<DateFormatter dateString="2025-02-22T05:35:07.322Z" />);
    expect(markup).toContain("<time");
    expect(markup).toContain("2025");
  });

  it("renders nothing for an invalid date", () => {
    expect(html(<DateFormatter dateString="kein-datum" />)).toBe("");
  });
});

describe("Footer", () => {
  it("shows the current year and the GitHub link", () => {
    const markup = html(<Footer />);
    expect(markup).toContain(String(new Date().getFullYear()));
    expect(markup).toContain('href="https://github.com/armanabkar/dev-blog"');
    expect(markup).toContain("Auf GitHub ansehen");
  });
});

describe("Header", () => {
  it("links to the home page and the search page", () => {
    const markup = html(<Header />);
    expect(markup).toContain(SITE_TITLE);
    expect(markup).toContain('href="/"');
    expect(markup).toContain('href="/suche"');
  });
});

describe("Intro", () => {
  it("renders site title, categories and search link", () => {
    const markup = html(<Intro />);
    expect(markup).toContain(SITE_TITLE);
    expect(markup).toContain('href="/categories/JavaScript"');
    expect(markup).toContain('href="/categories/Swift"');
    expect(markup).toContain('href="/suche"');
  });
});

describe("SearchLink", () => {
  it("renders an accessible search link", () => {
    const markup = html(<SearchLink className="extra" />);
    expect(markup).toContain('href="/suche"');
    expect(markup).toContain('aria-label="Suche"');
    expect(markup).toContain("extra");
  });
});

describe("PostTitle", () => {
  it("renders the title and excerpt", () => {
    const markup = html(<PostTitle title="Titel" excerpt="Kurzbeschreibung" />);
    expect(markup).toContain("<h1");
    expect(markup).toContain("Titel");
    expect(markup).toContain("Kurzbeschreibung");
  });
});

describe("HeroPost", () => {
  it("renders the featured post with author and date", () => {
    const markup = html(
      <HeroPost
        title={post.title}
        coverImage={post.coverImage}
        date={post.date}
        excerpt={post.excerpt}
        author={post.author}
        slug={post.slug}
      />
    );
    expect(markup).toContain(post.title);
    expect(markup).toContain(post.excerpt);
    expect(markup).toContain('href="/posts/two-sum-problem-javascript"');
    expect(markup).toContain("Jane Doe");
    expect(markup).toContain("<time");
  });
});

describe("PostPreview", () => {
  it("renders a preview with link, excerpt and author", () => {
    const markup = html(
      <PostPreview
        title={post.title}
        coverImage={post.coverImage}
        date={post.date}
        excerpt={post.excerpt}
        author={post.author}
        slug={post.slug}
      />
    );
    expect(markup).toContain("<article");
    expect(markup).toContain(post.title);
    expect(markup).toContain(post.excerpt);
    expect(markup).toContain("Jane Doe");
  });
});

describe("PostHeader", () => {
  it("renders title, excerpt, cover image, author and date", () => {
    const markup = html(
      <PostHeader
        title={post.title}
        coverImage={post.coverImage}
        excerpt={post.excerpt}
        date={post.date}
        author={post.author}
      />
    );
    expect(markup).toContain(post.title);
    expect(markup).toContain(post.excerpt);
    expect(markup).toContain("Jane Doe");
    expect(markup).toContain("<time");
    expect(markup).toContain('src="/assets/blog/two-sum/cover.webp"');
  });
});

describe("PostBody", () => {
  it("injects the rendered HTML", () => {
    const markup = html(<PostBody content="<h1>Titel</h1><p>Text</p>" />);
    expect(markup).toContain("<h1>Titel</h1>");
    expect(markup).toContain("<p>Text</p>");
  });
});

describe("PostTags", () => {
  it("renders encoded links for each tag", () => {
    const markup = html(<PostTags tags={["JavaScript", "Two Sum"]} />);
    expect(markup).toContain('href="/categories/JavaScript"');
    expect(markup).toContain('href="/categories/Two%20Sum"');
  });

  it("renders nothing without tags", () => {
    expect(html(<PostTags />)).not.toContain("<a ");
  });
});

describe("MoreStories", () => {
  it("renders a preview for every post with the default title", () => {
    const markup = html(<MoreStories posts={[post, { ...post, slug: "zwei" }]} />);
    expect(markup).toContain("Weitere Beiträge");
    expect(markup.match(/<article/g)).toHaveLength(2);
  });

  it("capitalizes a custom title", () => {
    const markup = html(<MoreStories posts={[post]} title="suchergebnisse" />);
    expect(markup).toContain("Suchergebnisse");
  });
});
