import type { Metadata } from "next";
import { PageBlocks } from "@/components/page-blocks";
import { pages } from "@/content/pages";

export const metadata: Metadata = {
  title: "About",
  description: "A small team that blends marketing, AI and automation to help businesses grow.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="page">
      <PageBlocks blocks={pages["about"].blocks} />
    </main>
  );
}
