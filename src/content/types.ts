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
export type Post = { tag: string; title: string; excerpt?: string; gradient: string; slug: string };

export type Home = {
  tools: string[];
  offload: { eyebrow: string; title: string; text: string; items: PlainCard[] };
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
  /** Link caption, e.g. "Explore AI Agents". Shown instead of the arrow-only footer. */
  cta?: string;
  bullets?: string[];
  bestFor?: string;
};

export type HeroCtas = {
  primary: string;
  secondary: { label: string; href: string };
};

/** Keys into src/content/contact.ts */
export type ContactKey = "full" | "home" | "agents" | "workflow" | "playbooks" | "about";

export type Block =
  | {
      k: "hero";
      eyebrow: string;
      title: string;
      text?: string;
      cta: boolean;
      ctas?: HeroCtas;
    }
  | {
      k: "cards";
      id?: string;
      eyebrow: string;
      title: string;
      text?: string;
      items: PlainCard[];
    }
  | {
      k: "usecases";
      id?: string;
      eyebrow: string;
      title: string;
      text?: string;
      items: PlainCard[];
    }
  | {
      k: "box";
      eyebrow?: string;
      title: string;
      lead: string[];
      std?: { title: string; items: string[] };
      items?: string[];
      body?: string[];
    }
  | { k: "process"; id?: string; eyebrow: string; title: string; text?: string; steps: Step[] }
  | { k: "solutions"; eyebrow: string; title: string; text?: string; items: Solution[] }
  | { k: "compare"; id?: string; eyebrow: string; title: string; head: string[]; rows: string[][] }
  | { k: "stack" }
  | { k: "contact"; config: ContactKey }
  | { k: "faq"; title?: string; text?: string; items: Faq[] };

export type PageContent = { title: string; blocks: Block[] };

/** Lead-capture section copy and form layout. One config per page type. */
export type ContactConfig = {
  eyebrow: string;
  title: string;
  /** Short paragraphs under the heading (rendered with line breaks). */
  intro: string[];
  /** Line above the checklist, e.g. "A focused 30-minute conversation...". Optional. */
  callLine?: string;
  checklist: string[];
  /** Buttons under the checklist. */
  actions?: { label: string; href: string }[];
  /** Show the phone and email boxes. */
  showDetails: boolean;
  form: {
    title: string;
    sub?: string;
    phoneLabel?: string;
    emailLabel: string;
    companyLabel: string;
    serviceLabel?: string;
    goalLabel?: string;
    messageLabel: string;
    messagePlaceholder: string;
    consent?: string;
    submit: string;
  };
};
