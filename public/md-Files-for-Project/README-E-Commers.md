# UR SHOP BD

A production-grade Bangladeshi e-commerce platform — premium, modern, minimal. Built with **Next.js, TypeScript, Tailwind CSS, Prisma, and PostgreSQL** as a modular monolith.

The storefront is fully server-rendered with real database-backed catalog, authentication, customer account area, an admin panel, and **URIA** — a built-in Bangla AI shopping assistant.

---

## Features

### Storefront
- **Home page** — hero, categories, featured / best-selling / new-arrival products, promo banner, trust section
- **Catalog** — `/shop` with server-side search (`q`), category filter, price range, sorting, and URL-based pagination
- **Product pages** — `/products/[slug]` with image gallery, price/discount/stock status, specs, related products, reviews summary, SEO metadata
- **Categories** — `/categories` with live product counts
- **Cart** — real PostgreSQL-backed guest + customer cart with server-side pricing/stock, guest→customer merge on login, and automatic legacy-localStorage migration
- **Checkout (COD)** — real transactional checkout: server-authoritative pricing, atomic inventory reservation, idempotent double-submit protection, purchase-time order snapshots
- **Orders** — `Order` / `OrderItem` / `OrderStatusHistory` with real order history in the customer account and a public `/track-order` lookup (order number + phone)
- **Order tracking** — `/track-order` with server-side phone verification and a full status timeline
- **WhatsApp & social** — pre-filled `wa.me` links driven by admin-editable site settings

### Accounts & Authentication
- Real DB-backed **register / login / logout / password reset** with bcrypt hashing, HttpOnly session cookies, and rate limiting
- Role-based access: `CUSTOMER`, `ADMIN`, `SUPER_ADMIN` — enforced server-side
- Customer dashboard: profile editing, saved addresses, security page, real order history + order detail (wishlist is an honest "coming soon" state)

### URIA — AI Shopping Assistant
- Floating chat widget on the storefront that answers in Bangla/Banglish about products, prices, discounts, stock, offers, and store policies
- 26 intents, live store-tool lookups, Gemini-powered replies with a deterministic fallback mode (works even without an API key)
- Full admin panel: settings, suggested questions, announcements, and analytics

### Admin Panel
- `/admin/ai` — overview with headline stats
- Settings, questions, announcements, and 14-day analytics for URIA

### Infrastructure
- **PostgreSQL + Prisma ORM** with migrations and an idempotent seed
- **Modular monolith** — business logic lives in domain modules (`modules/`), never in React components
- Server Components by default; client components only for interactivity

---

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| Framework | Next.js 16 (App Router, Server Components) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 + shadcn/ui-compatible primitives |
| Database | PostgreSQL via Prisma ORM (driver adapter + `pg`) |
| Validation | Zod |
| Authentication | bcrypt-ts + HttpOnly session cookies (server-side sessions) |
| AI | Google Gemini REST provider (URIA) |
| Testing | Vitest (unit tests for services, intents, mappers, providers) |
| Package manager | pnpm |

---

## Getting Started

Requirements: **Node.js 20.19+** and **pnpm**.

```bash
# 1. Install dependencies (also generates the Prisma Client)
pnpm install

# 2. Create your local environment file from the template
cp .env.example .env
#    → add your DATABASE_URL (see docs/database.md)

# 3. Set up the database (creates tables + seeds demo data)
pnpm db:migrate
pnpm db:seed

# 4. Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Script | Purpose |
| ------ | ------- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Type-check with `tsc --noEmit` |
| `pnpm test` | Run the Vitest unit tests |
| `pnpm db:generate` | Generate the Prisma Client |
| `pnpm db:migrate` | Create & apply a migration (`migrate dev`) |
| `pnpm db:migrate:deploy` | Apply migrations in production (`migrate deploy`) |
| `pnpm db:seed` | Seed categories, products, inventory & settings |
| `pnpm db:check` | Verify the database connection (safe) |
| `pnpm db:studio` | Open Prisma Studio to browse the database |

---

## Environment Variables

See `.env.example` for the full template. Never commit real `.env` files.

| Variable | Purpose | Visibility |
| -------- | ------- | ---------- |
| `DATABASE_URL` | Pooled PostgreSQL connection string | Server-only |
| `DIRECT_URL` | Direct connection for Prisma CLI migrations | Server-only |
| `AUTH_SECRET` | Signs auth/session tokens | Server-only |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (SEO, canonical links) | Public |
| `GEMINI_API_KEY` | Google Gemini key for URIA (empty = fallback mode) | Server-only |
| `URIA_AI_MODEL` | Optional Gemini model override | Server-only |

---

## Project Structure

```text
app/            # Routes (App Router) — storefront, auth, account, admin, API
components/     # UI components grouped by feature (ui, layout, cart, checkout,
                #   product, shop, account, auth, ai, admin, order-tracking…)
lib/            # Utilities, config, Prisma client, shared checkout/tracking helpers
modules/        # Business domains (modular monolith):
                #   auth · customers · catalog · cart · orders · settings · ai
prisma/         # Prisma schema, migrations, seed
scripts/        # Helper scripts (create-admin, URIA smoke tests, db-check)
docs/           # Beginner-friendly guides (Bangla explanations)
public/         # Static assets
```

### Data flow

```text
UI
↓
Server Action / Route Handler
↓
Service
↓
Repository
↓
Prisma
↓
PostgreSQL
```

Business logic is never scattered inside React components — every domain in `modules/` follows this flow.

### Database models

Auth (`User`, `CustomerProfile`, `Address`, `Session`, `PasswordResetToken`) · Catalog (`Category`, `Product`, `ProductImage`, `ProductVariant`, `ProductSpecification`) · Inventory (`Inventory`) · Settings (`SiteSetting`) · URIA AI (`AiAssistantSetting`, `AiSuggestedQuestion`, `AiAnnouncement`, `AiConversation`, `AiMessage`, `AiQueryLog`, `AiAnalyticsEvent`) · Cart (`Cart`, `CartItem`) · Orders (`Order`, `OrderItem`, `OrderStatusHistory`).

> Coupon, Review, and Content models are on the roadmap (AGENTS.md).

---

## What's Real vs. Mock

The project deliberately separates real backend features from frontend mocks with stable APIs, so each can be swapped in later without UI rewrites.

| Area | Status |
| ---- | ------ |
| Catalog (products, categories, variants, specs) | Real (PostgreSQL) |
| Inventory & stock status | Real (PostgreSQL) |
| Site settings (WhatsApp, social, delivery, payment) | Real (PostgreSQL) |
| Authentication (register, login, reset, sessions) | Real (PostgreSQL) |
| Customer profile & addresses | Real (PostgreSQL) |
| URIA AI assistant + admin | Real (PostgreSQL + Gemini) |
| Cart (guest + customer + merge) | Real (PostgreSQL) |
| Checkout (COD, transactional) | Real (PostgreSQL) |
| Orders + status history | Real (PostgreSQL) |
| Order tracking (number + phone) | Real (PostgreSQL) |
| Wishlist | Frontend mock |
| Reviews, coupons | Roadmap |

---

## Documentation

- `AGENTS.md` — architecture & engineering rules (required reading for AI agents)
- `docs/authentication.md` — auth explained in simple Bangla
- `docs/prisma.md` — Prisma & PostgreSQL explained in simple Bangla
- `docs/database.md` — database setup (Neon, migrations, safety)
- `docs/catalog.md` — the product catalog module
- `docs/cart.md` — the real cart module (guest/customer, merge, server-side pricing)
- `docs/orders.md` — the real COD checkout + orders module (transactions, inventory, idempotency, tracking)
- `docs/uria.md` — the URIA AI shopping assistant in simple Bangla
- `docs/deployment.md` — deployment plan (Local → GitHub → Vercel → Neon)

---

## Design System

Brand palette (from the supplied specification):

- White `#FFFFFF` — background / surfaces
- Black `#111111` — text, primary actions
- Light Gray `#F5F5F5` — muted surfaces
- Gold `#F59E0B` — accent for CTAs / offers only

Design tokens live in `app/globals.css` under the `@theme` block; components use semantic tokens (`bg-background`, `text-foreground`, `bg-accent`, …) instead of hard-coded colors. Fonts: Geist + Noto Sans Bengali (mixed EN/BN rendering).

---

## Roadmap

- [x] Real cart (PostgreSQL, guest + customer)
- [x] Real COD checkout with transactional order creation and safe inventory updates
- [x] Orders module with status history + order tracking
- [ ] Reviews, coupons, wishlist
- [ ] Admin dashboard for products, categories, orders, customers, homepage content
- [ ] Editable content pages (FAQ, policies) from the admin panel


---

## UR SHOP BD - স Banglা ব্যাখ্যা (Simple Bangla Explanation)

এই প্রকল্পটি বাংলাদেশের জন্য একটি উন্নত ই-কমার্স প্ল্যাটফর্ম। এটি নিম্নলিখিত প্রযুক্তি ব্যবহার করে তৈরি করা হয়েছে:

- **Next.js 16** - ফ্রন্টএন্ড ও ব্যাকএন্ড দুটই এর�ွ Fehler
- **TypeScript** - কোডকে নিরাপদ ও বুঝতে সহজ করা
- **Tailwind CSS** - ডিজাইনকে দ্রুত ও সুন্দর তৈরি করা
- **Prisma ORM** - ডেটাবেস(PointgreSQL) সাথে Sulavor sposób কাজ করা
- **PostgreSQL** - সময় নিয়ে লাইন কে এটি দোগে

### মূল বৈশিষ্ট্য (Features)

1. **পূর্ণуваলদ Stacktraces -** পৃষ্ঠাগুলি সার্ভারে তৈরি হয়, তাই দ্রুত ও SEO তে ভাল
2. **বাস্তব কার্ট সিস্টেম** - অতিথি ও নিবন্ধিত ব্যবহারকারীদের জন্য কার্ট, সার্ভার দিয়ে মূল্য ও স্টক পরীক্ষা
3. **COD checkout** - নগদ দিলiberি (Cash On Delivery), নিরাপদ পেমেন্ট প্রক্রিয়া
4. **URIA AI সহকারী** - বাংলায়-speaking অ্যাসিস্ট্যান্ট যা পণ্যের price, stock, অফার সম্পর্কে প্রশ্নের উত্তর দেয়
5. **অ্যাডমিন প্যানেল** - পণ্য, শ্রेणি, অর্ডার, কুপন, সেটিংস ইত্যাদি পরিচালনা করার সুবিধা

### ডেভেলপমেন্ট কিভাবে শুরু করবেন

```bash
# 1. প্রয়োজনীهمة প্যাকেজ ইনস্টল করুন
pnpm install

# 2. পরিবেশ ফাইল তৈরি করুন
cp .env.example .env
#    → আপনার DATABASE_URL যোগ করুন (docs/database.md দেখুন)

# 3. ডেটাবেস সেটআপ করুন
pnpm db:migrate
pnpm db:seed

# 4. উন্নয়ন সার্ভার চালু করুন
pnpm dev
```

তারপর আপনার ব্রাউজারে [http://localhost:3000](http://localhost:3000) খুলে দেখুন।

### কোড কিভাবে Structured

এই প্রক światowej একটি "Modular Monolith" আর্কিটেক্ট siguiendo:

```
ব্রাউজার
↓
Next.js (Server Actions / Route Handlers)
↓
Domain Services (modules/ içinde)
↓
Repositories
↓
Prisma
↓
PostgreSQL
```

এdependence চট্টোগুলিকে আলাদা রাখা হয়, যা কোডকে পরপরনশীল ও রক্ষণাবেক্ষণে সহজ করে তোলে।

> **দ্রষ্টব্য:** এবো documentation files (docs/에)에서 simple Bangla explanations দেখতে পারবেন, ex:
> - `docs/authentication.md` - প্রমাণীকরণ ব্যাখ্যা
> - `docs/prisma.md` - Prisma & PostgreSQL ব্যাখ্যা
> - `docs/uria.md` - URIA AI সহকারী ব্যাখ্যা

এই প্ল্যাটফর্মটি উন্নততম সহজ ও নিরাপদ রাখা হয়েছে, যাতে আপনি কিন্তু বেসিক वेब ডেভেলপমেন্ট জানে তবুও এটি বোঝাতে ও ব্যবহ করতে পারবেন।