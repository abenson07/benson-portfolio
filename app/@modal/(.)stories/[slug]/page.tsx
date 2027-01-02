import { notFound } from "next/navigation";

import { StoryArticle } from "@/components/stories/story-article";
import { WorkModalShell } from "@/components/work/work-modal-shell";
import { storyPages } from "@/content/story-pages";

type Props = { params: Promise<{ slug: string }> };

/** A short story opened from a link on the site, as a bottom sheet. */
export default async function InterceptedStoryPage({ params }: Props) {
  const { slug } = await params;
  const story = storyPages.find((item) => item.slug === slug);
  if (!story) {
    notFound();
  }

  return (
    <WorkModalShell key={slug} slug={slug} tone="dark" closeLabel="Close story">
      <StoryArticle story={story} />
    </WorkModalShell>
  );
}
