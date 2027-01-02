import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RoleCards } from "@/components/skills/role-cards";
import { StoryPageView } from "@/components/stories/story-page";
import { roles } from "@/content/skills";

import "@/app/skills/skills.css";

type Props = { params: Promise<{ role: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return roles.map(({ id }) => ({ role: id }));
}

const findRole = (id: string) => roles.find((role) => role.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = findRole((await params).role);
  return role ? { title: `Me as a ${role.name}` } : {};
}

export default async function Page({ params }: Props) {
  const role = findRole((await params).role);
  if (!role) {
    notFound();
  }
  return (
    <StoryPageView story={role.page}>
      <nav className="role-more" aria-label="The other two roles">
        <Link href="/skills" className="role-more__back">
          &larr; The skills you need
        </Link>
        <RoleCards exclude={role.id} />
      </nav>
    </StoryPageView>
  );
}
