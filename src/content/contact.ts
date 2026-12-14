/* Lead-capture copy per page type. Edit text here. */
import type { ContactConfig } from "./types";

const book = { label: "Book a Call", href: "#form" };

const compactForm = {
  title: "Tell Us About Your Workflow",
  emailLabel: "Work Email",
  companyLabel: "Company",
  messageLabel: "How Can We Help?",
  messagePlaceholder: "Tell us what you want to automate or improve...",
  submit: "Send Request",
};

const fullForm = {
  title: "Book Your Free Strategy Call",
  sub: "Tell us what you want to automate or improve, and we’ll follow up with next steps.",
  phoneLabel: "Phone (with country code)",
  emailLabel: "Business email",
  companyLabel: "Company name",
  serviceLabel: "Service",
  messageLabel: "Message",
  messagePlaceholder: "Tell us what you want to automate or improve...",
  submit: "Send Message",
};

export const contactConfigs: Record<string, ContactConfig> = {
  /** /contact, /services and AI SEO */
  full: {
    eyebrow: "Get started",
    title: "Let’s Find What AI Can Take Off Your Plate",
    intro: [
      "Book a free strategy call or send us a quick message.",
      "Tell us where manual steps slow your team down, and we’ll map out practical next steps.",
      "We reply within one business day.",
    ],
    callLine: "A focused 30-minute conversation, no sales pitch and no pressure.",
    checklist: [
      "Spot your highest-impact automation or AI opportunities",
      "See how solutions fit your current tools and workflow",
      "Walk through relevant examples of what we build",
      "Get a rough sense of scope, timeline and investment",
      "Leave with clear, practical next steps",
    ],
    showDetails: true,
    form: fullForm,
  },
  home: {
    eyebrow: "Get started",
    title: "Let’s Find What AI Can Take Off Your Plate",
    intro: [
      "Tell us where manual steps slow down your team. We’ll help identify practical AI agent and workflow opportunities and map a clear next step.",
    ],
    checklist: [
      "Pinpoint high-impact workflows",
      "Clarify automation vs. human handoffs",
      "Start with a low-risk next step",
    ],
    actions: [book, { label: "See How It Works", href: "/#process" }],
    showDetails: false,
    form: { ...compactForm, goalLabel: "Primary Goal" },
  },
  agents: {
    eyebrow: "Get started",
    title: "Let’s Find What AI Can Take Off Your Plate",
    intro: [
      "Share a workflow your team spends too much time on. We’ll walk through how an AI agent could fit, what systems it would touch, and what a practical rollout looks like.",
    ],
    checklist: [
      "Practical assessment of your highest-friction workflows",
      "Clear view of what to automate vs. keep human-led",
      "Straightforward next steps with zero obligation",
    ],
    actions: [book, { label: "Explore Use Cases", href: "#use-cases" }],
    showDetails: false,
    form: { ...compactForm, goalLabel: "Primary Goal / Channel" },
  },
  workflow: {
    eyebrow: "Get started",
    title: "Let’s Find What AI Can Take Off Your Plate",
    intro: [
      "Point to the repetitive steps slowing your team down. We’ll help you spot practical automations, map what needs human judgment, and outline a clear starting point.",
    ],
    checklist: [
      "Focused review of your highest-friction workflows",
      "Clear distinction between repeatable steps and human decisions",
      "Straightforward next steps with no pressure",
    ],
    actions: [book, { label: "Explore Use Cases", href: "#use-cases" }],
    showDetails: false,
    form: { ...compactForm, goalLabel: "Primary Focus" },
  },
  playbooks: {
    eyebrow: "Get started",
    title: "Let’s Find What AI Can Take Off Your Plate",
    intro: [
      "Tell us which growth or operational workflow feels heaviest right now. We’ll help identify the right playbook or automation fit and map a clear next step.",
    ],
    checklist: [
      "Practical review of where manual effort is slowing you down",
      "Clear alignment on what to standardize vs. keep human-led",
      "Straightforward next steps with no obligation",
    ],
    actions: [book, { label: "Explore Playbooks", href: "#playbook-includes" }],
    showDetails: false,
    form: { ...compactForm, goalLabel: "Primary Goal" },
  },
  about: {
    eyebrow: "Get started",
    title: "Let’s Find What AI Can Take Off Your Plate",
    intro: [
      "Tell us what’s slowing your team down. We’ll walk you through practical options and help map a clear starting point.",
    ],
    checklist: [
      "Pinpoint your highest-value automation opportunities",
      "Review how solutions fit your current tools and workflow",
      "Get practical next steps without agency fluff",
    ],
    actions: [book, { label: "See How It Works", href: "#how-it-works" }],
    showDetails: true,
    form: {
      title: "Book Your Free Strategy Call",
      phoneLabel: "Phone / Contact",
      emailLabel: "Work Email",
      companyLabel: "Company",
      serviceLabel: "Service / Focus",
      messageLabel: "Message",
      messagePlaceholder: "Tell us what you want to automate or improve...",
      consent: "I agree to be contacted about my enquiry.",
      submit: "Send Message",
    },
  },
};
