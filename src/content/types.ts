export type ServiceCard = { icon: string; title: string; text: string; href: string };
export type Solution = {
  tags: string[];
  title: string;
  inputs: string;
  approach: string;
  outcome: string;
};
export type Step = { title: string; text: string };
export type Industry = { title: string; text: string; gradient: string };
export type CaseStudy = {
  title: string;
  tag: string;
  metric: string;
  metricLabel: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  client: string;
  bg: string;
  panel: string;
};
export type Testimonial = { quote: string; name: string; role: string };
export type Faq = { q: string; a: string };
export type Post = { tag: string; title: string; excerpt: string; gradient: string; slug: string };

export type Home = {
  tools: string[];
  services: ServiceCard[];
  solutions: Solution[];
  steps: Step[];
  industries: Industry[];
  cases: CaseStudy[];
  testimonials: Testimonial[];
  faqs: Faq[];
  posts: Post[];
  stack: { color: string; name: string }[];
};

export type PlainCard = {
  title: string;
  text: string;
  href?: string;
  bullets?: string[];
  bestFor?: string;
};

export type Block =
  | { k: "hero"; eyebrow: string; title: string; text?: string; cta: boolean }
  | { k: "cards"; eyebrow: string; title: string; text?: string; items: PlainCard[] }
  | {
      k: "box";
      eyebrow?: string;
      title: string;
      lead: string[];
      std?: { title: string; items: string[] };
      items?: string[];
      body?: string[];
    }
  | { k: "process"; eyebrow: string; title: string; text?: string; steps: Step[] }
  | { k: "solutions"; eyebrow: string; title: string; text?: string; items: Solution[] }
  | { k: "compare"; eyebrow: string; title: string; head: string[]; rows: string[][] }
  | { k: "stack" }
  | { k: "contact" }
  | { k: "faq"; items: Faq[] };

export type PageContent = { title: string; blocks: Block[] };
