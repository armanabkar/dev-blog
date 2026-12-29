import Container from "@/components/container";
import { HeroPost } from "@/components/hero-post";
import { Intro } from "@/components/intro";
import { MoreStories } from "@/components/more-stories";
import { getAllPosts } from "@/lib/api";

export default function Index() {
  const allPosts = getAllPosts();

  const heroPost = allPosts[0];

  const morePosts = allPosts.slice(1);

  return (
    <main>
      <Container>
        <Intro />
        {heroPost ? (
          <>
            <HeroPost
              title={heroPost.title}
              coverImage={heroPost.coverImage}
              date={heroPost.date}
              author={heroPost.author}
              slug={heroPost.slug}
              excerpt={heroPost.excerpt}
            />
            {morePosts.length > 0 && <MoreStories posts={morePosts} />}
          </>
        ) : (
          <p className="mb-32 text-lg text-muted">
            Noch keine Beiträge vorhanden.
          </p>
        )}
      </Container>
    </main>
  );
}
