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
      "text": "Custom agents that find leads, send outreach, answer support and run operations around the clock.",
      "href": "/services/ai-agents"
    },
    {
      "icon": "w",
      "title": "Virtual Assistant Workflow",
      "text": "AI handles inbox triage, drafts, meeting prep and follow-ups, so your VA does three times the work.",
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
      "text": "We map your team’s repetitive tasks, tools and goals, then pick the automations with the fastest payback."
    },
    {
      "title": "Design",
      "text": "We plan each workflow: triggers, data, AI prompts, human checkpoints and how success is measured."
    },
    {
      "title": "Build & Test",
      "text": "We build in your tools, test every step with real data and train your team to use it."
    },
    {
      "title": "Launch & Improve",
      "text": "We go live, monitor results and refine the workflows as your business grows."
    }
  ],
  "industries": [
    {
      "title": "eCommerce Brands",
      "text": "Answer product questions, recover carts and handle order updates automatically.",
      "gradient": "linear-gradient(160deg,#f6b26b,#c2527a 55%,#3a1f4a)"
    },
    {
      "title": "SaaS Startups",
      "text": "Qualify trial sign-ups, book demos and onboard users without adding headcount.",
      "gradient": "linear-gradient(160deg,#7d8fa3,#44546a 55%,#1b222c)"
    },
    {
      "title": "B2B Agencies & Consultants",
      "text": "Fill your pipeline with researched prospects and personalised outreach.",
      "gradient": "linear-gradient(160deg,#6a2fe0,#1a1245 55%,#050816)"
    },
    {
      "title": "Professional Services",
      "text": "Automate client intake, scheduling, reminders and document collection.",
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
      "quote": "Reporting improved a lot, and we finally saw which campaigns drove enquiries and bookings.",
      "name": "Alex Morgan",
      "role": "Marketing Manager, Company A"
    },
    {
      "quote": "They focused on bookings rather than vanity metrics. Our Meta spend became much easier to judge.",
      "name": "Sam Carter",
      "role": "Founder, Company B"
    },
    {
      "quote": "Better enquiries, fewer wasted clicks, and results that were simple to track.",
      "name": "Jordan Lee",
      "role": "Operations Director, Company C"
    },
    {
      "quote": "They understood our requirements and delivered a solution that just works.",
      "name": "Taylor Reed",
      "role": "Engineer, Company D"
    },
    {
      "quote": "Communication improved, results were easier to track, and the whole process felt organised from the first call.",
      "name": "Jordan Lee",
      "role": "Operations Director, Company E"
    },
    {
      "quote": "The team understood our complex requirements and delivered a practical solution that works smoothly.",
      "name": "Sam Carter",
      "role": "Engineer, Company F"
    }
  ],
  "faqs": [
    {
      "q": "What does Aii Advice do?",
      "a": "We build AI agents, AI-assisted virtual assistant workflows and AI-powered SEO. We also sell self-serve playbooks for teams that want to do it themselves."
    },
    {
      "q": "What kind of businesses do you work with?",
      "a": "Small and mid-sized businesses, mainly eCommerce brands, SaaS startups, B2B agencies and professional services in the UK, UAE, South Asia and Southeast Asia."
    },
    {
      "q": "Do I need technical knowledge?",
      "a": "No. We design, build and maintain everything, and train your team in plain language."
    },
    {
      "q": "How long does a project take?",
      "a": "A single agent or workflow usually goes live in a few weeks. Larger multi-agent systems take longer, and we give you a timeline upfront."
    },
    {
      "q": "How much does it cost?",
      "a": "It depends on scope. Playbooks are a one-off purchase, and custom builds are quoted after your free call. You get a fixed price before any work starts."
    },
    {
      "q": "Will it work with our current tools?",
      "a": "Almost certainly. We connect to Gmail, Outlook, HubSpot, Slack, Shopify, WhatsApp, Google Sheets and hundreds more through Make.com and n8n."
    },
    {
      "q": "Is our data safe?",
      "a": "Yes. We use your own accounts where possible, limit access to what each workflow needs, and never use your data to train public models."
    },
    {
      "q": "Do you offer ongoing support?",
      "a": "Yes. Monthly plans cover monitoring, fixes, improvements and new workflows as you grow."
    }
  ],
  "posts": [
    {
      "tag": "AI Agents",
      "title": "Build or Buy an AI Agent?",
      "excerpt": "A simple framework for when an off-the-shelf tool is enough and when you need a custom build.",
      "gradient": "linear-gradient(135deg,#7aa0ff,#4b4fe8 55%,#2a2fc8)",
      "slug": "#"
    },
    {
      "tag": "VA Workflows",
      "title": "The 10 VA Tasks AI Does Best",
      "excerpt": "Where AI saves your assistant the most hours, with ready-to-use prompts.",
      "gradient": "linear-gradient(160deg,#5b3f86,#2a1d5e 60%,#14123a)",
      "slug": "#"
    },
    {
      "tag": "AI SEO",
      "title": "How to Get Cited by ChatGPT",
      "excerpt": "What AI search engines look for, and how to make your site the source they quote.",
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
  ]
};
