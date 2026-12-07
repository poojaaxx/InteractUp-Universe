# Technical architecture

The completed application uses Next.js App Router, React, strict TypeScript, Tailwind CSS, an optional React Three Fiber/Three.js hero, SVG discovery, Motion and deferred GSAP/ScrollTrigger. Supabase account integration is server-bound and separately configured. The public release is guest-only. See [product behavior](PROJECT_BLUEPRINT.md), [deployment](DEPLOYMENT.md) and [security](SECURITY_AND_PRIVACY.md).

## Public and private boundaries

```mermaid
flowchart LR
  Visitor[Public visitor] --> Next[Next.js guest release on Vercel]
  Next --> Local[Explicit browser-local progress]
  Private[Private configured browser] --> API[Next.js account handlers and proxy]
  API --> Auth[Supabase Auth]
  API --> DB[PostgreSQL owner-bound RPCs and RLS]
```

Both Supabase variables are absent from public Production/Preview. Guest features do not connect to the private backend. No service-role key, private user record or session state belongs in public content/build output. Public GitHub source access is separate from private authenticated testing.

## Runtime and dependencies

Node 24.x/npm 11.x match the committed engines and lockfile. Exact dependencies are in `package.json`/`package-lock.json`: Next 16.5.0, React 19.3.1, TypeScript 6.0.3, Tailwind 4.3.5, Three 0.187.0, Fiber 9.8.2, Drei 10.7.9, Motion 14.14.0, GSAP 3.15.1, Supabase JS 2.120.0/SSR 0.12.7 and Zod 4.6.7. Tailwind uses its v4 CSS/PostCSS configuration. No Lenis or external LLM SDK is installed. Existing ESLint 9.39.5 deprecation is documented; do not bypass peer compatibility with force/legacy flags.

Server Components provide public route structure/content. Interactive feature islands own local state. The scene is dynamically loaded only when eligible; its poster/content appears first. Rendering is demand-driven and settles at rest. The Constellation is SVG/HTML and adds no WebGL canvas. Fonts are local licensed WOFF2 subsets. One system owns each animated property.

## Code organization

| Location | Responsibility |
| --- | --- |
| `src/app/` | Routes, layouts, semantic CSS and account handlers |
| `src/components/three/` | Original ribbon geometry, scene and camera |
| `src/components/navigation/`, `src/components/ui/` | Accessible navigation and shared controls |
| `src/features/home/` | Hero, SVG fallback, homepage sections and scroll narrative |
| `src/features/discovery/`, `src/features/constellation/` | Typed source catalogue, preferences, filtering, relationships and directory/landscape |
| `src/features/growth/` | Versioned browser record, events, milestones, Navigator and Passport |
| `src/features/practice/` | Real speaking countdown and prompt/reflection flow |
| `src/features/account/`, `src/lib/supabase/` | Private adapters, session/bootstrap, validation and server factories |
| `supabase/migrations/`, `supabase/tests/` | Applied foundation and SQL verification |
| `tests/`, `scripts/`, `.github/` | Regression/contracts, required review/live-test tools and CI |

## Discovery and recommendations

Homepage, Constellation, audience guides and Navigator reuse the same five-entry catalogue. Shared goal/audience/filter/initiative state is validated at URL/storage boundaries. A URL snapshot takes precedence; otherwise valid local preferences can resume. Selected out-of-filter records stay visibly separate from matching results.

Relationships are intersections of editorial goals with deterministic placement. Navigator applies hard filters, primary-goal order and stable intent/context tie-breaks; it explains recommendations. Saved plans store context and reversible step dates. No remote recommendation service, behavioral profiling, microphone capture or automated speech evaluation is present.

## Guest and account persistence

The guest version-1 aggregate contains bounded actions, saved catalogue references, optional reflections and one plan. Milestones are derived rather than separately stored flags. Storage failures remain explicit/in-memory; no synthetic progress or silent cloud fallback is introduced.

Private account state lives in tab memory and the owner database, not the guest local-storage key. Explicit import previews counts, supports separate reflection consent and validates again on the server. Mutations carry expected revisions; conflicting edits retain tab work and offer reload/reconciliation rather than automatic overwrite. Account-keyed editors and expected identity checks prevent draft reuse across accounts. Sign-out/expiry clears private memory while preserving separate guest originals.

## Private request path

`src/proxy.ts` refreshes narrowly matched account/callback sessions; every protected handler independently validates `auth.getUser()`. JSON mutations enforce same-origin/Fetch Metadata, payload limits, strict Zod, expected owner identity and revision checks. Account endpoints under `src/app/api/account/` cover bootstrap, state, profile, import, requests, data clearing and sign-out. Callback/recovery flows use validated destinations and no-store/no-referrer behavior.

Supabase RPCs derive ownership from `auth.uid()`, validate the aggregate and perform transactional writes. Four tables with RLS store profiles, growth, prototype requests and abuse counters; there is no separate milestone/event table or admin role. See [schema and RPC contracts](DATABASE_SCHEMA.md). Requests are authenticated, idempotent, quota-bound and stored/withdrawn only; no email forwarding or real registration occurs.

## Operating and verification limits

Public HTML is cacheable where appropriate; personal APIs are private/no-store with Vary Cookie. Auth cookies are HttpOnly/SameSite=Lax and Secure on HTTPS. Guest reflections are local plaintext; account data is not end-to-end encrypted. Operators and backup retention remain privacy responsibilities.

CI and local commands cover lint, typecheck and a credential-free build. Browser/unit/live workflows and their actual scopes are consolidated in [testing](TESTING_AND_VERIFICATION.md). Live test scripts can mutate dedicated synthetic data and consume remote quotas; they require separate approval. Public signup and deployment/security settings must not change during documentation work.
