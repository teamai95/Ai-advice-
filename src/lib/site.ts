export const site = {
  name: "Aii Advice",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aiiadvice.com",
  email: "team@aiiadvice.com",
  phone: "+44 7473 867428",
  phoneHref: "tel:+447473867428",
  description:
    "Aii Advice builds AI agents, virtual assistant workflows, AI-powered SEO, and ready-to-run playbooks for growing businesses in the UK, UAE, and Asia.",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
};

export const serviceOptions = [
  "AI Agents",
  "Virtual Assistant Workflow",
  "AI SEO",
  "Playbooks",
  "Not sure yet",
] as const;

export const nav = {
  services: [
    {
      href: "/services/ai-agents",
      title: "AI Agents",
      text: "Automate lead gen, outreach, support and ops",
    },
    {
      href: "/services/virtual-assistant-workflow",
      title: "Virtual Assistant Workflow",
      text: "AI that makes your VA 3x more productive",
    },
    {
      href: "/services/ai-seo",
      title: "AI SEO",
      text: "Rank on Google and get cited by AI search",
    },
    {
      href: "/services/playbooks",
      title: "Playbooks",
      text: "Do-it-yourself AI guides, ready to use",
    },
  ],
};
