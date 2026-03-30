# Plan: BAF Website — Tech Stack & Folder Structure

## TL;DR

The PRD's tech stack (React via CDN, Babel standalone, single HTML file) is fundamentally unscalable for a 40+ page site with forms, payments, 1269-member directory, and CMS needs. Recommending **Next.js 15 + TypeScript + Tailwind + Sanity CMS + Prisma/PostgreSQL**, organized in Clean Architecture layers.

---

## PRD Stack vs. Recommended Stack

| Concern | PRD Specifies | Problem | Recommendation |
|---|---|---|---|
| Framework | React via CDN + Babel standalone | No build step, no SSR, slow runtime compilation | **Next.js 15** (App Router) |
| Language | JavaScript | No type safety across 40+ pages | **TypeScript** |
| Styling | Tailwind via CDN | Works, but no purging/optimization | **Tailwind CSS v4** (build-time) |
| Components | shadcn/ui adapted for CDN | Fragile without proper build | **shadcn/ui** (native install) |
| Icons | Lucide React | OK as-is | **Lucide React** (keep) |
| Routing | Hash-based (`#/`) | Kills SEO, no SSR support | **Next.js file-based routing** |
| Animations | CSS only | Limited for PRD's requirements | **Framer Motion** |
| Deployment | Single HTML file | Can't scale to 40+ pages, CMS, forms | **Vercel** |
| CMS | None (hardcoded data) | 1269 members, news, events need admin management | **Sanity.io** (headless) |
| Database | None | Forms, payments, member records need persistence | **PostgreSQL + Prisma** |
| Auth | Mock login | PRD requires `/admin` member login | **NextAuth.js** |
| Payments | Razorpay link | Keep | **Razorpay SDK** (server-side) |
| Forms | Basic HTML | PRD requires validation, uploads, file handling | **React Hook Form + Zod** |

---

## Recommended Full Stack

**Frontend:** Next.js 15, TypeScript, Tailwind CSS v4, shadcn/ui, Lucide React, Framer Motion, React Hook Form + Zod

**Backend/CMS:** Sanity.io (news, events, gallery, resources, programs), Next.js API Routes / Server Actions (forms, payment), Prisma + PostgreSQL (member directory, submissions)

**Auth:** NextAuth.js (member login)

**Infra:** Vercel (hosting), Vercel Image Optimization, Vercel Analytics

---

## Clean Architecture Folder Structure

```
baf-website/
├── src/
│   ├── app/                          # Presentation — Next.js App Router
│   │   ├── (main)/                   # Route group: main layout (header+footer)
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx              # Homepage
│   │   │   ├── news/
│   │   │   │   ├── page.tsx          # News listing (SSG + ISR)
│   │   │   │   └── [slug]/page.tsx   # News detail
│   │   │   ├── gallery/page.tsx
│   │   │   ├── events/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/page.tsx
│   │   │   ├── sponsors/page.tsx
│   │   │   ├── partners/page.tsx
│   │   │   ├── resources/
│   │   │   │   └── [theme]/page.tsx  # 9 themed resource pages
│   │   │   ├── membership/
│   │   │   │   ├── new/page.tsx
│   │   │   │   ├── renewals/page.tsx
│   │   │   │   └── members-directory/page.tsx
│   │   │   ├── programs/
│   │   │   │   ├── e-vaahana/        # Sub-site with nested pages
│   │   │   │   ├── hasiru/           # Sub-site with nested pages
│   │   │   │   ├── kspcb/
│   │   │   │   ├── evm-2023/
│   │   │   │   ├── aquaaware-2025/
│   │   │   │   └── baf-best/
│   │   │   ├── about/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── members/page.tsx
│   │   │   │   ├── governing-council/page.tsx
│   │   │   │   ├── cluster-council/page.tsx
│   │   │   │   ├── organization-structure/page.tsx
│   │   │   │   ├── careers/page.tsx
│   │   │   │   └── tenders/page.tsx
│   │   │   ├── privacy-policy/page.tsx
│   │   │   └── terms-conditions/page.tsx
│   │   ├── (auth)/                   # Route group: auth layout
│   │   │   └── login/page.tsx
│   │   ├── api/                      # Backend — API routes
│   │   │   ├── membership/route.ts
│   │   │   ├── events/route.ts
│   │   │   ├── contact/route.ts
│   │   │   ├── payment/route.ts
│   │   │   └── upload/route.ts
│   │   ├── layout.tsx                # Root layout
│   │   ├── loading.tsx               # BAF logo pulse loader
│   │   ├── not-found.tsx             # 404
│   │   └── globals.css               # Design tokens from PRD §7
│   │
│   ├── components/                   # Presentation — UI components
│   │   ├── ui/                       # shadcn/ui primitives (Button, Card, Dialog...)
│   │   ├── layout/                   # Header, Footer, MobileMenu, Breadcrumb, SearchBar
│   │   ├── home/                     # HeroSection, StatsCounter, NewsCarousel, ThemesGrid
│   │   ├── news/                     # NewsCard, NewsGrid, NewsFilters
│   │   ├── events/                   # EventCard, EventCalendar, RegistrationForm
│   │   ├── gallery/                  # GalleryGrid, Lightbox
│   │   ├── membership/              # FeeCalculator, FeeTable, MemberSearch
│   │   ├── programs/                # ProgramCard
│   │   ├── about/                   # CouncilMemberCard, OrgChart, Timeline
│   │   └── shared/                  # Pagination, PageHeader, SocialShare, SponsorLogos
│   │
│   ├── lib/                          # Application — Use cases & adapters
│   │   ├── actions/                  # Server Actions (write operations)
│   │   ├── queries/                  # Data fetching (read operations)
│   │   ├── sanity/                   # CMS adapter (client, queries, schemas)
│   │   ├── db/                       # Database adapter (Prisma client)
│   │   ├── payment/                  # Razorpay adapter
│   │   ├── auth/                     # NextAuth config
│   │   └── utils/                    # cn(), formatDate, formatCurrency, validators
│   │
│   ├── types/                        # Domain — Entities & interfaces
│   │   ├── news.ts, event.ts, member.ts, gallery.ts, ...
│   │
│   ├── hooks/                        # Custom hooks (useScrollAnimation, useCounter, ...)
│   │
│   └── config/                       # App config (site metadata, navigation, themes)
│
├── public/                           # Static assets (logos, OG images, fonts)
├── sanity/                           # Sanity Studio config (co-located)
├── prisma/schema.prisma              # DB schema
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Clean Architecture Mapping

| Layer | Folder | Contains |
|---|---|---|
| **Domain** | `types/` | Entities (`News`, `Event`, `Member`), interfaces |
| **Application** | `lib/actions/`, `lib/queries/` | Use cases — server actions for writes, query functions for reads |
| **Adapters** | `lib/sanity/`, `lib/db/`, `lib/payment/`, `lib/auth/` | External service integrations |
| **Presentation** | `app/`, `components/`, `hooks/` | Pages, UI components, client-side logic |

Dependencies flow **inward**: Presentation → Application → Domain. Adapters implement interfaces defined by the domain layer.

---

## Key Decisions

- **Next.js over React SPA:** SSR/SSG is critical for a public-facing org site (SEO, performance, Core Web Vitals). The PRD's single-file HTML won't meet its own Lighthouse > 90 target
- **Sanity.io over Strapi:** Hosted (no server to manage), generous free tier, real-time collaboration for BAF's admin team
- **App Router route groups:** `(main)` for public pages with header/footer, `(auth)` for login with different layout
- **Component co-location by feature:** Each section (news, events, membership...) gets its own component folder matching the PRD's site architecture

---

## Resolved Questions

1. **CMS: Sanity.io** — Go with Sanity for zero-ops hosting and generous free tier. Revisit if vendor lock-in or pricing at scale becomes a concern. Fallback options: Strapi or Payload CMS (self-hosted).

2. **Sub-site routing: Nested under `/programs/`** — Keep E-Vaahana, Hasiru, and other initiatives nested (`/programs/e-vaahana/`, `/programs/hasiru/`) for better topical SEO grouping and clearer site hierarchy. This signals to search engines that these are BAF initiatives, not standalone properties. Can revisit based on traffic patterns post-launch.

3. **Member directory: Client-side filtering first** — 1,269 records is well within client-side performance limits. Ship with client-side search/filter using React. Implement server-side paginated search if membership grows beyond ~5k or complex query needs emerge. Monitor performance as the directory grows.
