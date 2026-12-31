import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Discuss opportunities" };

/** Placeholder so the homepage prefooter link resolves. Content still to come. */
export default function ContactPage() {
  return (
    <main className="page-wrapper flex flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl">Discuss opportunities</h1>
      <p>This page is coming soon.</p>
      <Link href="/" className="underline">
        Back home
      </Link>
    </main>
  );
}
