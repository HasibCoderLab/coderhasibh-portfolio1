export interface BlogSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: { language: string; content: string };
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    title: "Designing a checkout that cannot be tampered with",
    slug: "checkout-that-cannot-be-tampered-with",
    excerpt:
      "How server-authoritative pricing, idempotent order creation, and a transactional reservation flow make a cash-on-delivery storefront safe to ship.",
    date: "Nov 18, 2026",
    readTime: "7 min read",
    category: "Architecture",
    tags: ["E-commerce", "PostgreSQL", "Prisma", "Security"],
    sections: [
      {
        paragraphs: [
          "On a cash-on-delivery storefront, nothing stops a customer from editing a request before it reaches the server. The cart lives in the browser, prices are visible in the DOM, and a determined user can resend any payload they like. The only reliable defence is to treat the client as a renderer and nothing more.",
          "That decision shapes the whole checkout flow. Instead of posting line items with prices, the browser posts product identifiers and quantities. The server loads the current price, stock, and availability for each of them and computes the totals itself. If a product was repriced while the cart sat idle, the customer sees the new total before they confirm — never a silent charge difference.",
        ],
      },
      {
        heading: "Never trust a number that came from the client",
        paragraphs: [
          "The checkout handler reads only what is safe to accept from the request: product IDs, quantities, an address, and a payment method. Everything else — unit price, line total, shipping, discount — is derived from the database inside the same transaction that creates the order.",
          "Prices are copied into order line items at creation time rather than referenced from the product table. An order is a historical document, and it should keep the price the customer actually agreed to even after the catalog changes.",
        ],
      },
      {
        heading: "Make submission idempotent",
        paragraphs: [
          "Double taps, flaky mobile connections, and browser retries all produce duplicate requests. A generated request key solves it: the client creates one key per checkout attempt, and the server stores it alongside the order.",
        ],
        bullets: [
          "Accept a client-generated idempotency key with the checkout payload",
          "Look up an existing order for that key before doing any work",
          "Return the existing order if found instead of creating a second one",
          "Enforce a unique constraint on the key so concurrent requests cannot both win",
        ],
        code: {
          language: "ts",
          content: `const existing = await tx.order.findUnique({
  where: { idempotencyKey: key },
})

if (existing) return existing

return tx.order.create({
  data: {
    idempotencyKey: key,
    // totals computed from the database, never from the request
  },
})`,
        },
      },
      {
        heading: "Reserve stock inside the same transaction",
        paragraphs: [
          "Creating an order and decrementing stock must succeed or fail together. If the decrement happens after the order is written, a failed update leaves a promise of goods that do not exist. If it happens before, a failed order write leaks inventory.",
          "Doing both inside a single database transaction with row-level locking keeps the two facts consistent. Under load, the second concurrent buyer either waits or is told the item is gone — never both sold to two people.",
        ],
      },
      {
        heading: "What this buys you",
        paragraphs: [
          "None of this is exotic. It is a handful of deliberate choices: derive totals on the server, treat orders as immutable records, deduplicate writes, and keep stock and orders in one transaction. The result is a checkout that stays correct even when the client is hostile or the network is unreliable — which is the normal state of the web.",
        ],
      },
    ],
  },
  {
    title: "Multi-tenancy without leaking a single row",
    slug: "multi-tenancy-without-leaking-a-single-row",
    excerpt:
      "Tenant isolation built from verified membership instead of a header, and why permissions belong in a module/action model rather than a role enum.",
    date: "Oct 27, 2026",
    readTime: "8 min read",
    category: "Backend",
    tags: ["Multi-tenant", "Prisma", "PostgreSQL", "Authorization"],
    sections: [
      {
        paragraphs: [
          "A multi-tenant workspace fails quietly. Nothing crashes when one institute can see another institute's students — the page simply renders data that should not exist for that user. There is no exception to catch, so isolation has to be structural rather than defensive.",
          "The pattern that held up in production was simple: every tenant-scoped request resolves its institution from verified membership, not from anything the client sends.",
        ],
      },
      {
        heading: "Tenant identity comes from the session, not the URL",
        paragraphs: [
          "It is tempting to take an institution ID from a route parameter or a header and scope queries with it. That works until someone changes the value. If the server resolves membership from the authenticated user instead, an attacker gains nothing by editing a URL.",
          "The request context is built once, before any handler runs: verify the session, load the membership record, and expose a tenant ID that cannot be overridden downstream.",
        ],
        bullets: [
          "Resolve the institution from the authenticated user's membership record",
          "Reject requests where the membership is missing or inactive",
          "Attach the resolved tenant ID to the request context, not the query string",
          "Scope every query through that context rather than trusting model IDs",
        ],
      },
      {
        heading: "Roles are too coarse; permissions are the unit",
        paragraphs: [
          "Institutes do not share one org chart. One school wants a finance clerk who cannot see results; another wants a head teacher who can. Encoding that as roles means either creating a role per customer or making every role broad enough to be wrong.",
          "A module/action permission model fixes it. Each capability is a named pair — students:read, exams:publish, finance:refund — and role templates are just bundles of those pairs that an administrator can edit per tenant.",
        ],
        code: {
          language: "ts",
          content: `export function requirePermission(ctx: Context, permission: string) {
  if (!ctx.permissions.has(permission)) {
    throw new ForbiddenError(permission)
  }
}

// students:read, exams:publish, finance:refund, ...`,
        },
      },
      {
        heading: "Guard the data layer, not just the pages",
        paragraphs: [
          "Permissions checked only in the UI are decoration. The same check has to run in the API handler that performs the write, and the query has to carry the tenant filter. When both exist, a forgotten page guard degrades into a broken screen instead of a cross-tenant data leak.",
          "Writing these checks as small helpers kept the cost low enough to apply them consistently — which is the only property that actually matters for authorization.",
        ],
      },
      {
        heading: "Test the boundary, not the feature",
        paragraphs: [
          "The highest-value tests in that codebase are not the ones that confirm a teacher can publish an exam. They are the ones that confirm a teacher from a different institution cannot. Each such test asserts a negative, and each one protects the property that would be invisible in manual QA.",
        ],
      },
    ],
  },
  {
    title: "Shipping a portfolio that is fast before it is pretty",
    slug: "shipping-a-fast-portfolio",
    excerpt:
      "Notes on building this site: server components by default, lazy canvases with real disposal, and motion that steps aside when the OS asks it to.",
    date: "Sep 30, 2026",
    readTime: "6 min read",
    category: "Frontend",
    tags: ["Next.js", "Three.js", "Performance", "Accessibility"],
    sections: [
      {
        paragraphs: [
          "A portfolio is a vanity project with a real engineering constraint: it has to be fast on a mid-range phone, because that is what a recruiter or a client will open it on. Animated 3D scenes are the first thing to break that promise if they are added without limits.",
        ],
      },
      {
        heading: "Server components first, clients only at the edges",
        paragraphs: [
          "Content pages have no reason to ship JavaScript. The home page, project pages, and this blog are server components; only the pieces that genuinely need state or frame loops are marked client.",
          "Keeping that boundary sharp is most of the performance work. Every component moved across it adds bundle weight and a hydration cost that is easy to ignore on a fast laptop and obvious on a slow phone.",
        ],
      },
      {
        heading: "Canvases must be lazy, paused, and disposed",
        paragraphs: [
          "Three.js scenes bring their own budget: geometry, textures, a render loop, and GPU memory that is not garbage collected for you. Treating them as normal components leaks resources across navigations.",
        ],
        bullets: [
          "Mount the canvas only when it scrolls into view",
          "Stop the render loop when the tab is hidden or the canvas leaves the viewport",
          "Cap the pixel ratio so high-DPI screens do not quadruple the fragment work",
          "Dispose geometries, materials, and renderer targets on unmount",
        ],
      },
      {
        heading: "Reduced motion is a product requirement",
        paragraphs: [
          "For some visitors, large motion and parallax cause genuine discomfort. That is not a preference to override with a toggle nobody finds. The OS setting is available in CSS, in Motion, and in a Three.js scene, so the site honours it in all three: no aurora drift, no word reveals, no camera movement, a static first frame instead.",
          "The interesting part is that respecting the setting improves the experience for everyone else too. Anything that has to be switched off is usually something that was competing with reading.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Three.js does not have to mean slow. Lazy mounting, aggressive pausing, capped resolution, and proper disposal keep the visuals affordable, and a server-first component tree keeps the JavaScript small. The site is allowed to be pretty only after it is fast.",
        ],
      },
    ],
  },
]

export function getAllBlogPosts(): BlogPost[] {
  return [...blogPosts]
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug)
}

export function getBlogPostBySlug(
  slug: string | undefined | null
): BlogPost | null {
  const normalized = decodeURIComponent(String(slug ?? "")).trim()
  if (!normalized) return null
  return blogPosts.find((post) => post.slug === normalized) ?? null
}

export function getBlogUrl(post: BlogPost | { slug: string }) {
  return `/blog/${post.slug}`
}
