import type { Metadata } from "next";
import { PageBlocks } from "@/components/page-blocks";
import { pages } from "@/content/pages";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI agents, virtual assistant workflows, AI SEO and playbooks. Four ways to put AI to work in your business.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="page">
      <PageBlocks blocks={pages["services"].blocks} />
    </main>
  );
}
