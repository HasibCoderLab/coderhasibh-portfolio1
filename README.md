# Mohammad Hasib Hasan — Portfolio

A production-focused personal portfolio for **Mohammad Hasib Hasan**, a Full Stack Developer based in Bangladesh. Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion, and Three.js — combining clean product design, GPU-driven visuals, a streaming AI assistant, and an honest contact flow.

> Building scalable web applications, exploring modern technologies, and creating impactful digital experiences.

- **Repository:** [HasibCoderLab/coderhasibh-portfolio1](https://github.com/HasibCoderLab/coderhasibh-portfolio1)
- **Canonical URL:** configured via `NEXT_PUBLIC_SITE_URL` (falls back to `https://hasib.dev`)

---

## Features

### Pages

| Route | Description |
| --- | --- |
| `/` | Hero, animated tech marquee, stats, featured projects, interactive shader playground, contact CTA |
| `/about` | Personal story, focus areas, highlights, and the SparkCodeLabs YouTube card |
| `/experience` | Year-by-year journey (2026 → 2024), one card per year with a single violet accent |
| `/services` | Services grounded in project data, with chips from project tech stacks and a contact CTA |
| `/projects` | Filterable project grid with animated transitions |
| `/projects/[slug]` | Static project detail pages with screenshots, features, challenges, and learnings |
| `/tools` | 36 tools and technologies across categorized, brand-tinted cards |
| `/blog` | Writing index, plus static post pages at `/blog/[slug]` |
| `/contact` | Validated contact form plus email and social links |
| `not-found` | Custom animated 404 with suggested pages |

### Selected projects

- **UR Shop BD** *(client work)* — production-grade Bangladeshi e-commerce platform with a server-rendered catalog, real PostgreSQL cart, transactional COD checkout, order tracking, and **URIA**, a bilingual AI shopping assistant. Built with Next.js, TypeScript, Prisma, and PostgreSQL.
- **English Hunt LMS** *(client work · education)* — a learning management system plus a multi-tenant institute management workspace covering courses, quizzes, admissions, batches, attendance, finance, and exams. Built with React, Express, Prisma, PostgreSQL, and Gemini.
- **MoneyFlow** *(SaaS)* — an AI-first personal finance platform for accounts, budgets, savings goals, reports, and spending insights, built with exact BDT money arithmetic, Next.js, NestJS, Prisma, and PostgreSQL.
- **Educational Progress Tracker** — student progress analytics, assignment management, and real-time visualization.
- **AI Content Generator** — AI content creation with LLM generation and reusable templates.
- **SaaS Boilerplate** — starter with authentication, subscription billing, and team management.

Full write-ups for these projects live in [`public/md-Files-for-Project/`](./public/md-Files-for-Project/).

### Visuals & motion

- **Three.js experiences**
  - Hero particle sphere with wireframe icosahedron and additive rings
  - GPU wave grid in the home CTA panel
  - Orbiting wireframe scene reused on the CTA and 404 page
  - Interactive morphing-particle playground (sphere → torus knot → galaxy → helix) with pointer tilt and click pulse
- **Site-wide motion**
  - Subtle ambient aurora background
  - Scroll progress bar
  - Word-by-word heading reveals
  - Infinite tech marquee (pauses on hover)
  - Count-up statistics on view
  - Rotating conic-gradient border on the CTA
- **Performance & accessibility**
  - Lazy-loaded canvases, off-screen pausing, and full Three.js disposal
  - Instanced particle rendering with capped pixel ratios
  - `prefers-reduced-motion` respected everywhere (canvas, CSS, and Motion)
  - Keyboard focus styles, skip link, semantic landmarks, and ARIA labels

### AI assistant

- Floating chat widget streaming responses over SSE
- Google Gemini as the primary provider with OpenAI as a fallback
- Strict system prompt scoped to Hasib's background, skills, projects, and experience
- Request validation, message/size caps, upstream timeouts, and abort support
- Replies in the user's language (English, Bengali, etc.)

### Contact

- Client-side validation with accessible error messages
- Server-side delivery through Resend
- Clear `not_configured` state with a mailto fallback when email delivery is not set up

### SEO

- Per-page metadata and canonical URLs
- Dynamic `sitemap.xml` and `robots.txt`
- Generated Open Graph image and favicon
- JSON-LD `Person` structured data
- Automatic `noindex` on the 404 page

---

## Tech Stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, CSS design tokens, `tw-animate-css` |
| Animation | Motion (`motion/react`), CSS keyframes |
| 3D | Three.js with custom GLSL shaders |
| Icons | Lucide React, React Icons |
| Fonts | Geist Sans & Geist Mono via `next/font` |
| AI | Google Gemini, OpenAI (fallback) |
| Email | Resend |
| Syntax highlighting | Shiki (private snippets collection) |
| Tooling | pnpm, ESLint 9, `tsc --noEmit` |

---

## Project Structure

```text
src/
├─ app/
│  ├─ layout.tsx              # Shell, fonts, metadata, JSON-LD, ambient layers
│  ├─ page.tsx                # Home composition
│  ├─ template.tsx            # Route transition wrapper
│  ├─ globals.css             # Tailwind v4 theme, tokens, keyframes
│  ├─ not-found.tsx           # Custom 404
│  ├─ opengraph-image.tsx     # Generated OG image
│  ├─ robots.ts / sitemap.ts  # SEO routes
│  ├─ about|blog|contact|experience|projects|tools/
│  ├─ blog/[slug]/            # Static blog post pages
│  ├─ projects/[slug]/        # Static project pages
│  ├─ _snippets/              # Private (non-routable) snippets feature
│  └─ api/
│     ├─ chat/route.ts        # Streaming AI chat (SSE)
│     └─ contact/route.ts     # Resend contact delivery
├─ components/
│  ├─ navigation/             # Sidebar, mobile nav, footer
│  ├─ sections/               # Hero, project cards, canvases, chatbot, stats, marquee
│  └─ ui/                     # Container, buttons, reveals, headings, backgrounds
└─ lib/
   ├─ constants.ts            # Personal data, skills, experience, tools
   ├─ projects-data.ts        # Project content and helpers
   ├─ snippets-data.ts        # Snippet content (private feature)
   ├─ blog.ts                 # Blog posts
   └─ utils.ts                # `cn()` helper
```

---

## Getting Started

### Prerequisites

- **Node.js** 20.9+ (22 LTS recommended)
- **pnpm** 9+ (the canonical package manager for this repo)

### Install

```bash
pnpm install
```

### Configure environment

Copy the example file and fill in what you need. Only the AI keys are required for the chatbot; everything else is optional.

```bash
cp .env.example .env.local
```

### Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | For chat | Google Gemini API key (primary provider) |
| `GEMINI_MODEL` | No | Override the Gemini model (default: `gemini-3.5-flash-lite`) |
| `OPENAI_API_KEY` | Fallback | OpenAI key, used when Gemini is not configured |
| `OPENAI_MODEL` | No | Override the OpenAI model (default: `gpt-4o-mini`) |
| `RESEND_API_KEY` | For contact delivery | Resend API key |
| `CONTACT_TO_EMAIL` | For contact delivery | Destination inbox |
| `CONTACT_FROM_EMAIL` | No | Verified Resend sender (default: `Portfolio <onboarding@resend.dev>`) |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL for metadata, sitemap, and OG tags |

> `.env.local` is git-ignored. Never commit real secrets.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server (Turbopack) |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript with `--noEmit` |

---

## How the AI Assistant Works

1. The chat UI posts the recent conversation to `POST /api/chat`.
2. The route sanitizes input (max 8 messages, 2,000 chars each, 12,000 total).
3. It tries Gemini (`streamGenerateContent`, SSE) first, then OpenAI as a fallback.
4. Provider chunks are normalized into a small SSE stream of `{ content }` events and forwarded to the browser.
5. Requests abort cleanly when the user stops generation, and upstream calls time out after 30 seconds.

If neither provider key is present, the endpoint returns `503` with a clear "not configured" message.

## How the Contact Form Works

1. The form validates the name, email, and message on the client.
2. `POST /api/contact` re-validates and trims the payload.
3. When Resend is configured, the message is delivered server-side with the sender's address set as `reply_to`.
4. When it is not configured, the API returns `503 { error: "not_configured" }` and the UI points visitors to the email link instead of pretending the message was sent.

---

## Managing Content

- **Personal info, skills, experience, tools:** `src/lib/constants.ts`
- **Career start year / Years building:** `careerStartYear` in `src/lib/constants.ts`. The stat counts calendar years inclusively (2024, 2025, 2026 → 3 in 2026); change it there only.
- **Experience timeline:** `experienceData` in `src/lib/constants.ts` holds one card per year, newest first: 2026 Full Stack Developer (Freelance / Remote), 2025 professional-level work, 2024 self-taught learning. It has no employer names and no job title before 2026.
- **Projects and screenshots:** `src/lib/projects-data.ts`
- **Blog posts and post content:** `src/lib/blog.ts`
- **Snippets:** `src/lib/snippets-data.ts`

### Disabled content

The three pre-2024 experience entries were removed because they predate the 2024 start year and named employers and job titles. They are kept in git history only. The `Roles held` stat is still commented out in `src/components/sections/stats.tsx` with `// DISABLED (re-enable later): ...`. To restore it, uncomment that line, re-add the `experienceData` import, and change the stats grid back to `sm:grid-cols-4`.

### Enabling the private snippets feature

The snippets collection lives in `src/app/_snippets/`. Next.js treats underscore-prefixed folders as private, so it is not reachable at runtime. To enable it:

1. Rename `src/app/_snippets` to `src/app/snippets`.
2. Uncomment the Snippets entry in `navItems` (`src/lib/constants.ts`).
3. Uncomment the `/snippets` routes in `src/app/sitemap.ts`.
4. Restart the dev server.

---

## Deployment

This project deploys cleanly to Vercel (or any Node.js host that supports the Next.js App Router).

1. Push the repository to GitHub.
2. Import it into Vercel and keep the default build settings (`pnpm build`).
3. Add the environment variables you need (`GEMINI_API_KEY`, optional `RESEND_*`, `NEXT_PUBLIC_SITE_URL`).
4. Deploy.

Set `NEXT_PUBLIC_SITE_URL` to your real domain so canonicals, Open Graph URLs, `robots.txt`, and `sitemap.xml` point to the correct host.

---

## Notes & Known TODOs

- `public/resume.pdf` is not included yet, so the resume download link currently returns 404. Add the file to enable it.
- Some project entries have no live or GitHub links yet by design.
- The snippets feature is complete but private; see the enabling steps above.
- Contact delivery stays disabled (with a graceful fallback) until Resend is configured.

---

## Contact

- **GitHub:** [@HasibCoderLab](https://github.com/HasibCoderLab)
- **LinkedIn:** [coderhasibh](https://www.linkedin.com/in/coderhasibh/)
- **YouTube:** [SparkCodeLabs](https://www.youtube.com/@SparkCodeLabs)
- **Email:** [mohammodhasibhasan@gmail.com](mailto:mohammodhasibhasan@gmail.com)

---

Built with care by Mohammad Hasib Hasan.
