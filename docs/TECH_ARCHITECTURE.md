# Technical architecture

Name correction: the owner is **Poojaa**. Historical Git identity/configuration excerpts retain their original spelling as evidence; they are not current instructions. See [correction record](AUTHOR_NAME_CORRECTION.md).

Current stage: authorized Phase 9 competition-readiness audit/refinement and production preparation. See [final audit](PHASE_9_FINAL_AUDIT.md), [deployment checklist](PRODUCTION_DEPLOYMENT_CHECKLIST.md), [demo script](COMPETITION_DEMO_SCRIPT.md) and [submission checklist](SUBMISSION_CHECKLIST.md). No deployment, repository visibility change, final Word submission or Phase 10. Earlier stage notes below are historical.

Phase 8B live development integration and the recorded database/browser workflows are verified, with the Phase 8B development verification gate complete. The owner applied the corrected migration once; real hosted Auth, owner persistence and two-account REST/RPC isolation have passed. Owner-reported SQL results confirm all four tables have RLS, validator checks pass and private RPC execution is authenticated-only. Browser/import/submission evidence and remaining email limitations are recorded in [PHASE_8_VERIFICATION.md](PHASE_8_VERIFICATION.md). Signup email delivery, confirmation and authenticated account access are owner-confirmed; genuine password recovery and rejection of its used link are also owner-confirmed. No Phase 9 or deployment. Natural access-token expiry, server refresh/rotation and denial with a revoked refresh grant passed independently; see the updated verification report. Earlier phase/status notes below are historical.

Status: Phase 4B complete homepage is implemented on the approved Next.js foundation, retaining the Confluence renderer and adding typed source references, shared local preferences, discovery/practice/Passport-preview islands and deferred animation. No new dependency, live Supabase, authentication, real registration/enquiry delivery or deployment. See [PHASE_4B_VERIFICATION.md](PHASE_4B_VERIFICATION.md) for current evidence; earlier foundation notes below remain historical.

Phase 3's design package is approved: see [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [HOMEPAGE_BLUEPRINT.md](HOMEPAGE_BLUEPRINT.md) and [INTERACTION_STORYBOARD.md](INTERACTION_STORYBOARD.md). The Phase 4A hero uses one lazy client canvas, original geometry and a server-rendered SVG alternative. `src/features/home/` owns goal/context/artwork; `src/hooks/` owns URL/media subscriptions; `src/components/navigation/` and `ui/` own header/modal boundaries; `src/components/three/` owns renderer/geometry. Self-hosted assets/licenses live in `src/assets/fonts/`. The full dedicated map is deferred; the Phase 4B homepage preview is now implemented as described at the end. Historical Phase 2 notes below describe that earlier foundation state, not the current visual implementation.

## Phase 2 implementation decisions

- Initialize manually in place using the official Next.js App Router installation approach, preserving existing planning files instead of running a starter generator over a populated directory. The only route is a temporary development screen; it is not the final homepage.
- Exact installed versions and purposes are recorded in [README.md](../README.md) and pinned in `package.json`/`package-lock.json`. Runtime: Node 24.14.0, npm 11.9.0. React and ReactDOM share version 19.3.1 and Fiber 9.8.2/Drei 10.7.9 accept React 19; Three and its types share 0.187.0.
- Select TypeScript 6.0.3 rather than latest 7.0.2 because eslint-config-next/typescript-eslint require TypeScript below 6.1. Select ESLint 9.39.5 rather than 10 because the React lint plugin's peer range stops at 9. ESLint 9 emits an upstream unsupported-version/deprecation warning; retain a compatible dependency tree without bypass flags and revisit once the Next/React lint stack supports 10.
- Tailwind v4 uses its PostCSS adapter and CSS import, without an obsolete v3 config. No external font, final palette or production brand system is selected.
- Set `turbopack.root` to the current project root to avoid discovery of an unrelated ancestor lockfile. Disable documented `agentRules` and `experimental.agentUpgrade` file generation/reminders so ordinary development does not append managed instructions to the authored `AGENTS.md`; dependency maintenance remains an explicit review task.
- All approved 3D/animation packages are installed for later use but are not imported by the temporary page. Add real client/lazy boundaries only with their first authorized interaction, rather than an empty canvas or synthetic feature. Future scene loading should use a client wrapper and dynamic import, preserve semantic content and handle reduced motion/mobile/WebGL failure.
- Supabase config is read lazily. Both public variables absent means disabled and factories return `null`. Invalid/partial configuration yields a safe error at invocation. No environment file, live project, database or auth middleware/proxy is required to start/build.
- `src/lib/supabase/server.ts` is guarded by the justified tiny `server-only` marker package. Its write-capable cookie adapter is intended for Route Handlers/Server Actions. Do not invoke refresh-capable auth from a read-only Server Component before the separately approved session/proxy design exists. No authorization behavior is claimed.
- CI runs lint/typecheck/build; Playwright checks the production screen on desktop/mobile Chromium and records page/console errors. The test server sets blank public service variables. See [PHASE_2_VERIFICATION.md](PHASE_2_VERIFICATION.md) for actual executed results and scope limits.

### Implemented and reserved directory boundaries

| Responsibility | Location / creation rule |
| --- | --- |
| App Router / root metadata / neutral stylesheet | Implemented in `src/app/` |
| Shared layout | Implemented in `src/components/layout/` |
| Class utilities / Supabase boundary | Implemented in `src/lib/` and `src/lib/supabase/` |
| Automated tests | Implemented in `tests/e2e/` |
| UI primitives / navigation | Reserve `src/components/ui/` and `src/components/navigation/`; create with first real component |
| Homepage and other feature modules | Reserve `src/features/home/sections/`, `src/features/discovery/`, `src/features/events/`, etc.; no placeholder feature implementation |
| Animation and Three components | Reserve `src/components/animation/` and `src/components/three/{scenes,components}/`; isolate browser-dependent modules behind client boundaries |
| React hooks | Reserve `src/hooks/`; prefer Motion's reduced-motion hook when animations are actually introduced |
| Data, content and shared types | Reserve `src/data/` and `src/types/`; no fictional records or fake generated schema |
| Public assets | Reserve `public/{images,icons,models,textures}/`; create with first approved optimized asset |

This intentionally avoids unnecessary empty folders or README-only scaffolding. Future organization is specified now; materialize each reserved directory when its authorized functionality exists. The earlier full sitemap/schema and flow tests below remain proposed, not Phase 2 deliverables.

## Stack decision

Use a single Next.js application with managed Supabase services. A separate Express server, microservices, GraphQL gateway or custom authentication service is unnecessary for the proposed core.

The Phase 2 implementation summary above and README are the current installation record. The table retains the broader product decisions; installed SDKs do not imply live services or completed features.

| Technology | Decision | Purpose / conditions |
| --- | --- | --- |
| Next.js App Router + React | Installed Phase 2 core | Server-rendered foundation; product detail pages/auth/mutations remain future work |
| TypeScript | Adopt, strict mode | Explicit domain types and server/client contracts |
| Tailwind CSS | Adopt current compatible stable major | Design tokens and responsive styling; no obsolete configuration copied from older tutorials |
| shadcn/ui | Selective adoption | Accessible dialog, field, menu and other primitives; customize styling and audit behavior |
| Three.js + React Three Fiber | Approved for meaningful immersive experiences | Begin with one signature experience; add further valuable interactions with lazy client modules and equivalent HTML |
| Drei | Select only needed helpers | Avoid importing broad helper collections or unnecessary assets |
| Motion | Approved primary UI animation library | Micro-interactions and component transitions; use `motion/react` consistently |
| GSAP + ScrollTrigger | Retain as planned animation options | Cinematic scroll-based storytelling where the storyboard justifies it; avoid conflicting animation ownership |
| Lenis | Decision deferred to animation implementation | Begin with native scrolling; evaluate necessity, input behavior and accessibility then |
| Supabase PostgreSQL + Auth | Adopt for durable core | User identity, saved choices, registrations and enquiries with RLS |
| Supabase Storage | Conditional | Only if approved uploads/assets need it; no participant uploads initially |
| Next.js Route Handlers | Adopt for mutations/integrations | Server validation, auth, idempotency and consistent responses |
| Zod or equivalent small schema validator | Recommend | Runtime input validation; choose one approach |
| Playwright + axe integration | Adopt in implementation | Behavioral browser tests and automated accessibility checks |
| Vitest | Conditional dev dependency | Useful for ranking/validation logic; avoid tests that merely repeat implementation |
| ESLint + TypeScript checks | Adopt | Explicit scripts for lint and type checking alongside production build |
| Git/GitHub + Vercel | Git planning push authorized conditionally; website deployment remains future work | Private repository, verified Poojaa identity and configured `main` remote required; CI/hosting after implementation authorization |
| LLM / vector search | Defer until core website experience is complete | Rules-based Navigator first; no AI service needed for the core |

Primary references reviewed: [Next.js setup](https://nextjs.org/docs/app/getting-started/installation), [Tailwind Next.js integration](https://tailwindcss.com/docs/installation/framework-guides/nextjs), [shadcn Next.js integration](https://ui.shadcn.com/docs/installation/next), [Motion React](https://motion.dev/docs/react), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).

## Compatibility gate before installation

- Use the then-current supported stable Next.js release, matching React/ReactDOM pair, and a supported Node LTS version available on the chosen Vercel runtime. The retrieved Next.js guide lists Node 20.9 as its minimum; a minimum is not a recommendation to use an old runtime.
- React Three Fiber's documented pairing is Fiber 9 with React 19, Fiber 8 with React 18. Match the chosen React major and confirm Drei/Three peer ranges rather than upgrading independently. [Fiber installation](https://r3f.docs.pmnd.rs/getting-started/installation)
- Check stable package metadata, engine requirements, peer ranges, security notices and current licenses on installation/upgrades. Pin resolved versions in one lockfile. Phase 2 build/type/smoke checks passed for the foundation; immersive and live-service integration tests remain unexecuted.
- Confirm a production build, hydration, lazy scene loading, Auth callback/session refresh and a WebGL-failure fallback in a small vertical slice before adding visual complexity.
- Use npm for the Windows handoff; `npm.cmd` commands are documented. Installation is now authorized for Phase 2 only within the approved dependency scope; no force/legacy-peer-deps bypass is permitted.

## Runtime boundaries

```text
Browser
  semantic pages / forms / lazy immersive client modules
       | HTTPS
Next.js on Vercel
  Server Components: public data and private Passport rendering
  Route Handlers: authenticated mutations and validated enquiries
       | Supabase SDK with user session / least privilege
Supabase
  Auth + PostgreSQL constraints + Row Level Security
       | optional later integration
  Transactional email / approved external application links
```

Public content can be statically rendered or revalidated. Passport, auth callback and user-specific API responses must not enter shared caches. Keep immersive modules client-only and lazy; do not import browser/WebGL globals into Server Components. Return useful page content and an appropriate semantic fallback before loading a scene. Start with one signature experience; this is a delivery sequence, not a site-wide cap. Additional interactions need clear visitor value and independent mobile/accessibility/performance review. Avoid loading every scene on every route or running simultaneous offscreen canvases.

Route protection is not enough: each handler verifies identity and resource ownership. Validate auth using server-side verified claims or the appropriate server-confirmed user API, not a client-supplied user ID or an unverified session object. Use current cookie-based SSR integration and safe session refresh; follow the selected Next.js version's middleware/proxy conventions. [Supabase SSR guidance](https://supabase.com/docs/guides/auth/server-side/nextjs)

## Proposed domain and database model

This is a schema plan, not a migration. Use UUID primary keys, foreign keys, constrained states, UTC timestamps and indexes on ownership and lookup fields. Preserve IANA event timezones for display.

| Entity | Key fields and constraints |
| --- | --- |
| `profiles` | `user_id` linked to Auth; display name; optional audience/preferences; timestamps; no public member directory by default |
| `communities` | Unique slug; approved content fields; goal tags; owner reference; review date; draft/published/archived state |
| `events` | Unique slug; optional community FK; start/end/timezone; registration deadline; venue/format; cost note; capacity; open/closed/cancelled state |
| `saved_items` | Owner FK plus exactly one community/event target; unique owner/target; enforce target integrity |
| `registrations` | Owner FK; event FK; pending/confirmed/waitlisted/cancelled status; timestamps; unique user/event |
| `enquiries` | Institution/company/general category; limited contact fields; message; consent/policy version; reference; processing status |
| `activity_records` | Optional later: owner, event, evidence/source and approved attendance status; not required for saved-plan Passport |
| `content_provenance` | Content/asset reference, source URL or permission record, reviewer, approval and review dates |

Store a cancelled registration as a status transition rather than a duplicate row; a re-registration updates the same user/event record under the same capacity rules. Do not create points, payments, certificates, psychological profiles or financial entitlements for the core.

## Authorization and persistence

Proposed policy matrix; it must be implemented and tested before release:

| Resource | Anonymous | Signed-in participant | Trusted content operator |
| --- | --- | --- | --- |
| Published communities/events | Read published fields | Same | Create/update via restricted operational access |
| Drafts/private joining instructions | None | Only authorized joining instructions for own accepted event | Restricted access |
| Profile/saved items | None | Read/write own allowed fields | No broad browsing requirement for core |
| Registrations | None | Read own; request valid transitions through server path | Review as needed, with restricted role |
| Enquiries | Submit via validated handler only | Same; no public listing | Read/process leads |

Enable RLS for every exposed table. User identity comes from the session; users cannot select arbitrary owners or change roles. Protect sensitive columns through grants or narrow database functions as needed. Publish only safe projections; draft or private data cannot be hidden solely in React. [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)

For finite-capacity events, perform seat allocation in one database transaction/function with locking or equivalent atomic logic. A unique user/event constraint prevents duplicates; a conditional capacity transition prevents overselling. Prevent users from writing `confirmed` directly. If approval is manual, show pending and do not deduct or promise a seat incorrectly. Use an outbox/idempotent delivery process only if notification email is added; email failure must not undo a stored registration.

## Planned API contracts

| Handler | Input | Result / failure behavior |
| --- | --- | --- |
| `POST /api/registrations` | Event ID + idempotency token | Verified session required; persisted reference/status; handle duplicate, closed, full and invalid event |
| `PATCH /api/registrations/[id]` | Allowed transition such as cancel | Ownership and policy checked; conflict for disallowed transition |
| `PUT/DELETE /api/saved-items` | Valid target ID/type | Idempotent own-item change; no arbitrary owner parameter |
| `PATCH /api/profile` | Allowed name/preferences fields | Own profile only; reject role or protected-field changes |
| `POST /api/enquiries` | Category, contact, organization if relevant, message and policy acknowledgement | Server validation; rate limit; store then return opaque reference; generic safe errors |
| `GET /auth/callback` | Provider callback parameters | Exchange session, validate return destination against local allowlist, restore intended action |

Use an appropriate 2xx response only after the relevant database operation succeeds; distinguish unauthenticated, forbidden, validation, conflict, rate-limit and service-unavailable outcomes. Do not expose stack traces, database internals or user-existence details. Bind idempotency to user/action; never treat a client token as authorization.

## Growth Navigator

Core recommendation logic uses approved goal tags, availability and format. Filter hard constraints first, rank remaining matches with documented weights, apply a stable tie-break and show plain-language reasons. Show an honest no-match state and allow relaxed filters; never fabricate a match. Do not output pseudo-scientific confidence or inferred personality scores.

Anonymous preferences may stay in memory/local storage with a reset; save to a private profile only on request. Do not send contact details or sensitive wellbeing text to an AI provider. Only after the core website experience is complete may a later optional LLM explain retrieved published choices, with provider disclosure, input minimization, quotas, prompt-injection defenses and a deterministic fallback. It must not invent events or make registration decisions.

## Verified content and demonstration boundaries

Prefer verified InteractUp content wherever available and retain source/review metadata. Do not fabricate partnerships, testimonials, statistics or actual registration confirmations. Use explicitly labeled demo fixtures only for unavailable or unapproved real information. Keep demo records/environment distinguishable from real operational data; confirmation copy must say a demo submission was saved, not that InteractUp accepted or confirmed participation. Real registration requires an authorized operational integration or owner-approved system and persisted truthful status.

## Security, privacy and operating plan

- Browser configuration contains only the intended public Supabase project URL and publishable key; never expose secret/service-role credentials. Use user-scoped access and RLS by default.
- Enquiries can use a narrowly scoped server path; if a privileged key is needed, isolate it server-side, validate fields, apply shared rate limiting and do not reuse it for ordinary user requests. In-memory per-process rate limiting alone is insufficient on serverless hosting.
- Use safe-origin checks/CSRF protection for cookie-authenticated writes, explicit content types and strict server validation. Avoid broad CORS. Render untrusted text safely; no arbitrary HTML or unchecked outbound URL.
- Define CSP with tested allowances for images, fonts and the scene; constrain embeds and external links. Do not copy a policy without checking real integrations.
- Collect minimal contact data, no recording or participant uploads initially. Never log session tokens, full enquiry bodies or personal data in client analytics.
- Before collecting real data, approve privacy/retention/deletion rules, contact owner and any age/guardian requirements. This plan does not certify legal compliance. Suggested starting retention for unconverted enquiries: review/delete after 90 days, subject to owner approval.
- Keep preview environments synthetic and isolated from production data. Use minimal structured error logs and request references. Document restore/export and rollback procedures before a public launch.

## Proposed folder structure

This is the broader future architecture. Phase 2 materializes only the implemented boundaries listed above; business-feature routes, data models and empty asset folders remain deferred.

```text
InteractUp-Universe/
  AGENTS.md
  docs/                         # current planning; future validation and handoff
  public/
    images/                     # approved optimized assets
    models/                     # optimized immersive assets if needed
  src/
    app/
      (public)/                 # home, explore, communities, events, audiences, policies
      (account)/passport/
      sign-in/
      auth/callback/
      api/                      # thin validated request boundaries
      layout.tsx
      globals.css
    components/
      ui/                       # adapted shared primitives
      layout/                   # header, footer, page shells
    features/
      discovery/                # filters, list, optional constellation
      navigator/                # rules and explanations
      events/                   # details and registration flow
      passport/                 # own saved items/status
      enquiries/                # institutional/company/general forms
    lib/
      supabase/                 # browser/server helpers; privileged module isolated
      validation/
      security/
      content/
    types/                      # generated database and shared domain types
  supabase/
    migrations/
    seed/                       # clearly synthetic fixtures
  tests/
    unit/
    integration/                # constraints and RLS
    e2e/
  .github/workflows/            # future implementation checks
```

Keep business logic out of route files and shared UI; avoid a generic dumping-ground utilities folder. Start with this single application rather than a monorepo. Avoid unnecessary admin features for Round 1; add an admin feature folder only if a specific operational need and scope are later approved.

## External services and prerequisites

| Dependency | Owner action needed later | Fallback / constraint |
| --- | --- | --- |
| Supabase project | User-owned account/project, region, Auth URL allowlists, credentials supplied privately | Do not claim persistent registration if unavailable; explicitly label a nonpersistent demo |
| Auth email | Configure production-capable email delivery/SMTP and test link expiry/redirects | Provider development defaults are not a production delivery guarantee |
| Vercel project | Authorized repository connection, compatible runtime and environment variables | Preview only until publication authorization; verify plan quotas at setup |
| GitHub repository | Poojaa-owned/approved private remote; configured author and committer identity; no global configuration changes | Git initialized on `main`; supplied `poojaaxx/InteractUp-Universe` origin verified private; local Pooja identity configured. Initial commit/push verification is reported after execution. See AI usage log. |
| Form abuse protection | Shared rate-limit store/provider or equivalent durable mechanism | Add challenge service only if abuse warrants it; accessible alternative required |
| Content/assets | Approved roster, current offers, logo/photo licenses and contact destination | Typography/abstract design plus clearly labeled demo data if approved |
| Google Drive / recording / Word export | Final submission destination and permissions; future document/video tooling | Plan only; no upload or sharing performed |
| Optional AI/email integrations | Provider selection, credentials, quotas, cost and privacy review | Rules-based Navigator; stored confirmation without notification email |

No paid-service commitment or free-tier guarantee is made. Recheck costs, quotas, inactivity behavior and deployment limits before provisioning. [Vercel Next.js reference](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Phase 4B implemented architecture

The complete homepage now wraps the preserved Hero and server-composed `HomepageSections` in one main landmark, with `SiteFooter` outside it. Domain code is split into `features/discovery/` (typed public references, editorial audiences/tags, shared preference store and interactive islands), `features/practice/` (near-viewport dynamic controls and monotonic timer) and `features/passport/` (illustrative steps versus independent local completion marker). `useGoal` delegates to the same validated preference store as `useAudience`; URL values take priority over local preferences. No service credential or live Supabase factory is invoked.

Motion mini is imported near the relevant panel; stable HTML remains present during enhancement. GSAP/ScrollTrigger is separately imported when the below-hero narrative enters an eligible non-reduced desktop viewport, with context/observer cleanup and no scroll hijacking. Practice loads on approach; static source summaries and all section headings are server-rendered. One existing deferred WebGL renderer, unchanged scene geometry/DPR/demand lifecycle; the ecosystem is HTML/SVG. No package or lockfile change. Native anchor/details/select/radio controls supply the full task interface. No authentication, backend, registration, delivery or dedicated product pages are included. [Current verification](PHASE_4B_VERIFICATION.md).

## Phase 4B.2 journey refinement

The shared preference snapshot now includes `goal`, `audience`, explicit `filter` and optional `initiative`. An explicit interaction updates this snapshot and a browser history entry. A URL containing any journey field defines a complete shareable snapshot: valid values apply; missing/invalid fields use defaults rather than another visitor's stored state. Without journey URL fields, validated browser-local state resumes; unavailable storage falls back to visit memory. Explicit filters survive goal changes. Filter/audience changes clear an old entity selection; selecting an entity does not silently change goal, audience or filter. Back/Forward subscriptions read the current URL.

An explicitly selected initiative is pinned first with open details; if outside filters, it is clearly separated from matching results and excluded from the matching count. Related records are prioritized deterministically by shared editorial goals. Clear-selected and browse-all controls broaden discovery explicitly. Related-node activation focuses its stable node control rather than a disappearing related button.

Inline wayfinding and closing actions derive from the same state. Organization visitors receive direct programme/contact pathways; other visitors can jump to practice without traversing the catalogue. Prompt suggestions map deterministically to goals; manual choice is preserved. Timer completion stores only validated goal/audience/initiative/prompt context alongside the existing local demonstration marker. This is browser-local activity, not authenticated progress or an Intelligent Growth Navigator. Motion/GSAP ownership, static/reduced-motion support and the sole deferred WebGL scene are preserved. See [Phase 4B.2 verification](PHASE_4B2_VERIFICATION.md).

## Phase 5 implemented discovery architecture

`/constellation` is the approved canonical dedicated discovery route, superseding the earlier proposed `/explore` pathname. No duplicate placeholder route was added. The server page parses known query state for source-rendered initial content and metadata; a feature-local client experience manages interactions. The shared typed catalogue includes provenance, participation, editorial categories/keywords and explicit unverified availability; [catalogue rules](INITIATIVE_CATALOGUE.md) define the seven actual goal-based relationships.

A hybrid SVG/HTML woven landscape was selected after three composition studies. It adds no WebGL canvas or scene runtime. Named DOM controls, deterministic ribbon geometry and a fully styled directory share one result/selection model. Mobile defaults to the directory; an explicit Immersive choice opens a lightweight layout with its own corresponding path endpoints. Motion mini owns only the finite entrance/panel transforms; CSS owns selection/color emphasis. Homepage GSAP/Fiber ownership remains unchanged. No physics, force layout, postprocessing, continuous RAF loop or new dependency.

Shared goal/audience/filter/initiative values retain the Phase 4B.2 contract. Route fields `q`, `type` and `view` are validated separately; duplicate/invalid values default safely. Search replaces the current history entry; discrete choices create entries. Complete shared URLs override local preferences; unparameterized visits resume validated local choices. Search is bounded to 80 characters and matches names, descriptions/categories and editorial keywords, with all words required. Active filter clearing restores focus to a stable input/select. Selected records outside filters are labeled separately; graph/directory counts remain actual matching counts.

Context links carry query state between routes without prefetching visualization code into the homepage. Global navigation and a secondary homepage ecosystem action reach the route; the approved original handoff remains intact. Route-level hash focus waits for destination DOM and mobile-dialog cleanup. Existing practice and local Passport are reused, with no exploration achievement or live service claim. [Measured results and limits](PHASE_5_VERIFICATION.md).

## Phase 6 audience architecture

`src/app/for/[audience]/page.tsx` validates one of six canonical slugs, generates appropriate metadata and passes only its selected typed definition to the client experience. Unknown slugs return 404. `features/audiences/` owns original artwork, editorial definitions and the shared experience; the homepage imports only a tiny audience-to-route map, not all guide content. Route CSS is separate. No dependencies or renderer changes.

Guides reuse `matchingInitiatives`, `recommendationReason`, the validated Constellation snapshot, context links and the existing practice/local marker store. Page audience is used for editorial matching; manual shared audience is shown separately and is not overwritten on route entry. Explicit filters/search remain hard constraints. A labeled audience discovery link carries a deliberate audience change, while generic navigation preserves manual state. Student/educational/company/founder stages use validated URL `step` state; professional/community objectives derive from shared goal and update it explicitly. Stage choice creates no activity/achievement. Founder reflection is React page memory only, reset by route key on leaving and by reload, never local storage, URL or network.

First two matching references are visible; additional references use native disclosure. All are in semantic source HTML. Shared preference reset does not erase the existing separate demo milestone; that store has its own explicit clear action. Context links disable prefetch. Existing homepage quick buttons are retained alongside labeled full-guide links to preserve old behavior and regression assertions. [Measurements, tests and boundaries](PHASE_6_VERIFICATION.md).

## Phase 7 Growth Passport and Navigator

`features/growth/` owns typed local records, bounded validation, centralized writes/subscriptions, milestone evaluation, shared recommendation extension, journey evaluation and route UI. `/passport` serves an empty public shell and hydrates private browser state only on the client; `/navigator` source-renders validated public query preferences. Their UI/style modules are route-specific. Only thin local storage/actions and save controls integrate with existing routes. No new dependency or canvas.

Storage key `interactup.growth.v1` contains version 1, a legacy-import flag, up to 500 typed events, unique known catalogue IDs with save dates, up to 20 reflections (1,000 characters), and one saved plan snapshot with reversible self-reports. Milestones use stable definition IDs and are derived, not a second incompatible ledger. Both explicit preference update paths call one tracking entry point. Hydration, route viewing and preference restoration do not record achievements. A unique timer-session ID prevents duplicate completion events; reset/abandon never records a completion. Existing demo keys remain compatible and their historical marker migrates once with unknown original date preserved honestly.

Matching reuses Constellation hard filters and primary goal order, then interest overlap, saved intent and prior review for explained ties. Saved plan state is evaluated against actual matching review/timer/reflection events plus labeled reversible reports. Goal changes do not mutate saved context. `write` is the local persistence boundary for a later authenticated repository adapter. Browser storage failure falls back to tab memory with visible disclosure. Unsupported versions are preserved and writes blocked until deliberate reset; invalid known-schema records/IDs are ignored safely. Privacy/reset, exact event rules and limitations are in [Phase 7 verification](PHASE_7_VERIFICATION.md).

Future backend requirements: verified authentication/session refresh, owner-scoped tables/RLS, server validation and idempotency for client-generated IDs, explicit consent and preview before associating local data with an account, provenance/date preservation, conflict/merge rules, retention/deletion and private-cache controls. No automatic import of private notes, trusted skill claims or real participation statuses. Test cross-account access and duplicate/concurrent mutations before enabling synchronization. None of these services are implemented here.


## Phase 8A account-backed preparation

The existing Next/Supabase packages are retained. Server Actions implement email/password access and recovery; PKCE and one-time-hash handlers validate local redirects. A narrowly scoped proxy refreshes cookie sessions, while each private API operation independently validates Auth `getUser()`. Public discovery remains server/cache friendly and anonymous; a small mode channel plus configured-only deferred fetch adapter connects existing growth actions. The Supabase SDK remains server-side for this integration. No service-role key or client-auth flag authorizes writes.

Four owner-scoped tables hold profiles, an atomic revisioned growth/preferences document, prototype requests and internal request-limit counters. Derived milestones/catalogue descriptions are not duplicated. Strict server/SQL validation, RLS, revoked direct writes, fixed-owner RPCs, revision/name conflict checks and account-switch consistency guards form the prepared boundaries. Guest local keys remain separate. Import is explicit, notes require separate consent and unselected note text/plan are excluded from the payload. Failed saves retain only tab work; export/discard is explicit. No blanket last-write-wins or durable offline cache.

[Schema](DATABASE_SCHEMA.md), [security/privacy](SECURITY_AND_PRIVACY.md), [configuration/live-test gate](SUPABASE_SETUP.md) and [executed preparation checks](PHASE_8_VERIFICATION.md) describe exact rules. Account/request interfaces are implemented but real authentication, email, migrations, persistence and two-account isolation remain unverified because external configuration is unavailable.
