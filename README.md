# InteractUp Universe

Live restricted guest demonstration: **https://interact-up-universe.vercel.app** on Vercel Hobby, Production/main. Hosted verification is authorized by **Poojaa** on 6 December 2026. Public hosting omits both Supabase variables; the existing authenticated integration stays private/local. See [deployment status](docs/PHASE_10_DEPLOYMENT_VERIFICATION.md) and [step-by-step dashboard runbook](docs/PRODUCTION_DEPLOYMENT_CHECKLIST.md#phase-10a-restricted-free-release-runbook). The separate Phase 11B.1 refined walkthrough is produced locally; see [video refinement and verification](docs/PHASE_11B_1_VIDEO_REFINEMENT.md). Final Word, media upload/sharing and organizer submission remain deferred; earlier phase notes below are historical.

Phase 10B technical verification is complete for the restricted guest demonstration. Verified application release **4d9edb0709cfd1d26358025067dfd8c36ef7e917** resolves WebKit utility-prefetch errors and the Communities canonical. Local regressions: 217 passed/one intentional skip plus 18 unit contracts; focused hosted regressions: 29 passed/one intentional skip. All 285 hosted Chromium/Firefox/Playwright WebKit route-width views passed without overflow or browser errors. Poojaa confirmed physical Windows/Chrome guest workflows and Vercel Ready/Production/main for that release. Physical mobile and actual Safari remain untested. Fresh-context hosted interactive median LCP was 624 ms; a constrained sample was 2,516 ms, with 7,127 ms scene readiness. Earlier slow-DNS results and sample variability remain in the [full verification report](docs/PHASE_10_DEPLOYMENT_VERIFICATION.md); these are synthetic observations, not field guarantees. Final submission materials remain deferred.

Project owner and author: **Poojaa**. Historical Git identities are explained in [the name-correction record](docs/AUTHOR_NAME_CORRECTION.md).

A competition redesign project for InteractUp. Phase 5 adds the Community Constellation: a woven SVG/HTML landscape and accessible directory at `/constellation`, with shared source-linked initiatives, search/filters, contextual details and continued homepage journeys. The approved Living Weave homepage, optional practice and local Passport demo remain. This is an independent redesign preview, not the official platform or a registration service. The following phase notes describe the progression; Phase 8B records backend verification and Phase 9 records current audit results. Deployment remains deferred.

Phase 6 adds six connected participation guides: [students](http://127.0.0.1:3000/for/students), [professionals](http://127.0.0.1:3000/for/professionals), [institutions](http://127.0.0.1:3000/for/institutions), [companies](http://127.0.0.1:3000/for/companies), [communities](http://127.0.0.1:3000/for/communities) and [founders](http://127.0.0.1:3000/for/founders). Shared preferences, source-linked discovery and existing local practice/progress remain connected. No live submissions or deployment. [Phase 6 verification](docs/PHASE_6_VERIFICATION.md); Phases 1-6 are approved.

Phase 7 adds the [browser-local Growth Passport](http://127.0.0.1:3000/passport) and [deterministic Growth Navigator](http://127.0.0.1:3000/navigator): actual local actions, explained editorial plans, saved opportunities and explicitly saved local reflections. No account, backend sync, AI, real participation delivery or deployment. [Phase 7 verification](docs/PHASE_7_VERIFICATION.md). Phases 1-7 are approved; earlier phase notes remain historical.

Phase 8B connects the owner-configured development Supabase project for authentication, account-owned growth storage, explicit local import and prototype participation/institution/company requests. Live checks, owner-confirmed genuine signup email/confirmation, owner-confirmed recovery, and independently verified natural session expiry/refresh are in [Phase 8 verification](docs/PHASE_8_VERIFICATION.md). Guest discovery remains available without credentials. See [setup](docs/SUPABASE_SETUP.md), [schema](docs/DATABASE_SCHEMA.md) and [security/privacy](docs/SECURITY_AND_PRIVACY.md). No Phase 9 or deployment.

Phase 9 refines global account access, storage-mode readiness, truthful feature copy and production metadata/security preparation while preserving the approved design. See [final audit](docs/PHASE_9_FINAL_AUDIT.md), [deployment checklist](docs/PRODUCTION_DEPLOYMENT_CHECKLIST.md), [judge journey](docs/COMPETITION_DEMO_SCRIPT.md) and [submission checklist](docs/SUBMISSION_CHECKLIST.md). Public signup for arbitrary recipients and deployment are not certified or performed.

## Prerequisites and installation

Use Node.js **24.14.0** (see `.nvmrc`) and npm **11.9.0**. Run these commands in this repository's root, not in a nested app folder. On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the homepage](http://localhost:3000) or [Community Constellation](http://localhost:3000/constellation). Stop the server with Ctrl+C. No credentials or Supabase project are required. Discovery uses shared source-linked content and browser-local state. See [Phase 5 verification](docs/PHASE_5_VERIFICATION.md) and [catalogue provenance](docs/INITIATIVE_CATALOGUE.md).

## Installed stack

Exact direct versions are pinned in `package.json`; resolved transitive versions are recorded in `package-lock.json`.

| Area | Packages and versions | Purpose |
| --- | --- | --- |
| Application | Next.js 16.5.0; React/ReactDOM 19.3.1 | App Router, Server Components and routing |
| Language | TypeScript 6.0.3 | Strict types; selected within Next ESLint's supported range |
| Styling | Tailwind CSS / PostCSS adapter 4.3.5 | Approved semantic colors/type/spacing and responsive component styles |
| Lint | ESLint 9.39.5; eslint-config-next 16.5.0 | Compatible lint rules; ESLint 10 excluded because React lint plugin does not support it |
| Immersive | Three.js 0.187.0; Fiber 9.8.2; Drei 10.7.9 | Lazy, procedural Living Weave; selective Drei orthographic camera import |
| Animation | Motion 14.14.0; GSAP 3.15.1 | Deferred Motion mini panels/landscape entrance, separate homepage GSAP reveals/paths; Fiber owns the hero |
| Backend boundary | Supabase JS 2.120.0; SSR 0.12.7; Zod 4.6.7 | Optional client factories and configuration validation |
| UI utilities | Lucide React 1.86.0; clsx 2.1.1; tailwind-merge 3.7.3 | Icons for later UI and reusable class merging |
| Tests | Playwright Test 1.65.2 | Desktop/mobile Chromium smoke, keyboard behavior and console checks |
| Boundary marker | server-only 0.0.1 | Prevent importing server Supabase helpers into client code |
| Types | Node 24.19.4; React 19.3.3; ReactDOM 19.3.0; Three 0.187.0 | Types aligned with the selected runtime/library majors |

No new dependencies were introduced in Phase 4A. No Lenis, LLM SDK, shadcn generator, broad UI framework or separate API server is installed. The renderer is dynamically imported on eligible visible desktop views; Motion/GSAP are not imported merely to animate simple CSS feedback. Fonts are self-hosted Manrope/Source Sans 3 Latin WOFF2 subsets (53,404 bytes total), with OFL licenses in `src/assets/fonts/`.

## Environment configuration

Guest exploration runs without credentials. The existing private local integration uses the three blank configuration fields documented in .env.example; real values belong only in ignored .env.local. Preserve that file rather than overwriting it. Account authentication, consented import, owner persistence and prototype requests were verified in [Phase 8](docs/PHASE_8_VERIFICATION.md); these are prototype storage workflows, not official registration or external enquiry delivery.

The selected public Vercel guest release must omit BOTH NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in hosted environments. Set Production SITE_URL to the actual assigned approved HTTPS origin after Vercel assigns it. Do not guess a hostname or upload local/test environment files. The server rejects Vercel configuration with missing/local/non-HTTPS SITE_URL; local credential-free use still defaults to http://127.0.0.1:3000.

Local authenticated testing retains the existing project URL/publishable key and exact local SITE_URL. Supabase new signups are now disabled; existing users, email confirmation, password requirements and RLS remain. No service-role key, database password, synthetic user password or SMTP secret belongs in frontend/Vercel configuration. Partial Supabase configuration fails validation. Public guest hosting needs no new Supabase redirect URLs; preserve the existing local allowlist. See [exact environment scopes and dashboard steps](docs/PRODUCTION_DEPLOYMENT_CHECKLIST.md#phase-10a-restricted-free-release-runbook).

## Quality commands

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npx.cmd playwright install chromium
npm.cmd run test:e2e
```

`typecheck` runs Next's route type generator before strict TypeScript checking, so a clean checkout does not need a previous build. Playwright starts its own **production** server at `http://127.0.0.1:3100`; build first and keep that port free. It uses explicitly blank Supabase configuration. Run `npm.cmd run test:e2e:ui` for interactive debugging.

For production-mode manual review:

```powershell
npm.cmd run build
npm.cmd run start
```

The GitHub Actions workflow runs `npm ci`, lint, typecheck and production build on pushes to `main` and pull requests. Current local results, screenshots and production measurement conditions are recorded in [Phase 4A verification](docs/PHASE_4A_VERIFICATION.md); a locally passing check does not establish that hosted CI ran. Tests cover goal/URL state, keyboard interaction, honest future-destination dialogs, mobile menu focus, all requested widths, reduced motion, unavailable WebGL, renderer quiescence and actual context loss.

For reproducible visual/performance evidence, run the dev server on port 3000 and a separate production server using `npm.cmd run start -- --hostname 127.0.0.1 --port 3100`, then execute `node scripts/review-hero.mjs`. The helper saves ignored screenshots/JSON under `test-results/phase-4a/`; `REVIEW_URL` and `PERFORMANCE_URL` may override loopback URLs. Stop the manual port-3100 server before running Playwright tests, which deliberately refuse to reuse an existing server. Headless Chromium uses SwiftShader here, so GPU timings are not physical-device performance certification.

## Current structure

```text
.github/workflows/quality.yml
docs/                         planning, architecture and verification records
src/
  app/                        root layout, fonts, hero route and semantic CSS tokens
  assets/fonts/               small WOFF2 subsets and their OFL licenses
  components/navigation/      header, audience disclosure, future-destination context
  components/ui/              button variants and accessible modal
  components/three/           lazy scene, original ribbon geometry and camera
  features/home/              hero, goal definitions, responsive artwork and poster
  hooks/                     media-query and URL-backed goal state
  lib/
    utils.ts                  class merging
    supabase/                 optional config, browser and server factories
tests/e2e/                    hero/navigation/goal/fallback regression tests
scripts/review-hero.mjs        local screenshot and production measurement helper
```

Future navigation, UI primitives, homepage sections, animation utilities, hooks, feature modules, content/types and public asset directories have an explicit placement plan in [TECH_ARCHITECTURE.md](docs/TECH_ARCHITECTURE.md). Create them with their first real use instead of empty scaffolding or fake implementations. No published community data or demo opportunity fixtures have been introduced.

## Phase 4A.1 refinement

The open Confluence sculpture replaces the ring-like prototype. Goal selection now changes perspective, color, slight path lift and context; all poses remain available through HTML controls and URL state. Mobile uses three compact goal tiles with a shared selected description, plus a static SVG derived from the same geometry. No additional sections or backend features were added. See [verification and before/after evidence](docs/PHASE_4A1_VERIFICATION.md).

Run `node scripts/prototype-weave.mjs` for the three isolated geometry studies; `node scripts/review-refinement.mjs` captures the current dev hero/goal/fallback screenshots and a short WebM under ignored `tmp/phase-4a1/after/`. Set `REVIEW_OUTPUT` to `tmp/phase-4a1/performance` when running the production measurement helper to keep refinement evidence separate. Stop after Phase 4A.1 for visual review.

## Phase 4B complete homepage

The Confluence hero/renderer is preserved. Continue through six optional audience choices, a labeled HTML/SVG ecosystem, five source-linked initiative references with working goal/audience filters and details, a real 30-second practice timer with pause/resume/reset/untimed reflection, an interactive illustrative Passport with one local demo milestone, editorial human context, institutional/company pathways, a lime closing and complete footer.

`useGoal` and `useAudience` share validated preference logic: valid URL values first, local values second, confidence/everyone defaults last. Preferences and completed timer marker may stay in this browser; they can be cleared independently. Reflection text is not saved/sent. Tags are editorial suggestions, not official eligibility. Programme schedules and availability require confirmation with InteractUp. No microphone, speech score, official certificate, enquiry delivery or authentication is simulated.

Motion's mini entry point loads near the panel that needs its small transform; GSAP/ScrollTrigger loads below the hero on eligible non-reduced desktop views. Practice controls load near approach. No Lenis, new dependency, second canvas or external font/image request. Permission-dependent photographs are replaced by original code-native SVG artwork and an honest editorial invitation.

Run `node scripts/review-homepage.mjs` with the dev server on port 3000 to generate ignored screenshots/section states and an actual walkthrough in `tmp/phase-4b/`. For production measurements, build and start port 3100, set `$env:REVIEW_OUTPUT='tmp/phase-4b/performance'` and `$env:PERFORMANCE_ONLY='1'`, then run `node scripts/review-hero.mjs`. Stop a manual production server before Playwright, which owns port 3100. Historical Phase 4A/4A.1 reports preserve their own results; [PHASE_4B_VERIFICATION.md](docs/PHASE_4B_VERIFICATION.md) is the current record.

Main source additions: `features/discovery/` (typed sources, preferences, audience/network/filter islands and original SVG), `features/practice/` (deferred timer), `features/passport/` (preview and local activity), `home/homepage-sections.tsx`, `home/scroll-narrative.tsx`, `app/homepage.css` and `ui/transition-panel.tsx`. No dedicated product route or server/data migration was added.
## Scope and next phase

The hero uses semantic HTML, native radio controls, a keyboard skip link and self-hosted approved typography. Goal selection updates the associated path, context and `?goal=` URL; confidence is the initial preview choice, not an inferred user profile. Available navigation now reaches functional homepage sections; official information and contact actions are explicit external links. No account, actual event registration, dedicated audience page or live backend is implemented. Published initiative references do not establish current event availability. Development metadata remains `noindex, nofollow`; review that policy before any authorized public launch.

The Phase 3 creative direction and refined Phase 4A.1 hero are approved; the Phase 4B homepage is implemented. Review [creative direction](docs/DESIGN_DIRECTION.md), [design system](docs/DESIGN_SYSTEM.md), [homepage blueprint](docs/HOMEPAGE_BLUEPRINT.md), [interaction storyboard](docs/INTERACTION_STORYBOARD.md), [content/asset plan](docs/CONTENT_ASSET_PLAN.md) and [wireframes](docs/WIREFRAMES.md). Stop for Phase 4B visual and functional review before implementing dedicated product pages or backend features. Refer to [AGENTS.md](AGENTS.md), the [blueprint](docs/PROJECT_BLUEPRINT.md) and [AI usage log](docs/AI_USAGE_LOG.md).

The previously pending Phase 2 [GitHub Actions quality run](https://github.com/poojaaxx/InteractUp-Universe/actions/runs/47036464570) was subsequently verified completed/success during Phase 3. This does not assert that future design implementation passes those checks.
