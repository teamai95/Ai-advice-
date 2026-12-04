/* Typed page content for the inner pages. Each page is a list of blocks rendered by <PageBlocks />. */
import type { PageContent } from "./types";

export const pages: Record<string, PageContent> = {
  "services": {
    "title": "Services",
    "blocks": [
      {
        "k": "hero",
        "eyebrow": "Services",
        "title": "AI Services That Save Hours and Win Customers",
        "text": "Four ways we put AI to work in your business, from done-for-you agents to playbooks you run yourself.",
        "cta": true
      },
      {
        "k": "cards",
        "eyebrow": "What we do",
        "title": "Choose the Right Service",
        "items": [
          {
            "title": "AI Agents",
            "text": "Custom AI agents that work 24/7 inside your tools.",
            "href": "/services/ai-agents",
            "bullets": [
              "Lead generation",
              "Sales outreach",
              "Customer support",
              "Operations"
            ],
            "bestFor": "Teams drowning in repetitive sales, support or ops work"
          },
          {
            "title": "Virtual Assistant Workflow",
            "text": "AI handles the routine so your VA focuses on what needs a person.",
            "href": "/services/virtual-assistant-workflow",
            "bullets": [
              "Inbox triage",
              "Reply drafts",
              "Meeting prep",
              "Follow-ups",
              "Reports"
            ],
            "bestFor": "Founders and teams with a human VA"
          },
          {
            "title": "AI SEO",
            "text": "Managed SEO for Google and AI search engines.",
            "href": "/services/ai-seo",
            "bullets": [
              "Keyword research",
              "Content",
              "Technical fixes",
              "Monthly reporting"
            ],
            "bestFor": "Businesses that want steady organic leads"
          },
          {
            "title": "Playbooks",
            "text": "Step-by-step guides, templates and prompts.",
            "href": "/services/playbooks",
            "bullets": [
              "Lead Gen",
              "SEO",
              "Support",
              "Content",
              "Sales Pipeline",
              "Full Stack"
            ],
            "bestFor": "Teams that prefer to build it themselves"
          }
        ]
      },
      {
        "k": "compare",
        "eyebrow": "Compare",
        "title": "Choose How Hands-On You Want to Be",
        "head": [
          "Done for you",
          "Done with you",
          "Do it yourself"
        ],
        "rows": [
          [
            "Service",
            "AI Agents, AI SEO",
            "VA Workflow",
            "Playbooks"
          ],
          [
            "Who builds it",
            "Aii Advice",
            "Aii Advice + your VA",
            "Your team"
          ],
          [
            "Time to results",
            "Timeline agreed upfront",
            "Timeline agreed upfront",
            "Your pace"
          ],
          [
            "Price",
            "Custom quote",
            "Quoted after your call",
            "One-off purchase"
          ]
        ]
      },
      {
        "k": "process",
        "eyebrow": "How we work",
        "title": "From Free Call to Working AI in Four Steps",
        "text": "Clear scope, fast builds and no black boxes. You see every workflow before it goes live.",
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
        ]
      },
      {
        "k": "cards",
        "eyebrow": "Why Aii Advice",
        "title": "Why Teams Choose Aii Advice",
        "items": [
          {
            "title": "Outcomes, not tools",
            "text": "We start from the hours and revenue you want back, then pick the tools."
          },
          {
            "title": "Humans in the loop",
            "text": "Every agent has clear checkpoints, so nothing goes out without the right review."
          },
          {
            "title": "Built in your accounts",
            "text": "You own every workflow, prompt and login. No lock-in."
          },
          {
            "title": "Global, flexible support",
            "text": "We work across UK, Gulf and Asian time zones."
          }
        ]
      },
      {
        "k": "contact"
      }
    ]
  },
  "services/ai-agents": {
    "title": "AI Agents",
    "blocks": [
      {
        "k": "hero",
        "eyebrow": "Services",
        "title": "AI Agents",
        "text": "Custom AI agents that generate leads, send outreach, answer customers and run operations, 24 hours a day, inside the tools you already use.",
        "cta": true
      },
      {
        "k": "box",
        "eyebrow": "Why it matters",
        "title": "Your Team Is Doing Work a Machine Should Do",
        "lead": [
          "Most growing teams spend hours every day on copy-paste research, chasing leads, answering the same questions and moving data between tools.",
          "We build AI agents that take that work over end to end. Each one is connected to your systems, tested on your data and designed with clear points where a person approves or steps in."
        ],
        "std": {
          "title": "Our standard",
          "items": [
            "Workflows mapped before anything is built",
            "Human approval where it matters",
            "Error alerts and monitoring built in",
            "Full handover and documentation"
          ]
        }
      },
      {
        "k": "cards",
        "eyebrow": "Deliverables",
        "title": "What’s Included",
        "items": [
          {
            "title": "Strategy",
            "text": "A clear plan for which agents to build first, based on payback.",
            "bullets": [
              "Task audit",
              "Opportunity ranking",
              "Success metrics"
            ]
          },
          {
            "title": "Build",
            "text": "Agents built and connected to your tools.",
            "bullets": [
              "Lead gen and enrichment (Clay)",
              "Outreach sequences",
              "Support chat and voice agents (Voiceflow)",
              "Ops automations (Make.com / n8n)"
            ]
          },
          {
            "title": "Testing & Handoff",
            "text": "Every agent tested with real data before launch.",
            "bullets": [
              "QA and edge cases",
              "Documentation",
              "Team training"
            ]
          },
          {
            "title": "Support",
            "text": "Monitoring and improvement after go-live.",
            "bullets": [
              "Performance monitoring",
              "Fixes and updates",
              "New agents as you grow"
            ]
          }
        ]
      },
      {
        "k": "solutions",
        "eyebrow": "AI agent examples",
        "title": "See What’s Possible",
        "text": "Real agent setups that cut manual work and speed up response times.",
        "items": [
          {
            "tags": [
              "LEADS",
              "CLAY"
            ],
            "title": "Prospect Research Agent",
            "inputs": "LinkedIn / Company sites",
            "approach": "Find → Enrich → Score",
            "outcome": "A daily list of qualified leads in your CRM."
          },
          {
            "tags": [
              "SALES",
              "EMAIL"
            ],
            "title": "Outreach Agent",
            "inputs": "CRM / Lead list",
            "approach": "Research → Personalise → Send",
            "outcome": "Personal emails at scale, with follow-ups."
          },
          {
            "tags": [
              "SUPPORT",
              "CHAT"
            ],
            "title": "Website & WhatsApp Support Agent",
            "inputs": "FAQs / Help docs",
            "approach": "Answer → Route → Hand off",
            "outcome": "Instant replies, with humans for edge cases."
          },
          {
            "tags": [
              "SUPPORT",
              "VOICE"
            ],
            "title": "AI Voice Receptionist",
            "inputs": "Phone line / Calendar",
            "approach": "Answer → Qualify → Book",
            "outcome": "No missed calls. Meetings booked for you."
          },
          {
            "tags": [
              "OPS",
              "DATA"
            ],
            "title": "Order & Invoice Agent",
            "inputs": "Shopify / Xero / Email",
            "approach": "Capture → Check → Update",
            "outcome": "Fewer data-entry errors."
          },
          {
            "tags": [
              "OPS",
              "REPORTING"
            ],
            "title": "Weekly Report Agent",
            "inputs": "CRM / Ads / Sheets",
            "approach": "Collect → Summarise → Send",
            "outcome": "A clear weekly summary in Slack or email."
          }
        ]
      },
      {
        "k": "process",
        "eyebrow": "How we work",
        "title": "A Process Built for Reliable AI Agents",
        "text": "Careful planning, step-by-step builds and continuous improvement after launch.",
        "steps": [
          {
            "title": "Discover & Prioritise",
            "text": "We review your tasks, tools and bottlenecks and pick the agents with the biggest impact."
          },
          {
            "title": "Map the Workflow",
            "text": "We define triggers, data sources, AI instructions and where a human signs off."
          },
          {
            "title": "Build, Test & Validate",
            "text": "We build in stages, test every step and check data moves correctly between systems."
          },
          {
            "title": "Launch, Monitor & Improve",
            "text": "We go live, watch performance and keep tuning the agent as your business changes."
          }
        ]
      },
      {
        "k": "stack"
      },
      {
        "k": "contact"
      },
      {
        "k": "faq",
        "items": [
          {
            "q": "What is an AI agent?",
            "a": "Software that uses AI to complete a task from start to finish, such as researching a lead and drafting an email, instead of just answering a question."
          },
          {
            "q": "Will an agent replace my staff?",
            "a": "No. It takes over repetitive steps so your people can spend time on sales, clients and decisions."
          },
          {
            "q": "Can we approve messages before they go out?",
            "a": "Yes. We add approval steps wherever you want them."
          },
          {
            "q": "Which tools can agents connect to?",
            "a": "Most business tools, including Gmail, Outlook, HubSpot, Salesforce, Shopify, Slack, WhatsApp and Google Sheets."
          },
          {
            "q": "How long until our first agent is live?",
            "a": "Usually a few weeks from kick-off."
          },
          {
            "q": "What does it cost?",
            "a": "Custom builds are quoted after the free call, with a fixed price before any work starts."
          }
        ]
      }
    ]
  },
  "services/virtual-assistant-workflow": {
    "title": "Virtual Assistant Workflow",
    "blocks": [
      {
        "k": "hero",
        "eyebrow": "Virtual Assistant Workflow",
        "title": "Delegate the busywork with workflows that actually hold up",
        "text": "We turn your admin, scheduling and follow-up tasks into clear, repeatable workflows, run by assistants and automation working together.",
        "cta": true
      },
      {
        "k": "cards",
        "eyebrow": "Virtual Assistant Workflow",
        "title": "Where it helps most",
        "text": "The tasks that quietly eat the week, handled consistently.",
        "items": [
          {
            "title": "Inbox and scheduling",
            "text": "Triage email, manage calendars and keep meetings on track."
          },
          {
            "title": "CRM and data entry",
            "text": "Keep contacts, deals and notes accurate without chasing your team."
          },
          {
            "title": "Client onboarding",
            "text": "Standard steps, reminders and documents sent at the right time."
          },
          {
            "title": "Reporting and reminders",
            "text": "Regular summaries and nudges so nothing slips through."
          }
        ]
      },
      {
        "k": "process",
        "eyebrow": "How we work",
        "title": "How It Works",
        "text": "A simple, transparent process from first call to live results.",
        "steps": [
          {
            "title": "Audit",
            "text": "We list the tasks that take time and decide what to delegate."
          },
          {
            "title": "Document",
            "text": "We write each workflow as simple, repeatable steps."
          },
          {
            "title": "Automate",
            "text": "We automate the steps that do not need a person."
          },
          {
            "title": "Hand over",
            "text": "Assistants run the workflow with clear checks and reporting."
          }
        ]
      },
      {
        "k": "box",
        "title": "What You Get",
        "lead": [
          "Time back, with a process that does not depend on one person."
        ],
        "items": [
          "Documented workflows for your priority tasks",
          "Automation for the repeatable steps",
          "Clear quality checks and escalation paths",
          "A simple weekly report on what was handled"
        ]
      },
      {
        "k": "stack"
      },
      {
        "k": "contact"
      },
      {
        "k": "faq",
        "items": [
          {
            "q": "Do I need to change my tools?",
            "a": "Usually not. We build the workflows around the tools you already use."
          },
          {
            "q": "Who runs the workflows?",
            "a": "A mix of trained assistants and automation, depending on the task. We agree this with you up front."
          },
          {
            "q": "How fast can we start?",
            "a": "Most teams start with one or two workflows within a couple of weeks."
          }
        ]
      }
    ]
  },
  "services/ai-seo": {
    "title": "AI SEO",
    "blocks": [
      {
        "k": "hero",
        "eyebrow": "AI SEO",
        "title": "Be found in Google, local results and AI answers",
        "text": "Search is changing. We combine solid technical SEO with content built to be cited by AI assistants, so the right customers find you.",
        "cta": true
      },
      {
        "k": "cards",
        "eyebrow": "AI SEO",
        "title": "What AI SEO covers",
        "text": "Foundations first, then the content and signals that earn visibility.",
        "items": [
          {
            "title": "Technical SEO",
            "text": "Speed, structure and indexing fixes that remove what holds your site back."
          },
          {
            "title": "Content strategy",
            "text": "Pages and articles built around real customer questions and search intent."
          },
          {
            "title": "Local visibility",
            "text": "Profiles, reviews and local pages that help you win nearby searches."
          },
          {
            "title": "AI search readiness",
            "text": "Clear, structured, trustworthy content that AI assistants can understand and cite."
          }
        ]
      },
      {
        "k": "process",
        "eyebrow": "How we work",
        "title": "How It Works",
        "text": "A simple, transparent process from first call to live results.",
        "steps": [
          {
            "title": "Audit",
            "text": "We review your site, content and competitors."
          },
          {
            "title": "Plan",
            "text": "We set priorities tied to leads and revenue, not vanity rankings."
          },
          {
            "title": "Execute",
            "text": "We fix, publish and optimise on a regular rhythm."
          },
          {
            "title": "Measure",
            "text": "We report on visibility, traffic and enquiries each month."
          }
        ]
      },
      {
        "k": "box",
        "title": "What You Get",
        "lead": [
          "A clear plan and steady progress you can measure."
        ],
        "items": [
          "A prioritised SEO and content roadmap",
          "Technical fixes and on-page improvements",
          "Content built for search and AI answers",
          "Monthly reporting tied to enquiries"
        ]
      },
      {
        "k": "stack"
      },
      {
        "k": "contact"
      },
      {
        "k": "faq",
        "items": [
          {
            "q": "How long does SEO take?",
            "a": "Early gains often show within a few months. Compounding results usually build over six to twelve."
          },
          {
            "q": "Do you write the content?",
            "a": "Yes, or we guide your team. Either way it is reviewed for accuracy and your voice."
          },
          {
            "q": "What do you report on?",
            "a": "Visibility, traffic, enquiries and the pages driving them, not just rankings."
          }
        ]
      }
    ]
  },
  "services/playbooks": {
    "title": "Playbooks",
    "blocks": [
      {
        "k": "hero",
        "eyebrow": "Playbooks",
        "title": "Proven growth and automation playbooks, ready to run",
        "text": "Documented, step-by-step playbooks for the growth and automation work that comes up again and again, so you can move faster with less guesswork.",
        "cta": true
      },
      {
        "k": "cards",
        "eyebrow": "Playbooks",
        "title": "What a playbook includes",
        "text": "Everything needed to run the process, not just the theory.",
        "items": [
          {
            "title": "Step-by-step process",
            "text": "Clear stages, owners and timings from start to finish."
          },
          {
            "title": "Templates and assets",
            "text": "Ready-to-use scripts, checklists and workflow templates."
          },
          {
            "title": "Tool setup guides",
            "text": "Exactly how to configure the tools involved."
          },
          {
            "title": "Measurement",
            "text": "The metrics to track and what good looks like."
          }
        ]
      },
      {
        "k": "process",
        "eyebrow": "How we work",
        "title": "How It Works",
        "text": "A simple, transparent process from first call to live results.",
        "steps": [
          {
            "title": "Choose",
            "text": "Pick the playbook that fits your goal."
          },
          {
            "title": "Tailor",
            "text": "We adapt it to your offer, audience and tools."
          },
          {
            "title": "Implement",
            "text": "Run it with your team or with our help."
          },
          {
            "title": "Review",
            "text": "Check results and refine the next cycle."
          }
        ]
      },
      {
        "k": "box",
        "title": "What You Get",
        "lead": [
          "A repeatable way to get results, built for your business."
        ],
        "items": [
          "A tailored playbook for your priority goal",
          "Templates, checklists and setup guides",
          "Optional hands-on implementation support",
          "A review after the first cycle"
        ]
      },
      {
        "k": "stack"
      },
      {
        "k": "contact"
      },
      {
        "k": "faq",
        "items": [
          {
            "q": "Are playbooks generic?",
            "a": "They start from proven structures, then we tailor them to your business."
          },
          {
            "q": "Can my team run them without you?",
            "a": "Yes. They are written so your team can follow them, with support if you want it."
          },
          {
            "q": "Which topics are covered?",
            "a": "Lead generation, follow-up automation, onboarding and reporting, among others. Ask us about your goal."
          }
        ]
      }
    ]
  },
  "about": {
    "title": "About",
    "blocks": [
      {
        "k": "hero",
        "eyebrow": "About us",
        "title": "A small team that blends marketing, AI and automation",
        "text": "We help businesses grow smarter by connecting performance marketing, automation and clear reporting into one system.",
        "cta": true
      },
      {
        "k": "box",
        "eyebrow": "Our approach",
        "title": "Growth You Can Measure",
        "lead": [
          "Growth should be measurable and sustainable. We start with your goals, build only what moves them, and keep people in control of the work that matters."
        ],
        "body": [
          "Too many businesses run marketing, tools and processes in separate silos. We bring them together, so leads are captured, followed up and reported on without manual effort.",
          "Our work spans AI agents, assistant workflows, search and ready-made playbooks, delivered with clear communication from the first call."
        ]
      },
      {
        "k": "cards",
        "eyebrow": "What we value",
        "title": "The Principles Behind Our Work",
        "items": [
          {
            "title": "Clarity",
            "text": "Plain language, honest timelines and no jargon."
          },
          {
            "title": "Measurable results",
            "text": "Every project is tied to numbers you care about."
          },
          {
            "title": "Humans in the loop",
            "text": "Automation supports your team. It does not replace judgement."
          },
          {
            "title": "Long-term thinking",
            "text": "Systems built to keep working after launch."
          }
        ]
      },
      {
        "k": "process",
        "eyebrow": "How we work",
        "title": "From Free Call to Working AI in Four Steps",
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
        ]
      },
      {
        "k": "contact"
      }
    ]
  }
};

export const pageSlugs = Object.keys(pages);
