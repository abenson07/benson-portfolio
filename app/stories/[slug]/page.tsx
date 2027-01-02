import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";

import { HomePageShell } from "@/components/home/home-page-shell";
import { RevealFooter } from "@/components/home/reveal-footer";
import { SiteNav } from "@/components/site-nav";
import { StoryArticle } from "@/components/stories/story-article";
import { storyPages } from "@/content/story-pages";

type Props = { params: Promise<{ slug: string }> };

/**
 * Rendered per request for the same reason as /work/[slug]: a prerendered page
 * makes later soft navigations skip the bottom sheet (Next.js #94533).
 */
export const dynamic = "force-dynamic";

const findStory = (slug: string) => storyPages.find((story) => story.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = findStory((await params).slug);
  return story ? { title: `${story.kicker} ${story.title}` } : {};
}

/** The same story on its own page: a reload or a shared link lands here. */
export default async function Page({ params }: Props) {
  await connection();
  const story = findStory((await params).slug);
  if (!story) {
    notFound();
  }
  return (
    <HomePageShell>
      <div className="story-page">
        <SiteNav />
        <StoryArticle key={story.slug} story={story} />
      </div>
      <RevealFooter />
    </HomePageShell>
  );
}
