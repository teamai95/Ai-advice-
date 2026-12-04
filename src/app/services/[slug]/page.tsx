import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageBlocks } from "@/components/page-blocks";
import { pages } from "@/content/pages";

const SLUGS = ["ai-agents", "virtual-assistant-workflow", "ai-seo", "playbooks"] as const;
const SERVICE_NAMES: Record<string, string> = {
  "ai-agents": "AI Agents",
  "virtual-assistant-workflow": "Virtual Assistant Workflow",
  "ai-seo": "AI SEO",
  playbooks: "Playbooks",
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[`services/${slug}`];
  if (!page) return {};
  const hero = page.blocks.find((b) => b.k === "hero");
  return {
    title: page.title,
    description: hero && hero.k === "hero" ? hero.text : undefined,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const page = pages[`services/${slug}`];
  if (!page) notFound();
  return (
    <main id="page">
      {/* The enquiry form preselects the service for the AI Agents page only, as before. */}
      <PageBlocks
        blocks={page.blocks}
        defaultService={slug === "ai-agents" ? SERVICE_NAMES[slug] : undefined}
      />
    </main>
  );
}
