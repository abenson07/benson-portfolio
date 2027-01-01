import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { StoryPageView } from "@/components/stories/story-page";
import { storyPages } from "@/content/story-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return storyPages.map(({ slug }) => ({ slug }));
}

const findStory = (slug: string) => storyPages.find((story) => story.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = findStory((await params).slug);
  return story ? { title: `${story.kicker} ${story.title}` } : {};
}

export default async function Page({ params }: Props) {
  const story = findStory((await params).slug);
  if (!story) {
    notFound();
  }
  return <StoryPageView story={story} />;
}
