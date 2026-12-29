import { describe, expect, it } from "vitest";
import {
  getAllPosts,
  getPostBySlug,
  getPostSlugs,
  getPostsByAuthor,
  getPostsByTag,
  safeDecode,
  searchPosts,
  slugify,
} from "@/lib/api";

describe("getPostSlugs", () => {
  it("returns only markdown files", () => {
    const slugs = getPostSlugs();
    expect(slugs.length).toBeGreaterThan(0);
    for (const slug of slugs) {
      expect(slug.endsWith(".md")).toBe(true);
    }
  });
});

describe("getPostBySlug", () => {
  it("loads a post with front matter", () => {
    const post = getPostBySlug("two-sum-problem-javascript");
    expect(post).not.toBeNull();
    expect(post?.title).toContain("Two-Sum");
    expect(post?.author.name).toBe("Jane Doe");
    expect(post?.content.length).toBeGreaterThan(0);
    expect(post?.slug).toBe("two-sum-problem-javascript");
  });

  it("decodes URL-encoded slugs", () => {
    const post = getPostBySlug("Invertieren-Bin%C3%A4rbaums");
    expect(post?.slug).toBe("Invertieren-Binärbaums");
  });

  it("returns null for unknown slugs instead of throwing", () => {
    expect(getPostBySlug("does-not-exist")).toBeNull();
  });

  it("rejects path traversal attempts", () => {
    expect(getPostBySlug("../package")).toBeNull();
    expect(getPostBySlug("..%2F..%2Fetc%2Fpasswd")).toBeNull();
    expect(getPostBySlug("sub/post")).toBeNull();
    expect(getPostBySlug("")).toBeNull();
  });
});

describe("getAllPosts", () => {
  it("returns all posts sorted by date (newest first)", () => {
    const posts = getAllPosts();
    expect(posts.length).toBe(getPostSlugs().length);
    for (let i = 1; i < posts.length; i++) {
      expect(new Date(posts[i - 1].date).getTime()).toBeGreaterThanOrEqual(
        new Date(posts[i].date).getTime()
      );
    }
  });
});

describe("getPostsByTag", () => {
  it("filters posts by slugified tag", () => {
    const posts = getPostsByTag(getAllPosts(), "Swift");
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(post.tags?.map(slugify)).toContain("swift");
    }
  });

  it("handles tags with spaces and returns [] for unknown tags", () => {
    expect(getPostsByTag(getAllPosts(), "Two Sum").length).toBe(1);
    expect(getPostsByTag(getAllPosts(), "Unbekannt")).toEqual([]);
    expect(getPostsByTag(getAllPosts(), undefined)).toEqual([]);
  });
});

describe("getPostsByAuthor", () => {
  it("filters posts by author name", () => {
    const posts = getPostsByAuthor(getAllPosts(), "Jane Doe");
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(post.author.name).toBe("Jane Doe");
    }
  });

  it("returns [] for unknown authors", () => {
    expect(getPostsByAuthor(getAllPosts(), "Niemand")).toEqual([]);
  });
});

describe("searchPosts", () => {
  const posts = getAllPosts();

  it("returns [] for empty or whitespace queries", () => {
    expect(searchPosts(posts, "")).toEqual([]);
    expect(searchPosts(posts, "   ")).toEqual([]);
  });

  it("is case-insensitive and searches titles", () => {
    const results = searchPosts(posts, "ZUGRIFFSKONTROLLE");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((p) => p.slug === "Zugriffskontrolle-Swift")).toBe(true);
  });

  it("requires all terms to match", () => {
    const results = searchPosts(posts, "swift vererbung");
    expect(results.some((p) => p.slug === "Schlüsselwort-final-Swift")).toBe(
      true
    );
    for (const post of results) {
      const text = `${post.title} ${post.excerpt} ${post.content}`.toLowerCase();
      expect(text).toContain("swift");
      expect(text).toContain("vererbung");
    }
  });

  it("searches tags and returns [] when nothing matches", () => {
    const results = searchPosts(posts, "Algorithmen");
    expect(results.length).toBeGreaterThan(0);
    expect(searchPosts(posts, "xyz-nicht-vorhanden")).toEqual([]);
  });
});

describe("slugify", () => {
  it("creates URL-friendly slugs", () => {
    expect(slugify("Hello World!")).toBe("hello-world");
    expect(slugify("  Clean Text  ")).toBe("clean-text");
    expect(slugify("Fragen im Vorstellungsgespräch")).toBe(
      "fragen-im-vorstellungsgesprch"
    );
    expect(slugify("i18n & SEO")).toBe("i18n-seo");
  });
});

describe("safeDecode", () => {
  it("decodes valid input and ignores malformed input", () => {
    expect(safeDecode("Bin%C3%A4rbaums")).toBe("Binärbaums");
    expect(safeDecode("%E0%A4%A")).toBe("%E0%A4%A");
  });
});
