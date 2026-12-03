# InteractUp Universe

A competition redesign project for InteractUp. Phase 2 establishes the frontend foundation only. The current page is a temporary development screen, not the final homepage, visual identity or a functioning community platform.

## Prerequisites and installation

Use Node.js **24.14.0** (see `.nvmrc`) and npm **11.9.0**. Run these commands in this repository's root, not in a nested app folder. On Windows PowerShell, use `npm.cmd` if execution policy blocks `npm.ps1`.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). Stop the server with Ctrl+C. All services are optional for the foundation screen; no credentials or Supabase project are required.

## Installed stack

Exact direct versions are pinned in `package.json`; resolved transitive versions are recorded in `package-lock.json`.

| Area | Packages and versions | Purpose |
| --- | --- | --- |
| Application | Next.js 16.5.0; React/ReactDOM 19.3.1 | App Router, Server Components and routing |
| Language | TypeScript 6.0.3 | Strict types; selected within Next ESLint's supported range |
| Styling | Tailwind CSS / PostCSS adapter 4.3.5 | Utility styling; no final design tokens selected |
| Lint | ESLint 9.39.5; eslint-config-next 16.5.0 | Compatible lint rules; ESLint 10 excluded because React lint plugin does not support it |
| Immersive | Three.js 0.187.0; Fiber 9.8.2; Drei 10.7.9 | Installed for later meaningful client-side scenes; none rendered now |
| Animation | Motion 14.14.0; GSAP 3.15.1 | Later component transitions and ScrollTrigger storytelling |
| Backend boundary | Supabase JS 2.120.0; SSR 0.12.7; Zod 4.6.7 | Optional client factories and configuration validation |
| UI utilities | Lucide React 1.86.0; clsx 2.1.1; tailwind-merge 3.7.3 | Icons for later UI and reusable class merging |
| Tests | Playwright Test 1.65.2 | Desktop/mobile Chromium smoke, keyboard behavior and console checks |
| Boundary marker | server-only 0.0.1 | Prevent importing server Supabase helpers into client code |
| Types | Node 24.19.4; React 19.3.3; ReactDOM 19.3.0; Three 0.187.0 | Types aligned with the selected runtime/library majors |

No Lenis, LLM SDK, shadcn generator, broad UI framework or separate API server is installed. Three/animation packages are not imported by the temporary page and do not enter its client bundle merely because they are installed.

## Environment configuration

No environment file is needed to run the app. If preparing a future integration, copy `.env.example` to `.env.local` and later set both:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

These are public browser configuration values. Never use a service-role/secret key here. Both blank means disabled; partially configured or invalid values produce a clear configuration error only when a Supabase factory is invoked. No client is constructed or request made at module import or by the temporary screen.

Supabase helpers return `null` when disabled, so future callers must explicitly handle missing configuration. They are not an authentication implementation. The server helper's cookie writes require a Route Handler or Server Action context; session refresh in Server Components requires the future approved auth/proxy integration. Do not assume these factories authorize access or enforce database policies. No schema, RLS rules, live credentials or generated database types exist yet.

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

The GitHub Actions workflow runs `npm ci`, lint, typecheck and production build on pushes to `main` and pull requests. Local results and limitations are recorded in [Phase 2 verification](docs/PHASE_2_VERIFICATION.md); a locally passing check does not establish that hosted CI ran.

## Current structure

```text
.github/workflows/quality.yml
docs/                         planning, architecture and verification records
src/
  app/                        root layout, temporary route and global CSS
  components/layout/          temporary semantic development shell
  lib/
    utils.ts                  class merging
    supabase/                 optional config, browser and server factories
tests/e2e/                    foundation smoke tests
```

Future navigation, UI primitives, homepage sections, animation utilities, hooks, feature modules, content/types and public asset directories have an explicit placement plan in [TECH_ARCHITECTURE.md](docs/TECH_ARCHITECTURE.md). Create them with their first real use instead of empty scaffolding or fake implementations. No published community data or demo opportunity fixtures have been introduced.

## Scope and next phase

The foundation uses semantic HTML, a keyboard skip link, neutral system typography and no external fonts/assets. It has no canvas, animation loop or network-service dependency. Development metadata is marked `noindex, nofollow`; review that policy before an authorized public launch.

Phase 3 now defines a design proposal only; the Phase 2 application remains unchanged. Review [creative direction](docs/DESIGN_DIRECTION.md), [design system](docs/DESIGN_SYSTEM.md), [homepage blueprint](docs/HOMEPAGE_BLUEPRINT.md), [interaction storyboard](docs/INTERACTION_STORYBOARD.md), [content/asset plan](docs/CONTENT_ASSET_PLAN.md) and [wireframes](docs/WIREFRAMES.md). Creative approval is required before implementing the final homepage or immersive features. Future scenes must be lazy client boundaries with meaningful HTML alternatives, reduced-motion behavior, touch support and measured budgets. Refer to [AGENTS.md](AGENTS.md), the [blueprint](docs/PROJECT_BLUEPRINT.md) and [AI usage log](docs/AI_USAGE_LOG.md).

The previously pending Phase 2 [GitHub Actions quality run](https://github.com/poojaaxx/InteractUp-Universe/actions/runs/47036464570) was subsequently verified completed/success during Phase 3. This does not assert that future design implementation passes those checks.
