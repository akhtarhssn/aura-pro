# Aura Pro — Next-Generation Headphones

A premium, immersive brand landing page and admin dashboard for a luxury headphone product line. Built with cinematic scroll-driven animations, an exploded product view, real-time analytics, and a full content management dashboard secured by Supabase authentication.

---

## Tech Stack

| Layer        | Technology                                                               |
| ------------ | ------------------------------------------------------------------------ |
| **Framework**  | Next.js 16 (App Router)                                                  |
| **Language**   | TypeScript                                                               |
| **Styling**    | Tailwind CSS v4 + `tw-animate-css`                                       |
| **Database**   | PostgreSQL via Prisma ORM                                                |
| **Auth**       | Supabase Auth (email/password, SSR cookies)                              |
| **Animations** | GSAP (ScrollTrigger) + Lenis (smooth scroll)                             |
| **Analytics**  | PostHog (page views, engagement tracking)                                |
| **CMS**        | Custom dashboard — edit hero, features, specs, design, CTA, SEO in-browser |
| **Deployment** | Vercel                                                                   |

---

## Project Structure

```
src/
├── app/
│   ├── admin/              # Dashboard (overview, intelligence, crm, landing pages, etc.)
│   │   ├── dashboard/      # Tab: Overview — traffic charts, engagement, motion metrics
│   │   ├── edit-sections/  # Tab: Landing Pages — section editor
│   │   ├── layout.tsx      # Auth guard — redirects to /login if unauthenticated
│   │   └── page.tsx        # Main admin dashboard — tab-based view router
│   ├── api/
│   │   ├── dashboard/      # Dashboard data endpoints
│   │   ├── posthog/        # PostHog ingestion endpoint
│   │   ├── projects/       # Project CRUD
│   │   └── upload/         # Asset upload
│   ├── login/              # Supabase auth login page
│   ├── globals.css         # Global styles, custom cursor, grain overlay, animations
│   ├── layout.tsx          # Root layout — PostHog, custom cursor, grain
│   └── page.tsx            # Landing page — sections composed in order
│
├── components/
│   ├── Dashboard/          # Admin panel views
│   │   ├── Sidebar.tsx       # Navigation sidebar
│   │   ├── Overview.tsx      # Stat cards, traffic, recent activity
│   │   ├── Intelligence.tsx  # Regional heatmap + conversion funnel
│   │   ├── WaitList.tsx      # CRM — waitlist signups table
│   │   ├── LandingPages.tsx  # Section card grid + edit modal
│   │   ├── EditSectionModal.tsx # Inline editor for every landing section
│   │   ├── TechShowcase.tsx  # Macro feature card editor
│   │   ├── Media.tsx         # Media library — image asset grid
│   │   ├── Firmware.tsx      # Firmware build management
│   │   └── SeoAndBrand.tsx   # SEO meta, branding palette, search preview
│   ├── Shared/             # Reusable dashboard widgets
│   │   ├── NavItem.tsx, StatCard.tsx, TrafficVelocity.tsx, RecentActivity.tsx
│   │   ├── CRMRow.tsx, NodeCard.tsx, MacroEditCard.tsx, AssetCard.tsx
│   │   ├── FunnelStep.tsx, MapPoint.tsx, RegionalStat.tsx
│   │   ├── ColorSwatch.tsx, InputField.tsx, TextAreaField.tsx
│   │   ├── BuildRow.tsx, TelemetryCard.tsx, UserRow.tsx, QuickCard.tsx
│   │   └── DashboardHeader.tsx, TabFilter.tsx
│   ├── HeroScene.tsx       # Pinned exploded-view with GSAP + SVG part animation
│   ├── FeaturesSection.tsx  # Macro detail rows — 4 alternating cards
│   ├── DesignSection.tsx    # Design narrative — materials grid
│   ├── SpecsSection.tsx     # Full spec table with live EQ visualizer
│   ├── AppSection.tsx       # Aura Command companion app mockup
│   ├── CTASection.tsx       # Conversion section — pricing, pre-order
│   ├── Navbar.tsx           # Fixed top nav with blur
│   ├── Footer.tsx           # Premium footer — link columns, legal
│   ├── SmoothScroll.tsx     # Lenis wrapper — smooth wheel scrolling
│   ├── CustomCursor.tsx     # Gold dot + ring custom cursor
│   ├── PostHogProvider.tsx  # PostHog client-side provider
│   └── PostHogPageView.tsx  # Automatic page view capture
│
├── lib/
│   ├── supabase/           # Supabase client (browser) + server (SSR) helpers
│   ├── actions/            # Server Actions — dashboard data queries
│   ├── api/                # Client-side API fetchers (mock fallbacks)
│   ├── mock/               # Mock dashboard data for development
│   ├── auth.ts             # Server-side auth guard utility
│   ├── prisma.ts           # Prisma client singleton
│   └── utils.ts            # Shared utilities (cn helper)
│
├── prisma/
│   └── schema.prisma       # PostgreSQL schema — Projects, Metrics, SEO, MotionConfig, etc.
│
├── scripts/
│   └── seed.ts             # Seed script — populates waitlist, analytics, content, features
│
└── types/
    └── dashboard.ts        # TypeScript interfaces for dashboard data
```

---

## Features

### Landing Page

| Section | Description |
|---------|-------------|
| **Hero Scene** | Pinned, full-screen SVG headphone that explodes apart on scroll with labeled part callouts (driver, battery, hinges, cushions). Three-phase GSAP timeline: copy fades out → SVG centers → parts explode + labels animate in. |
| **Features** | Four alternating macro-detail rows (acoustic integrity, comfort, aerospace build, hinges) with image parallax, scroll-triggered reveals, and shimmer stat callouts. |
| **Design** | Two-column layout — editorial image + material palette (anodized aluminum, protein leather, titanium hinges) with staggered card reveals. |
| **Specifications** | 10-row technical spec table with animated EQ visualizer bars, big count-up number (60h battery), Hi-Res Audio certification badge. |
| **Aura Command App** | Mobile phone frame mockup with EQ visualizer, battery status, and ANC toggle; companion app feature list (Dynamic EQ, Spatial Mapping, Find My Aura). |
| **CTA / Order** | Full-bleed product image background, gold price card ($449), inclusions checklist, pre-order buttons, social proof stats (4.97 rating, 12K+ pre-orders). |
| **Footer** | Multi-column link grid (Product, Company, Support, Connect), bottom legal strip. |

### Premium Visual Treatments

- **Custom gold cursor** — dot + trailing ring, follows mouse with GSAP
- **Film grain overlay** — SVG fractal noise at 3.5% opacity, shifts every frame for analog texture
- **Gold accent palette** — `#c8a96e` used throughout for badges, borders, hover states, shimmer text
- **Typography system** — Bebas Neue (display headlines), Syne (UI), Crimson Pro (body italic)
- **Glassmorphism panels** — `backdrop-blur-xl`, `bg-white/[0.02-0.05]`, subtle borders
- **Ambient radial glows** — gold/violet/cyan gradient orbs behind key sections
- **Scroll-to-dissect cue** — animated line indicator on hero

### Smooth Scroll & Animation Engine

- **Lenis** — configurable `lerp: 0.08` for buttery wheel smoothing
- **GSAP ScrollTrigger** — all scroll-based reveals, parallax, pinning, and timelines
- **GSAP + Lenis integration** — `lenis.on("scroll", ScrollTrigger.update)` for synchronized scrub
- **Motion system** — stagger entrances, power easing, back-out animations, continuous EQ bar oscillation

### Admin Dashboard

Secure, tab-based admin panel at `/admin` with Supabase auth guard:

| Tab | Features |
|-----|----------|
| **Overview** | 4 stat cards (Global Traffic, Conversion Rate, Waitlist Value, Server Load) + traffic velocity chart + recent signups feed |
| **Intelligence** | Regional heatmap (North America 42%, Europe 28%, APAC 18%) + 5-step conversion funnel (Hero → Features → Specs → CTA → Checkout) |
| **Waitlist CRM** | Full table with customer name, tier (Platinum/VIP/Beta), status, and actions — 24K+ total signups |
| **Landing Pages** | 9 section cards (Hero, Features, Design, Specs, App, CTA, etc.) each with edit button opening a full-featured modal editor for every text field, image upload, and stat in that section |
| **Tech Showcase** | Macro card registry — edit title, stat, image for each feature row |
| **Media Library** | Grid asset manager — filterable by Lifestyle/Macro/SVG, upload button |
| **Firmware** | Build node management — active connections (12K), TLS 1.3 security, 4.2TB cloud storage |
| **SEO & Brand** | Site title, meta description, primary domain, brand palette (Aura Gold #c8a96e / Space Black #050507), live Google search preview |

### Analytics & Tracking

- **PostHog** — automatic page views, custom events, engagement tracking
- **Dashboard metrics** — visitors, session duration, interaction rate, scroll completion
- **Traffic chart** — 7-month audience growth bars with animated entrance
- **Engagement bars** — scroll depth (86%), hero interaction (73%), animation completion (91%)
- **Motion system metrics** — Smooth Scroll FPS (119), GSAP timelines (48), scroll triggers (26), parallax layers (14)

### Data Layer

- **Prisma + PostgreSQL** — structured schema: `Project`, `ActivityLog`, `SiteMetric`, `HomepageSection`, `MotionConfig`, `SeoConfig`
- **Supabase** — real tables: `dashboard_stats`, `traffic_metrics`, `waitlist_signups`, `waitlist_users`, `analytics_snapshots`, `site_content`, `features`
- **Server Actions** — `getDashboardOverview()` queries Supabase for stats, traffic, and signups in parallel
- **Mock fallback** — `mock/dashboard.ts` provides development data when Supabase is unavailable
- **Seed script** — `npm run seed` populates waitlist users, analytics, content, and features

---

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (local or hosted)
- Supabase project (for auth + data)
- PostHog project (optional, for analytics)

### Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# PostHog (optional)
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=
```

### Installation

```bash
npm install
npm run dev
```

### Database Setup

```bash
npx prisma generate
npm run seed     # Populate sample data
```

Open [http://localhost:3000](http://localhost:3000). Navigate to `/admin` and sign in with your Supabase credentials.

---

## Build

```bash
npm run build    # prisma generate + next build
npm run start    # Production server
```
