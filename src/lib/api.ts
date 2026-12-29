import type { Post } from "@/interfaces/post";
import fs from "fs";
import matter from "gray-matter";
import { join } from "path";
import { cache } from "react";

const postsDirectory = join(process.cwd(), "_posts");

export function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function getPostSlugs() {
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .sort();
}

export const getPostBySlug = cache(function getPostBySlug(
  slug: string
): Post | null {
  const decodedSlug = safeDecode(slug);
  const realSlug = decodedSlug.replace(/\.md$/, "");

  // Prevent path traversal (e.g. "../../etc/passwd") and invalid slugs
  if (
    !realSlug ||
    realSlug.includes("/") ||
    realSlug.includes("\\") ||
    realSlug.includes("..")
  ) {
    return null;
  }

  const fullPath = join(postsDirectory, `${realSlug}.md`);
  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return { ...data, slug: realSlug, content } as Post;
});

export const getAllPosts = cache(function getAllPosts(): Post[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    // sort posts by date in descending order
    .sort((post1, post2) => {
      const t1 = new Date(post1.date).getTime();
      const t2 = new Date(post2.date).getTime();
      return (isNaN(t2) ? 0 : t2) - (isNaN(t1) ? 0 : t1);
    });
  return posts;
});

export function getPostsByTag(
  posts: Post[],
  slugParam: string | string[] | undefined
) {
  const slug = getNormalizedSlug(slugParam);
  return slug
    ? posts.filter((post) => post.tags?.some((tag) => slugify(tag) === slug))
    : [];
}

export function getPostsByAuthor(
  posts: Post[],
  slugParam: string | string[] | undefined
) {
  const slug = getNormalizedSlug(slugParam);
  return slug ? posts.filter((post) => slugify(post.author.name) === slug) : [];
}

/**
 * Searches posts by title, excerpt, tags and content (case-insensitive).
 * All whitespace-separated terms must match.
 */
export function searchPosts(posts: Post[], query: string): Post[] {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);

  if (terms.length === 0) return [];

  return posts.filter((post) => {
    const haystack = [
      post.title,
      post.excerpt,
      post.author?.name ?? "",
      ...(post.tags ?? []),
      post.content,
    ]
      .join(" ")
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}

/**
 * Normalizes a slug parameter by decoding and slugifying it.
 *
 * @param slugParam - The slug parameter from the route (string, array, or undefined).
 * @returns The normalized slug string, or null if the parameter is invalid.
 */
function getNormalizedSlug(slugParam: string | string[] | undefined) {
  if (!slugParam) return null;
  const rawSlug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
  if (!rawSlug) return null;
  return slugify(safeDecode(rawSlug));
}

/**
 * Converts a string into a URL-friendly slug.
 *
 * - Converts the text to lowercase.
 * - Trims whitespace from both ends.
 * - Replaces spaces with hyphens (`-`).
 * - Removes all non-alphanumeric characters except for hyphens.
 *
 * @example
 * slugify("Hello World!") // returns "hello-world"
 */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // spaces → hyphens
    .replace(/[^a-z0-9-]+/g, "") // remove non-ASCII-word chars except hyphen
    .replace(/-+/g, "-") // collapse repeated hyphens
    .replace(/^-|-$/g, ""); // trim leading/trailing hyphens
}
