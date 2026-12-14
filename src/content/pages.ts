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
        "text": "Whether you need autonomous AI agents, reliable assistant workflows, AI-ready search visibility, or ready-to-run playbooks, we build practical systems that cut busywork and support measurable growth.",
        "cta": true,
        "ctas": {
          "primary": "Book a Free Strategy Call",
          "secondary": {
            "label": "Compare Services",
            "href": "#compare"
          }
        }
      },
      {
        "k": "cards",
        "eyebrow": "What we do",
        "title": "Choose the Right Service",
        "text": "Four focused ways to eliminate repetitive work and strengthen customer acquisition.",
        "items": [
          {
            "title": "AI Agents",
            "text": "Custom AI agents that handle repetitive inquiries, qualification, support triage, and multi-step tasks across your existing tools, with clear guardrails and human handoff.",
            "href": "/services/ai-agents",
            "cta": "Explore AI Agents",
            "bestFor": "Teams spending too much time on routine customer messages, intake, or internal Q&A."
          },
          {
            "title": "Virtual Assistant Workflow",
            "text": "Dependable operational workflows that connect your daily apps, automate handoffs, keep records updated, and prevent follow-ups from slipping.",
            "href": "/services/virtual-assistant-workflow",
            "cta": "Explore Virtual Assistant Workflows",
            "bestFor": "Businesses bogged down by manual coordination, CRM updates, onboarding steps, and recurring reporting."
          },
          {
            "title": "AI SEO",
            "text": "Search and AI-visibility optimization built to help your business show up clearly across traditional search engines and AI-driven answer platforms.",
            "href": "/services/ai-seo",
            "cta": "Explore AI SEO",
            "bestFor": "Growing companies that want consistent inbound demand without relying solely on paid ads."
          },
          {
            "title": "Playbooks",
            "text": "Field-tested growth and automation playbooks complete with step-by-step processes, templates, and setup logic, tailored to your stack so you don’t start from zero.",
            "href": "/services/playbooks",
            "cta": "Explore Playbooks",
            "bestFor": "Teams looking for a faster, proven blueprint they can roll out cleanly and own long-term."
          }
        ]
      },
      {
        "k": "compare",
        "id": "compare",
        "eyebrow": "Compare",
        "title": "Choose How Hands-On You Want to Be",
        "head": [
          "Done For You (Full Build)",
          "Done With You (Guided Rollout)",
          "Playbook-Led (Self-Serve + Setup)"
        ],
        "rows": [
          [
            "Best For",
            "Teams that want end-to-end scoping, build, and launch handled for them",
            "Teams with internal owners who want expert architecture and guidance",
            "Teams that want a proven blueprint and templates to deploy quickly"
          ],
          [
            "What We Handle",
            "Strategy, custom build, integrations, testing, and go-live support",
            "Workflow design, system setup, and hands-on implementation checkpoints",
            "Playbook selection, tailoring to your stack, and launch walkthrough"
          ],
          [
            "Your Team’s Role",
            "Share process context, review edge cases, and approve final handoff",
            "Collaborate on build milestones and run day-to-day operations",
            "Execute daily steps using the playbook’s templates and guardrails"
          ],
          [
            "Speed to Launch",
            "Scoped to workflow complexity and integrations",
            "Fast, structured rollout alongside your team",
            "Fastest starting point using ready-to-run structures"
          ]
        ]
      },
      {
        "k": "process",
        "id": "how-it-works",
        "eyebrow": "How we work",
        "title": "From Free Call to Working AI in Four Steps",
        "text": "A straightforward path from initial scoping to live, tested execution.",
        "steps": [
          {
            "title": "Discover",
            "text": "Review your current workflows, pinpoint repetitive bottlenecks, and define where AI or automation can help most."
          },
          {
            "title": "Design",
            "text": "Map out the workflow logic, tool touchpoints, guardrails, and human handoff rules before building."
          },
          {
            "title": "Build & Test",
            "text": "Assemble the system, connect your stack, and test realistic scenarios to catch edge cases early."
          },
          {
            "title": "Launch & Improve",
            "text": "Put the solution into live use, monitor real-world performance, and refine it as your operations evolve."
          }
        ]
      },
      {
        "k": "cards",
        "eyebrow": "Why Aii Advice",
        "title": "Why Teams Choose Aii Advice",
        "text": "Practical execution built around clarity, reliability, and measurable business value.",
        "items": [
          {
            "title": "Built Around Real Operations",
            "text": "Every agent, workflow, and campaign is tailored to how your team actually works, never forced into rigid templates."
          },
          {
            "title": "Humans Kept in the Loop",
            "text": "Repeatable steps run automatically while clear escalation rules keep sensitive decisions in human hands."
          },
          {
            "title": "Connected to Your Existing Stack",
            "text": "Solutions integrate smoothly with the tools and channels your team already uses every day."
          },
          {
            "title": "Clear Scope, No Agency Fluff",
            "text": "Direct communication, practical timelines, and systems your team can actually understand and own."
          }
        ]
      },
      {
        "k": "contact",
        "config": "full"
      }
    ]
  },
  "services/ai-agents": {
    "title": "AI Agents",
    "blocks": [
      {
        "k": "hero",
        "eyebrow": "AI Agents",
        "title": "AI Agents That Handle Repetitive Work End to End",
        "text": "Deploy reliable AI agents connected to your existing tools and workflows, so your team can focus on high-judgment decisions, complex problems, and customer relationships.",
        "cta": true,
        "ctas": {
          "primary": "Book a Discovery Call",
          "secondary": {
            "label": "See How It Works",
            "href": "#how-it-works"
          }
        }
      },
      {
        "k": "box",
        "eyebrow": "Why it matters",
        "title": "Your Team Is Doing Work a Machine Should Do",
        "lead": [
          "Manual follow-ups, routine data entry, and repetitive triage slow down response times and drain skilled staff. Purpose-built AI agents take on structured, repeatable tasks within clear guardrails, keeping speed high and handoffs clean when human judgment is needed."
        ],
        "std": {
          "title": "Key takeaways",
          "items": [
            "Cut manual bottlenecks across everyday operations",
            "Respond faster without adding repetitive workload to staff",
            "Keep humans in the loop for nuanced or high-stakes cases"
          ]
        }
      },
      {
        "k": "cards",
        "eyebrow": "Deliverables",
        "title": "What’s Included",
        "items": [
          {
            "title": "Strategy & Use-Case Mapping",
            "text": "Identify high-impact workflows where AI agents save time safely, define clear boundaries, and set measurable success criteria before building."
          },
          {
            "title": "Custom Agent Build",
            "text": "Design prompts, decision logic, and task flows tailored to your actual operating procedures rather than generic chat scripts."
          },
          {
            "title": "Tool & Channel Integration",
            "text": "Connect agents securely to your workspace, communication channels, and business systems so they can read context and trigger real actions."
          },
          {
            "title": "Testing, Launch & Support",
            "text": "Validate edge cases before go-live, monitor real-world performance, and refine workflows as your processes evolve."
          }
        ]
      },
      {
        "k": "usecases",
        "id": "use-cases",
        "eyebrow": "AI agent examples",
        "title": "See What’s Possible",
        "items": [
          {
            "title": "Inbound / Outbound Agent",
            "text": "Qualify incoming inquiries, answer routine questions, book next steps, and run structured outreach while logging clean updates for your team."
          },
          {
            "title": "Support Agent",
            "text": "Resolve common requests quickly with accurate guidance, gather missing context upfront, and route complex tickets smoothly to human specialists."
          },
          {
            "title": "Voice & WhatsApp Support Agent",
            "text": "Meet customers in the channels they already use with responsive, conversational support that handles routine updates and escalates cleanly when needed."
          },
          {
            "title": "AI Sales / Ops Agent",
            "text": "Keep pipelines and internal handoffs moving by summarizing calls, updating records, and flagging stalled tasks."
          },
          {
            "title": "Internal Knowledge Agent",
            "text": "Help employees find answers from approved SOPs, policies, and documentation in seconds instead of interrupting teammates."
          },
          {
            "title": "Workflow Automation Agent",
            "text": "Coordinate multi-step tasks across apps, checking status, drafting follow-ups, and prompting approvals without manual copy-pasting."
          }
        ]
      },
      {
        "k": "process",
        "id": "how-it-works",
        "eyebrow": "How we work",
        "title": "A Process Built for Reliable AI Agents",
        "text": "Every agent moves through a structured rollout focused on accuracy, clear permissions, and dependable outcomes.",
        "steps": [
          {
            "title": "Discover & Prioritize",
            "text": "Audit current workflows, pinpoint repetitive bottlenecks, and select use cases with strong ROI and low risk."
          },
          {
            "title": "Design & Architect",
            "text": "Map inputs, outputs, escalation rules, and system permissions so the agent acts predictably inside defined boundaries."
          },
          {
            "title": "Build & Integrate",
            "text": "Connect data sources and operational tools, test realistic scenarios, and refine behavior until responses and actions are consistent."
          },
          {
            "title": "Launch, Monitor & Improve",
            "text": "Roll out to your team, track real-world accuracy and handoffs, and continuously tune prompts and workflows."
          }
        ]
      },
      {
        "k": "stack"
      },
      {
        "k": "contact",
        "config": "agents"
      },
      {
        "k": "faq",
        "title": "Common Questions",
        "text": "Clear answers on how AI agents work, how they fit into your stack, and how we get started.",
        "items": [
          {
            "q": "What is an AI agent, and how is it different from a basic chatbot?",
            "a": "An AI agent doesn’t just answer questions. It follows multi-step instructions, uses connected tools, and helps complete real workflow tasks with clear rules and escalation paths."
          },
          {
            "q": "Which processes are the best fit for AI agents?",
            "a": "Repetitive, rules-based, or high-volume workflows, like intake, support triage, status updates, and internal Q&A, typically deliver the fastest value."
          },
          {
            "q": "How do you prevent errors or unhelpful answers?",
            "a": "We define clear scope and guardrails, ground agents in approved information, test edge cases before launch, and route uncertain or sensitive cases to humans."
          },
          {
            "q": "Will this integrate with the tools we already use?",
            "a": "Yes. Agents are built around your existing stack and communication channels rather than forcing your team onto unfamiliar software."
          },
          {
            "q": "How long does it take to launch?",
            "a": "Timelines depend on workflow complexity and integrations, starting with scoping and moving into iterative build and testing."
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
        "eyebrow": "Workflow Automation",
        "title": "Delegate the Busywork With Workflows That Actually Hold Up",
        "text": "Turn repetitive handoffs, updates, and routine coordination into dependable workflows built around how your team really works, so nothing slips through the cracks.",
        "cta": true,
        "ctas": {
          "primary": "Book a Discovery Call",
          "secondary": {
            "label": "See How It Works",
            "href": "#how-it-works"
          }
        }
      },
      {
        "k": "cards",
        "id": "use-cases",
        "eyebrow": "Virtual Assistant Workflow",
        "title": "Where It Helps Most",
        "items": [
          {
            "title": "Lead & Inquiry Handling",
            "text": "Capture incoming requests, route them to the right owner quickly, and keep follow-ups consistent without manual chasing."
          },
          {
            "title": "CRM & Record Updates",
            "text": "Keep customer records, pipeline stages, and status notes accurate automatically instead of relying on end-of-day catch-up."
          },
          {
            "title": "Client Onboarding & Handoffs",
            "text": "Move new clients or projects from sign-off to kickoff smoothly with clear checklists, reminders, and shared visibility."
          },
          {
            "title": "Reporting & Follow-Ups",
            "text": "Pull recurring updates and summaries together reliably so managers and teammates spend time acting on insights rather than compiling them."
          }
        ]
      },
      {
        "k": "process",
        "id": "how-it-works",
        "eyebrow": "How we work",
        "title": "How It Works",
        "text": "A practical, step-by-step path from messy manual steps to dependable automation.",
        "steps": [
          {
            "title": "Audit & Scope",
            "text": "Map the current workflow, spot where time or details get lost, and define what a reliable outcome looks like."
          },
          {
            "title": "Architect & Design",
            "text": "Structure triggers, rules, data handoffs, and exception paths so the workflow handles normal cases cleanly and flags edge cases."
          },
          {
            "title": "Build & Connect",
            "text": "Set up and connect the relevant steps and tools, then test realistic scenarios before turning anything live."
          },
          {
            "title": "Launch & Refine",
            "text": "Roll out in real operations, verify reliability under daily load, and fine-tune as your process evolves."
          }
        ]
      },
      {
        "k": "box",
        "title": "What You Get",
        "lead": [
          "Clear deliverables and steady execution designed to stay useful after launch day."
        ],
        "items": [
          "Documented workflows built around your real process, not brittle one-off hacks",
          "Fewer manual handoffs and missed follow-ups across daily operations",
          "Clear visibility and exception handling when human input is needed",
          "Practical setup and iteration tailored to your team’s pace"
        ]
      },
      {
        "k": "stack"
      },
      {
        "k": "contact",
        "config": "workflow"
      },
      {
        "k": "faq",
        "title": "Common Questions",
        "text": "Straight answers on how workflows are scoped, built, and maintained.",
        "items": [
          {
            "q": "How do we know which workflows to automate first?",
            "a": "We start with high-frequency, rules-clear tasks that take noticeable manual effort and carry low risk if a step needs review."
          },
          {
            "q": "What happens when a workflow hits an unusual case or exception?",
            "a": "Workflows are designed with clear fallback and escalation rules so edge cases route to the right person instead of failing silently."
          },
          {
            "q": "How much effort does it take our team to adopt?",
            "a": "Most workflows are built to work within the tools and habits your team already uses, keeping onboarding straightforward."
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
        "k": "contact",
        "config": "full"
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
        "title": "Proven Growth and Automation Playbooks, Ready to Run",
        "text": "Start with structured, field-tested playbooks that combine repeatable process steps, templates, and automation, adapted to how your team actually operates.",
        "cta": true,
        "ctas": {
          "primary": "Book a Discovery Call",
          "secondary": {
            "label": "See How It Works",
            "href": "#how-it-works"
          }
        }
      },
      {
        "k": "cards",
        "id": "playbook-includes",
        "eyebrow": "Playbooks",
        "title": "What a Playbook Includes",
        "items": [
          {
            "title": "Step-by-Step Process",
            "text": "A clear sequence of triggers, actions, and handoffs so your team knows what happens at every stage."
          },
          {
            "title": "Templates & Assets",
            "text": "Ready-to-use prompts, checklists, message structures, or workflow blueprints that save setup time from day one."
          },
          {
            "title": "System & Logic Setup",
            "text": "Practical configuration rules showing how data moves, where decisions happen, and when humans step in."
          },
          {
            "title": "Handoff & Rollout Guide",
            "text": "Clear guidance for launching smoothly, training teammates, and keeping execution consistent after go-live."
          }
        ]
      },
      {
        "k": "process",
        "id": "how-it-works",
        "eyebrow": "How we work",
        "title": "How It Works",
        "text": "Pick a proven starting point, fit it to your operation, and put it to work cleanly.",
        "steps": [
          {
            "title": "Choose",
            "text": "Select the growth or automation playbook that matches your highest-priority bottleneck."
          },
          {
            "title": "Tailor",
            "text": "Adjust steps, fields, rules, and tone to fit your team’s existing process and audience."
          },
          {
            "title": "Implement",
            "text": "Connect the playbook to your tools and test real scenarios before full rollout."
          },
          {
            "title": "Review",
            "text": "Check early results, spot friction points, and refine so the workflow keeps holding up."
          }
        ]
      },
      {
        "k": "box",
        "title": "What You Get",
        "lead": [
          "Practical building blocks and clear documentation designed for real-world adoption."
        ],
        "items": [
          "A structured playbook you can roll out without inventing the process from scratch",
          "Workflows and assets tailored to your real team handoffs and tools",
          "Clear guardrails and human escalation points for exceptions",
          "Practical guidance to maintain and improve the setup over time"
        ]
      },
      {
        "k": "stack"
      },
      {
        "k": "contact",
        "config": "playbooks"
      },
      {
        "k": "faq",
        "title": "Common Questions",
        "text": "Direct answers on how playbooks are customized, deployed, and maintained.",
        "items": [
          {
            "q": "How customized is a playbook once we choose it?",
            "a": "A playbook gives you a proven foundation, and we tailor the steps, rules, and integrations around your actual workflow rather than forcing a rigid copy-paste setup."
          },
          {
            "q": "Who is a playbook best suited for?",
            "a": "Teams that want a faster, clearer starting point for recurring growth or operational tasks without spending weeks designing a process from zero."
          },
          {
            "q": "How do we keep things accurate after launch?",
            "a": "We define clear rules and review checkpoints upfront so your team can monitor performance and adjust as needs change."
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
        "eyebrow": "About Us",
        "title": "A Small Team That Blends Marketing, AI and Automation",
        "text": "We help businesses grow smarter by connecting performance marketing, practical AI agents, and dependable automation into one cohesive system.",
        "cta": true,
        "ctas": {
          "primary": "Book a Free Strategy Call",
          "secondary": {
            "label": "Explore Our Solutions",
            "href": "/services"
          }
        }
      },
      {
        "k": "box",
        "title": "Growth You Can Measure",
        "lead": [
          "Growth shouldn’t require bloated retainers or fragile patchwork tools. We focus on practical systems that save real hours, improve follow-through, and support measurable business outcomes."
        ],
        "body": [
          "By bringing strategy, automation, and execution together under one roof, we remove friction between marketing, operations, and customer touchpoints, starting with clear priorities from day one."
        ]
      },
      {
        "k": "cards",
        "eyebrow": "What we value",
        "title": "The Principles Behind Our Work",
        "text": "Four standards that guide every recommendation, build, and rollout.",
        "items": [
          {
            "title": "Clarity",
            "text": "Keep systems simple to understand, own, and maintain, never over-engineered for the sake of complexity."
          },
          {
            "title": "Measurable Results",
            "text": "Tie every workflow, agent, or campaign to practical operational impact rather than vanity activity."
          },
          {
            "title": "Humans in the Loop",
            "text": "Automate repeatable tasks while keeping clear human oversight for judgment, nuance, and sensitive decisions."
          },
          {
            "title": "Long-Term Thinking",
            "text": "Build workflows and assets designed to keep working reliably as your team and volume grow."
          }
        ]
      },
      {
        "k": "process",
        "id": "how-it-works",
        "eyebrow": "How we work",
        "title": "From Free Call to Working AI in Four Steps",
        "text": "A straightforward path from initial scoping to live, tested execution.",
        "steps": [
          {
            "title": "Discover",
            "text": "Review your current workflows, pinpoint repetitive bottlenecks, and define where AI or automation can help most."
          },
          {
            "title": "Design",
            "text": "Map out the workflow logic, tool touchpoints, guardrails, and human handoff rules before building."
          },
          {
            "title": "Build & Test",
            "text": "Assemble the system, connect your stack, and test realistic scenarios to catch edge cases early."
          },
          {
            "title": "Launch & Improve",
            "text": "Put the solution into live use, monitor real-world performance, and refine it as your operations evolve."
          }
        ]
      },
      {
        "k": "contact",
        "config": "about"
      }
    ]
  }
};

export const pageSlugs = Object.keys(pages);
