/* Typed content for the home page. Edit copy here. */
import type { Home } from "./types";

export const home: Home = {
  "tools": [
    "Make.com",
    "n8n",
    "OpenAI",
    "Claude",
    "Clay",
    "Voiceflow",
    "HubSpot"
  ],
  "services": [
    {
      "icon": "a",
      "title": "AI Agents",
      "text": "Streamline repetitive intake, routing, and follow-ups so routine requests don’t stall.",
      "href": "/services/ai-agents"
    },
    {
      "icon": "w",
      "title": "Virtual Assistant Workflow",
      "text": "Keep records, statuses, and handoffs accurate across daily tools without manual re-entry.",
      "href": "/services/virtual-assistant-workflow"
    },
    {
      "icon": "s",
      "title": "AI SEO",
      "text": "Managed organic growth that ranks you on Google and gets you cited in ChatGPT, Gemini and Perplexity.",
      "href": "/services/ai-seo"
    },
    {
      "icon": "p",
      "title": "Playbooks",
      "text": "Step-by-step AI guides with templates, for teams that want to build it themselves.",
      "href": "/services/playbooks"
    }
  ],
  "solutions": [
    {
      "tags": [
        "AI",
        "LEADS"
      ],
      "title": "Automated Lead Generation",
      "inputs": "LinkedIn / Clay / Web data",
      "approach": "Find → Enrich → Qualify",
      "outcome": "A full pipeline without manual research."
    },
    {
      "tags": [
        "AI",
        "OUTREACH"
      ],
      "title": "Personalised Sales Outreach",
      "inputs": "CRM / Email / LinkedIn",
      "approach": "Research → Write → Follow up",
      "outcome": "More replies. Fewer cold, generic emails."
    },
    {
      "tags": [
        "AI",
        "SUPPORT"
      ],
      "title": "24/7 Customer Support Agent",
      "inputs": "Website / WhatsApp / Email",
      "approach": "Answer → Route → Escalate",
      "outcome": "Instant answers, day and night."
    },
    {
      "tags": [
        "VA",
        "ADMIN"
      ],
      "title": "AI-Assisted Inbox & Calendar",
      "inputs": "Gmail / Outlook / Calendar",
      "approach": "Triage → Draft → Schedule",
      "outcome": "Inbox under control by 10am."
    },
    {
      "tags": [
        "SEO",
        "AI SEARCH"
      ],
      "title": "Organic & AI Search Visibility",
      "inputs": "Website / Search data",
      "approach": "Audit → Optimise → Publish",
      "outcome": "Found on Google and in AI answers."
    },
    {
      "tags": [
        "DATA",
        "REPORTING"
      ],
      "title": "Automated Reporting",
      "inputs": "CRM / Ads / Sheets",
      "approach": "Collect → Summarise → Send",
      "outcome": "Weekly reports that write themselves."
    }
  ],
  "steps": [
    {
      "title": "Discover",
      "text": "Clarify the high-friction workflow and desired outcome first."
    },
    {
      "title": "Design",
      "text": "Design clear rules, triggers, and human escalation points."
    },
    {
      "title": "Build & Test",
      "text": "Connect relevant tools and test edge cases before launch."
    },
    {
      "title": "Launch & Improve",
      "text": "Monitor real-world performance and refine as operations evolve."
    }
  ],
  "industries": [
    {
      "title": "High-Velocity Sales & Intake",
      "text": "Tailor intake, response speed, and follow-up flows to high-velocity customer demand.",
      "gradient": "linear-gradient(160deg,#f6b26b,#c2527a 55%,#3a1f4a)"
    },
    {
      "title": "Project & Client Services",
      "text": "Keep multi-stage projects, approvals, and client updates moving without manual tracking.",
      "gradient": "linear-gradient(160deg,#7d8fa3,#44546a 55%,#1b222c)"
    },
    {
      "title": "Back-Office Operations",
      "text": "Standardize repeatable back-office tasks while preserving human oversight on exceptions.",
      "gradient": "linear-gradient(160deg,#6a2fe0,#1a1245 55%,#050816)"
    },
    {
      "title": "Custom Operating Models",
      "text": "Adapt workflows to your specific operating model rather than forcing a rigid template.",
      "gradient": "linear-gradient(160deg,#d89b5a,#8a5a34 55%,#2a1a10)"
    }
  ],
  "cases": [
    {
      "title": "AI Lead Generation Agent",
      "tag": "Lead generation",
      "metric": "Daily",
      "metricLabel": "Qualified leads",
      "summary": "A Clay + AI agent that finds, enriches and scores leads every day.",
      "problem": "A client spent hours each week researching prospects by hand.",
      "approach": "Built a Clay + AI agent that finds, enriches and scores leads daily.",
      "outcome": "Qualified leads land in the CRM every day, without manual research.",
      "client": "Client One",
      "bg": "#dcc4fc",
      "panel": "#e5d3fd"
    },
    {
      "title": "24/7 AI Support Agent",
      "tag": "Customer support",
      "metric": "24/7",
      "metricLabel": "Reply coverage",
      "summary": "A Voiceflow agent on web and WhatsApp, with human hand-off.",
      "problem": "A client missed enquiries outside office hours.",
      "approach": "Launched a Voiceflow agent on web and WhatsApp, trained on their FAQs, with human hand-off.",
      "outcome": "Enquiries get an instant answer day and night, with people stepping in for edge cases.",
      "client": "Client Two",
      "bg": "#a8dcfc",
      "panel": "#bde3fd"
    },
    {
      "title": "AI-Assisted Virtual Assistant",
      "tag": "VA workflow",
      "metric": "Faster",
      "metricLabel": "Inbox and scheduling",
      "summary": "AI triage, reply drafts and automated follow-ups.",
      "problem": "A client’s VA spent most of the day on inbox and scheduling.",
      "approach": "Added AI triage, reply drafts and automated follow-ups.",
      "outcome": "The VA spends time on work that needs a person, not on routine admin.",
      "client": "Client Three",
      "bg": "#80e48f",
      "panel": "#9ae9a6"
    }
  ],
  "testimonials": [
    {
      "quote": "Having clear, dependable workflows took repetitive coordination off our daily plate and made handoffs much smoother.",
      "name": "Client Name",
      "role": "Role, Company"
    },
    {
      "quote": "We got practical automation that fit how our team already works, with clear visibility when something needed human review.",
      "name": "Client Name",
      "role": "Role, Company"
    }
  ],
  "faqs": [
    {
      "q": "How do AI agents and automated workflows work together?",
      "a": "Workflows handle structured triggers and handoffs, while AI agents add flexible reasoning and language handling inside clear guardrails."
    },
    {
      "q": "Which tasks should we automate first?",
      "a": "Start with repetitive, high-frequency tasks that take noticeable time and have clear rules or escalation paths."
    },
    {
      "q": "How do you keep outputs accurate and safe?",
      "a": "We scope tasks carefully, test realistic edge cases, and route ambiguous or sensitive items to humans."
    },
    {
      "q": "Do we need to replace our existing software?",
      "a": "No. Solutions are designed to connect with and support your current tools and communication channels."
    },
    {
      "q": "How involved does our team need to be during setup?",
      "a": "Your team shares real process context and validates edge cases, while heavy build and testing happen behind the scenes."
    },
    {
      "q": "How do we get started?",
      "a": "Book a discovery call to walk through your current bottlenecks and identify a practical starting point."
    }
  ],
  "posts": [
    {
      "tag": "Workflows",
      "title": "Practical ways to spot repetitive bottlenecks worth automating first.",
      "gradient": "linear-gradient(135deg,#7aa0ff,#4b4fe8 55%,#2a2fc8)",
      "slug": "#"
    },
    {
      "tag": "AI Agents",
      "title": "How to design reliable handoffs between AI agents and human teammates.",
      "gradient": "linear-gradient(160deg,#5b3f86,#2a1d5e 60%,#14123a)",
      "slug": "#"
    },
    {
      "tag": "Operations",
      "title": "What to look for before rolling out AI across daily operations.",
      "gradient": "linear-gradient(160deg,#6a8fd8,#2f6bff 60%,#1a2a6a)",
      "slug": "#"
    }
  ],
  "stack": [
    {
      "color": "#6d00cc",
      "name": "Make.com"
    },
    {
      "color": "#ea4b71",
      "name": "n8n"
    },
    {
      "color": "#111",
      "name": "OpenAI"
    },
    {
      "color": "#d97757",
      "name": "Claude"
    },
    {
      "color": "#f5a623",
      "name": "Clay"
    },
    {
      "color": "#4a63e7",
      "name": "Voiceflow"
    },
    {
      "color": "#ff7a59",
      "name": "HubSpot"
    },
    {
      "color": "#611f69",
      "name": "Slack"
    }
  ],
  "offload": {
    "eyebrow": "AI solutions",
    "title": "See What Your Team Can Offload With AI",
    "text": "Practical solutions tailored to where manual effort slows your business down most.",
    "items": [
      {
        "title": "Inquiries & Qualification",
        "text": "Handle repetitive inquiries, qualification, and routine scheduling consistently."
      },
      {
        "title": "Internal Handoffs",
        "text": "Coordinate multi-step internal handoffs and status updates automatically."
      },
      {
        "title": "Customer Support Channels",
        "text": "Support customers across key channels with clear rules and human handoff."
      },
      {
        "title": "Operational Workflows",
        "text": "Turn scattered operational steps into repeatable, trackable workflows."
      }
    ]
  }
};
