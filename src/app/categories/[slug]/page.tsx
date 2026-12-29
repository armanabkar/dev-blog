import type { Metadata } from "next";
import Container from "@/components/container";
import { notFound } from "next/navigation";
import { MoreStories } from "@/components/more-stories";
import { getAllPosts, getPostsByTag, safeDecode } from "@/lib/api";
import Header from "@/components/header";

export default async function Category(props: Params) {
  const params = await props.params;
  const posts = getAllPosts();
  const postsBySlug = getPostsByTag(posts, params.slug);
  const rawSlug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const decodedName = safeDecode(rawSlug);


  if (postsBySlug.length === 0) {
    return notFound();
  }

  return (
    <main>
      <Container>
        <Header />
        {postsBySlug.length > 0 && (
          <MoreStories posts={postsBySlug} title={decodedName} />
        )}
      </Container>
    </main>
  );
}

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;

  if (!params.slug) {
    return notFound();
  }

  const rawSlug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const name = safeDecode(rawSlug ?? "");
  const title = `${name.replace(/^\w/, (c) => c.toUpperCase())} | Notizen & Ideen zur Webentwicklung`;

  return {
    title,
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();

  const allTags = posts.flatMap((post) => post.tags || []);

  const uniqueTags = Array.from(new Set(allTags));

  return uniqueTags.map((slug) => ({
    slug,
  }));
}

export const dynamicParams = false;
