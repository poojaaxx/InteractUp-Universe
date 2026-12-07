# InteractUp Universe

**Your potential. Beyond limits.**

An immersive, interactive and personalized redesign of the InteractUp digital experience, developed for the InteractUp Website Redesign Challenge.

**Designed and developed by Poojaa**

🌐 **[Live Website](https://interact-up-universe.vercel.app/)**

## Overview

InteractUp Universe transforms opportunity discovery into a connected personal development experience. It combines interactive 3D design, personalized recommendations, community exploration and practical development tools within a responsive digital platform.

## Key Features

- **Living Weave:** An interactive 3D hero featuring original procedural ribbon geometry and goal-based visual transitions.
- **Community Constellation:** An interactive network for discovering initiatives, exploring relationships and filtering opportunities.
- **Audience Experiences:** Six dedicated journeys for students, professionals, institutions, companies, communities and aspiring entrepreneurs.
- **Growth Navigator:** Personalized development roadmaps using explainable, deterministic recommendation logic.
- **Growth Passport:** Activity tracking, milestones, saved opportunities, personal reflections and development plans.
- **Speaking Challenge:** An interactive 30-second practice experience connected to personal progress.
- **Authentication and Persistence:** Supabase-backed accounts, secure data storage and consent-based guest data migration.
- **Participation Workflows:** Database-backed prototype participation requests and organizational enquiries.
- **Responsive and Accessible Design:** Keyboard navigation, reduced-motion support, mobile layouts and WebGL alternatives.

## Explore the Platform

| Experience | Link |
|---|---|
| Homepage | [Explore InteractUp](https://interact-up-universe.vercel.app/) |
| Community Constellation | [Explore Opportunities](https://interact-up-universe.vercel.app/constellation) |
| Growth Navigator | [Find Your Path](https://interact-up-universe.vercel.app/navigator) |
| Growth Passport | [Track Your Growth](https://interact-up-universe.vercel.app/passport) |
| Students | [Student Experience](https://interact-up-universe.vercel.app/for/students) |
| Professionals | [Professional Experience](https://interact-up-universe.vercel.app/for/professionals) |
| Institutions | [Institutional Experience](https://interact-up-universe.vercel.app/for/institutions) |
| Companies | [Company Experience](https://interact-up-universe.vercel.app/for/companies) |
| Communities | [Community Experience](https://interact-up-universe.vercel.app/for/communities) |
| Founders | [Founder Experience](https://interact-up-universe.vercel.app/for/founders) |

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS, CSS |
| 3D Graphics | Three.js, React Three Fiber, Drei |
| Animation | GSAP, ScrollTrigger, Motion |
| Visualization | SVG |
| Backend | Supabase, Next.js Route Handlers |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Security | Row-Level Security, Zod |
| Testing | Playwright, ESLint |
| Version Control | Git, GitHub |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 24.x
- npm
- Git

### Installation

```bash
git clone https://github.com/poojaaxx/InteractUp-Universe.git
cd InteractUp-Universe
npm ci
npm run dev
```

Open `http://127.0.0.1:3000` in your browser.

The application supports guest exploration without external credentials.

## Environment Configuration

For optional Supabase authentication and database integration, create a `.env.local` file using `.env.example` as a reference.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SITE_URL=http://127.0.0.1:3000
```

Follow the [Supabase setup guide](docs/SUPABASE_SETUP.md) to configure authentication and apply database migrations.

Never commit environment credentials or secret keys.

## Project Structure

```text
InteractUp-Universe/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   ├── features/
│   ├── hooks/
│   └── lib/
├── public/
├── supabase/
├── tests/
├── scripts/
├── docs/
├── .github/
├── .env.example
├── package.json
└── README.md
```

## Testing

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

| Verification | Result |
|---|---:|
| Local regression tests | 217 passed |
| Hosted regression tests | 29 passed |
| Unit tests | 18 passed |
| Hosted browser and viewport checks | 285 passed |

Verified across Chromium, Firefox and Playwright WebKit, with additional owner-confirmed Windows Chrome desktop testing. The local and hosted regression suites each include one intentional skip.

## Deployment

The application is deployed on Vercel.

**Production URL:** https://interact-up-universe.vercel.app/

The public deployment supports guest exploration and browser-local progress. Account-backed Supabase functionality has been implemented and verified separately in the private development environment. Public account creation is temporarily restricted.

## Documentation

- [Project Blueprint](docs/PROJECT_BLUEPRINT.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Technical Architecture](docs/TECH_ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [Security and Privacy](docs/SECURITY_AND_PRIVACY.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Testing and Verification](docs/TESTING_AND_VERIFICATION.md)
- [Initiative Catalogue](docs/INITIATIVE_CATALOGUE.md)
- [Assets and Sources](docs/ASSETS_AND_SOURCES.md)
- [Original Website Audit](docs/WEBSITE_AUDIT.md)
- [Supabase Setup](docs/SUPABASE_SETUP.md)
- [AI Usage Log](docs/AI_USAGE_LOG.md)

## Project Notice

InteractUp Universe is an independent competition redesign prototype. It is not the official InteractUp platform. Programme information is source-linked, and prototype participation requests do not constitute official registrations or external enquiry delivery.

---

**InteractUp Universe — Your potential. Beyond limits.**

Designed and developed by **Poojaa**.
