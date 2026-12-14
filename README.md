# Aii Advice website

Next.js (App Router) + TypeScript + Tailwind CSS. This is a port of the single-file prototype with the
same design, split into components, typed content and routes.

## Stack

| Area            | Choice                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------ |
| Framework       | Next.js (App Router), TypeScript                                                                 |
| Styling         | Tailwind CSS v4 + `src/app/site.css` (see "Styling" below)                                       |
| UI primitives   | shadcn/ui style components on Radix: Accordion (FAQ), NavigationMenu (header), Dialog (Calendly) |
| Animation       | Motion (`motion/react`) for scroll reveals                                                       |
| Icons           | lucide-react (plus the original inline SVG art)                                                  |
| Content         | MDX for legal pages, typed data files for everything else                                        |
| Forms           | React Hook Form + Zod, submitted through a Server Action                                         |
| Email           | Resend                                                                                           |
| Spam protection | Cloudflare Turnstile + honeypot field                                                            |
| Automation      | Webhook (n8n or the client's CRM)                                                                |
| Booking         | Calendly embed                                                                                   |
| Analytics       | GA4 through GTM, plus Netlify Analytics                                                          |
| Consent         | Lightweight cookie banner using Google Consent Mode                                              |
| Hosting         | Netlify with per-PR deploy previews                                                              |
| Quality         | ESLint, Prettier, Playwright smoke tests, Lighthouse CI                                          |

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in what you have; everything is optional locally
pnpm dev                     # http://localhost:3000
```

Scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `format`, `format:check`, `test:e2e`, `lhci`.

## Project layout

```
src/
  app/                 routes (/, /about, /services, /services/[slug], /contact, /privacy, /terms, /cookies, 404)
    actions.ts         Server Action: validate, Turnstile, Resend email, webhook
    site.css           the original design stylesheet (kept as-is)
  components/
    header.tsx         Radix NavigationMenu + mobile menu
    sections/          home sections (hero, services carousel, solutions, process, industries,
                       proven-results scroll stack, testimonials, contact, faq, blog)
    page-blocks.tsx    renders the block lists used by inner pages
    contact-form.tsx   RHF + Zod + Turnstile + honeypot
    calendly-dialog.tsx, cookie-banner.tsx, analytics.tsx
    ui/                accordion, navigation-menu, dialog (shadcn pattern)
  content/
    home.ts            home page copy and data (typed)
    pages.ts           inner page content as typed blocks (About, Services, 4 service pages)
    legal/*.mdx        Privacy, Terms, Cookies
    contact.ts         lead-capture copy and form labels per page type
    types.ts           content types
  lib/                 site constants, Zod schema, utils
tests/smoke.spec.ts    Playwright smoke tests
```

## Editing content

- Home copy: `src/content/home.ts`.
- Inner pages: `src/content/pages.ts`. Each page is a list of blocks (`hero`, `cards`, `box`, `process`,
  `solutions`, `compare`, `stack`, `contact`, `faq`). Reorder or edit them freely.
- Legal pages: `src/content/legal/*.mdx`. The legal text is generic template copy and **needs review
  before launch**. Update `LEGAL_UPDATED` in `src/components/legal-page.tsx` when you change it.
- Lead-capture sections (left copy, checklist, buttons, form labels): `src/content/contact.ts`.
- Navigation and contact details: `src/lib/site.ts`.

## Styling

The design is a pixel-matched port, so its bespoke CSS (notched section tabs, the scroll-pinned card
stack, carousels) lives in `src/app/site.css`. Tailwind is wired in **without Preflight** so it does not
disturb that CSS, and its utilities are layered above it. Brand tokens are available as Tailwind
colours: `brand` `#4f308a`, `accent` `#ef9f27`, `cream` `#f1efe8`, `ink`. Use Tailwind for new
components, and move old CSS over gradually if you want.

## Contact form pipeline

`submitEnquiry` (Server Action) does: Zod validation, honeypot check, Turnstile verification, then sends
the email (Resend) and posts JSON to `LEAD_WEBHOOK_URL` in parallel, so one failing does not lose the
lead. With no keys set (local dev) it validates and succeeds without sending anything.

Webhook payload: `name, email, phone, company, subject, message, source, submittedAt`. If
`LEAD_WEBHOOK_SECRET` is set it is sent in the `x-webhook-secret` header, so n8n can check it.

## Environment variables

See `.env.example`. Set them in Netlify (Site configuration > Environment variables).

| Variable                                  | Purpose                                             |
| ----------------------------------------- | --------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                    | canonical URL, sitemap, Open Graph                  |
| `NEXT_PUBLIC_GTM_ID`                      | GTM container; GA4 is configured as a tag inside it |
| `NEXT_PUBLIC_CALENDLY_URL`                | enables the Calendly dialog on the form             |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`          | enables the Turnstile widget                        |
| `TURNSTILE_SECRET_KEY`                    | server-side Turnstile verification                  |
| `RESEND_API_KEY`                          | email delivery                                      |
| `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`  | recipient and (verified) sender                     |
| `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | n8n / CRM webhook                                   |

## Analytics and consent

GTM loads only if `NEXT_PUBLIC_GTM_ID` is set. Consent Mode v2 starts as `denied`; the cookie banner
sets `analytics_storage` to `granted` on Accept and remembers the choice in `localStorage`
(`aii-consent`). In GTM, create the GA4 configuration tag and let it respect consent. Netlify
Analytics is server-side and cookieless: enable it in the Netlify dashboard (no code needed).

## Deploying (Netlify + GitHub)

1. Push to GitHub and import the repo in Netlify. The build command is `pnpm build`.
2. Add the environment variables above.
3. Enable Deploy Previews so every PR gets its own URL.
4. Optional: enable Netlify Analytics.

## Quality

```bash
pnpm lint && pnpm typecheck && pnpm format:check
pnpm test:e2e      # builds, starts the site and runs the Playwright smoke tests
pnpm lhci          # Lighthouse CI (needs a prior pnpm build); thresholds in lighthouserc.json
```

CI (`.github/workflows/ci.yml`) runs all of this on every PR.

## Known placeholders (carried over from the prototype)

- Social links and blog links are `#`; "View all case studies" and "Read Full Case" are hidden.
- Testimonials, client logos, avatars, industry and blog images are placeholders.
- The footer is purple (the brief said black).
- Legal copy is template text.
