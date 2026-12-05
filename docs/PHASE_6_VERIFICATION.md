# Phase 6 — Dedicated audience experiences and participation journeys

Name correction: the owner is **Poojaa**. Historical Git identity/configuration excerpts retain their original spelling as evidence; they are not current instructions. See [correction record](AUTHOR_NAME_CORRECTION.md).

Reviewed 5 December 2026, Asia/Kolkata. Starting point: clean `main` at `1c19d9054469f4d96a4b34429bd65a2976dbf87e`. Poojaa approved Phases 1–5 and authorized this phase's six audience guides, local interactions, tests, documentation and normal private push. No Phase 7 or deployment is authorized.

## Delivered routes and visual decisions

| Canonical route | Design and practical interaction |
| --- | --- |
| `/for/students` | Expression ribbon, horizontal Discover/Try/Reflect/Return roadmap, goal choice, existing practice and local Passport |
| `/for/professionals` | Perspective-step artwork, objective rows and ink planner; speaking/exchange/idea selection changes the shared goal and explains matching references |
| `/for/institutions` | Layered learning sheets, ruled programme cycle and credible source context; simulation/debrief/observation/faculty perspective link to official immersion information |
| `/for/companies` | Ink/coral opening and shared-table composition; visitor-interest explorer reveals preparation questions and the published official contact, with no invented company offer |
| `/for/communities` | Offset conversational forms, warm interest choices and source-linked discovery; interests map to the same three development goals |
| `/for/founders` | Open notebook, editorial idea-to-action stages and optional private page-memory reflection; retains the original sitemap's founders pathname |

One shared dynamic App Router route validates the six slugs, returns 404 for unknown slugs and supplies route metadata. The server selects a typed content record; it does not serialize all six definitions to every page. Feature-local client components and a separate stylesheet provide distinct arrangements without another WebGL scene, dependency, force layout or continuous effect. No duplicate aliases or unfinished destinations.

The approved homepage, hero/Confluence renderer and Constellation compositions remain. Integration adds full-guide entrances to the selected homepage audience panel and institution/company articles, and explicit guide links alongside existing quick homepage paths in desktop/mobile navigation. Original quick-path semantics and tests are retained. Guide links show current route state, preserve shared queries and disable prefetch. Breadcrumbs, other-audience links and existing practice/Passport/source actions connect the site.

## Content, provenance and permissions

The [official homepage](https://www.interactup.in/) and [institutional immersion page](https://www.interactup.in/immersion.html) were rechecked on 5 December 2026. The catalogue retains five source references: Fluency chapters, Connect Circle (archive), Mind Nutrients, Startup Launchpad and University Immersion. No new programme was invented from gallery/tools, future mentions or unsupported availability claims. The shared Mind Nutrients record adds editorial community-participant relevance; this changes curation, not official eligibility or the seven shared-goal relationships.

Institutional guidance paraphrases the published learning cycle; it does not assert delivery, guaranteed outcomes, certification, prices, duration or partnerships. Company interests and preparation questions are visitor guidance, not offered services. Student/founder stages, objective choices and original practice prompts are clearly editorial guidance rather than official curriculum. Programme descriptions do not establish current availability; every participation pathway retains that boundary. The external partnership link opens the contact published on the official homepage; no message or enquiry is composed, transmitted or confirmed.

Six original code-native SVG diagrams were created. They depict expression, perspective, learning sheets, a shared table, conversation and a notebook; they are not participant photographs, member profiles or evidence of actual activity. No official image, partner mark, photo, stock/AI person, testimonial, model, texture or media pack was acquired. Existing font/OFL and procedural hero provenance remain unchanged. See [catalogue provenance](INITIATIVE_CATALOGUE.md) and [asset record](CONTENT_ASSET_PLAN.md). Owner content/brand/media approval remains outstanding.

## Personalization and state contract

- A route defines an editorial audience viewing context. Opening it does not overwrite the manually selected/shared audience. The page context and saved choice are labeled separately; browser-local preference is not inferred identity.
- The shared validated snapshot retains goal, audience, explicit filter, selected initiative, search, programme type and view. A supported query defines a complete snapshot; invalid, duplicate and missing route values default. Without supported query values, validated local choices resume. No mandatory onboarding.
- Recommendations call the existing Constellation matching and reason functions with page audience. Search/type/goal filters are hard constraints; direction ranks matches with stable ties. Nothing silently replaces an explicit filter. The selected initiative remains in generic handoffs; selecting a recommendation deliberately chooses that entity.
- Use this page audience is explicit. Links labeled for a specific audience deliberately carry that audience to Constellation, with explanatory copy. Generic Explore with saved choices and return links retain the manual audience. Change/clear controls are available in native disclosure.
- Student/institution/company/founder stage selection uses validated URL `step`; Back/Forward/reload work. Professional/community objectives derive from the shared goal; selecting one explicitly updates it, so the selected objective and guidance stay aligned after cross-route navigation. Discrete choices create history entries; the existing search/history contract is unchanged.
- Clear shared preferences resets the shared preference record rather than erasing actual local practice. The Passport retains its separate explicit Clear demo milestone control. Empty reference results offer explicit filter/search broadening while retaining direction and manual audience.

## Practical journeys and privacy

Students can choose a direction, inspect relevant published references, use the existing optional timed/untimed exercise, reflect and return to the existing local Passport. Professionals select a current objective and inspect reasoned source references; no employment, mentor or recruitment matching. Institutions inspect source-described formats and follow official programme information. Companies prepare a question and follow the official contact, with no preview form or success simulation. Community visitors explore expression/exchange/sharing interests without fake member counts or social edges. Founders inspect editorial stages, practice an explanation and read the published Startup context without investor/funding/incubation/co-founder guarantees.

There is only one speaking timer and one local milestone store. Merely selecting stages or initiatives earns nothing. The founder's optional reflection is bounded to 600 characters, stored only in React page memory and cleared by reload, leaving the keyed route or its Clear reflection action. It is not put in local storage, query parameters, analytics or a network request. Browser Back between local stages retains a draft during that page visit; no durable confidential-idea store is claimed.

## Mobile, accessibility and motion

Mobile removes large decorative art, prioritizes direct action, uses compact roadmap choices, full-width long company options and native disclosure for secondary references/preferences. Only the first two matching references are initially expanded; the remaining actual references stay in semantic HTML and can be opened with keyboard/touch. Detail/status text changes immediately, with no overlay or new focus trap. Stage focus stays on stable pressed buttons; existing cross-route hash focus reaches practice/Passport after rendering. All meaningful controls use native HTML and labels, and selection has text/pressed-state cues.

Existing Motion mini animates finite panel translations; no GSAP/new scroll effect or WebGL was needed. Reduced motion disables panel transforms. No essential content waits for an animation, drag, hover, sound or GPU. Primary text uses existing ink/ivory/violet pairs; dark inset actions use lime focus/links. This is implementation/testing evidence, not complete accessibility certification or a full assistive-technology audit.

All 42 audience/viewport combinations passed overflow checks and used zero canvases. Actual default-state capture heights follow (shared direction may resume within a browser context); expanded disclosures/reflections differ.

| Guide | 390 px height | 1440 px height |
| --- | ---: | ---: |
| students | 3184 | 2521 |
| professionals | 3310 | 2515 |
| institutions | 2833 | 2407 |
| companies | 3009 | 2163 |
| communities | 3426 | 2495 |
| founders | 3568 | 2811 |

## Executed verification

ESLint, strict TypeScript and production build passed. Final production Playwright: **113 passed / one intentional mobile hero WebGL skip**, 114 cases in **2.4 minutes**. All previous 90 cases remain; twelve new audience cases run in both desktop/mobile projects. No existing test file/assertion was changed. New cases cover all six routes/metadata, navigation, handoff, route/manual conflict/application/history, matching/reload, all 18 audience/goal combinations, invalid/empty state, source/contact paths, founder keyboard/history/private draft, original timer/local completion, all 42 viewport combinations, reduced motion and absence of browser errors/external requests. Final captures recorded zero browser errors. Recording uses the real 30-second timer; automated timer tests use Playwright clock.

The initial suite exposed a 320px stage-label overflow, incomplete community-sharing relevance and an accidental replacement of legacy quick navigation. The implementation was corrected without weakening prior test files. Visual review additionally shortened initial lists through native disclosure, gave company labels full-width mobile rows and synchronized planner selection with shared goal. Generated artifacts are ignored; only source helpers/tests/docs are committed.

## Comparable local production performance

Three cold-HTTP-cache loads per route, local production Chromium 1440 x 900/DPR2, no CPU/network throttle. Homepage uses unchanged app-capped approximately 1.5 DPR and SwiftShader. The fresh Phase 5 baseline was recorded before edits.

| Route | Initial JS | Median LCP | Median interaction readiness | CLS |
| --- | ---: | ---: | ---: | ---: |
| students | 167,662 B | 160 ms | 235.8 ms | 0 |
| professionals | 167,662 B | 160 ms | 221.9 ms | 0 |
| institutions | 167,662 B | 156 ms | 223.7 ms | 0 |
| companies | 167,662 B | 140 ms | 205.6 ms | 0 |
| communities | 167,662 B | 180 ms | 215.7 ms | 0 |
| founders | 167,662 B | 156 ms | 213.4 ms | 0 |

Audience JavaScript includes the 3,171 B dynamically imported Motion chunk already loaded near the visible panel in these samples. A later stage selection added **0 B** of further resources. All settled samples recorded zero running animations, zero canvases and zero page errors. This is not a claim that every optional module waits for a click.

| Comparable measurement | Before Phase 6 | After Phase 6 |
| --- | ---: | ---: |
| Homepage initial JS | 170,375 B | 170,850 B (+475 B / 0.28%) |
| Deferred homepage scene | 246,062 B | 246,062 B |
| Homepage median text LCP | 252 ms | 320 ms |
| Homepage median scene readiness | 2,214.3 ms | 1,716.8 ms |
| Homepage CLS range | 0 to 0.0037625 | 0 |
| Constellation initial JS, optional Motion excluded | 165,671 B | 166,404 B (+733 B / 0.44%) |
| Constellation optional Motion | 3,171 B | 3,171 B |
| Constellation median LCP | 192 ms | 216 ms |
| Constellation median readiness | 384.2 ms | 288.5 ms |
| Constellation CLS range | 0 to 0.0015164 | 0 |

Homepage text LCP measured **68 ms slower**, while scene readiness measured **497.5 ms faster**. Constellation LCP increased **24 ms** and readiness decreased **95.7 ms**. These timing changes do not prove a causal improvement or permanent regression fix. Payload increases are small and explicit; guide definitions/UI do not ship in initial homepage chunks. No new dependency, font, model or scene runtime was added. Homepage geometry remains 28,968 counted triangles/six calls including shadows, unchanged capped DPR and stable render count at rest. Constellation retains zero requested frames/running animations at rest. Raw results: `tmp/phase-6/performance-home-{before,after}/`, `performance-constellation-{before,after}/` and `performance-audiences/`.


The prior Phase 5 report observed median readiness 2,117.9 ms against a 1,622.8 ms baseline. Fresh pre-edit Phase 5 readiness was 2,214.3 ms; after integration it was 1,716.8 ms without renderer source/runtime changes. An additional three-load instrumented probe saw capability checks starting at 816-840 ms (8-12 ms inside capability-context creation), renderer context creation at 1,207-1,239 ms and ready markers at 1,577-1,725 ms. The hero still waits 350 ms after eligibility before probing; hydration/eligibility precedes that timer, and deferred code/scene initialization follows. Readiness therefore includes more than context-creation cost. This decomposition does not isolate why an earlier sample was slower; host/software-GPU scheduling and instrumentation can influence timing. No speculative hero optimization or permanent regression-fix claim was made. The reproducible helper and `tmp/phase-6/scene-readiness/phases.json` retain evidence.

Response-body sizes are not total transfer sizes. All figures are unthrottled local Chromium lab observations, not field vitals, hardware-GPU speed, physical-device FPS or battery guarantees. Readiness is an effect/scene marker distinct from LCP. No real-user latency or outcome claim is made.

## Actual visual evidence and reproduction

Full pages and interaction states were captured in Chromium at 320, 375, 390, 768, 1024, 1440 and 1920 px. Each guide's desktop/mobile composition, source/action content, conflict/empty states, mobile/desktop navigation, reduced motion and route handoff were reviewed. The representative recording includes an actual student guide ? existing 30-second exercise ? local Passport completion, audience ? Constellation handoff, institutional cycle, company interest, professional planner, community interest and founder roadmap. Recording review uses representative extracted frames plus step assertions; it is not a physical-device smoothness audit.

Ignored artifact root: `tmp/phase-6/review/`. Files remain local and do not exist in a fresh clone unless supplied separately.

- Desktop: [students](../tmp/phase-6/review/students-1440.png), [professionals](../tmp/phase-6/review/professionals-1440.png), [institutions](../tmp/phase-6/review/institutions-1440.png), [companies](../tmp/phase-6/review/companies-1440.png), [communities](../tmp/phase-6/review/communities-1440.png), [founders](../tmp/phase-6/review/founders-1440.png).
- Mobile: corresponding `*-390.png`; narrow layouts `*-320.png`; signature interaction crops `*-interaction-1440.png` and `*-interaction-390.png`.
- [Context conflict](../tmp/phase-6/review/conflicting-context.png), [empty recovery](../tmp/phase-6/review/empty-state.png), [desktop navigation](../tmp/phase-6/review/desktop-navigation.png), [mobile navigation](../tmp/phase-6/review/mobile-navigation.png), [reduced motion](../tmp/phase-6/review/reduced-motion.png).
- [Audience-to-Constellation](../tmp/phase-6/review/audience-constellation-handoff.png), [actual local completion](../tmp/phase-6/review/student-local-milestone.png), [walkthrough](../tmp/phase-6/review/audience-journeys.webm), [layout/error observations](../tmp/phase-6/review/visual-review.json).

Reproduce with `scripts/review-audiences.mjs` against localhost:3000. Production measurements use `scripts/review-audiences-performance.mjs`, existing hero helper with `PERFORMANCE_ONLY=1`, existing Constellation helper, and `scripts/review-scene-readiness.mjs` against localhost:3100. Raw measurements remain under ignored `tmp/phase-6/`.

## Limitations and phase boundary

Five references are a limited curated set, not a complete active roster. Current schedules, terms, actual service delivery, eligibility, content/brand permissions and programme outcomes remain unverified. No real enquiries/registrations, authentication, live Supabase, payment, social messaging, AI, full authenticated Passport/Navigator or deployment. Human context improves through concrete source-described participation and original diagrams; permissioned participant stories/photos remain absent. Pages still require scrolling, particularly expanded reference and founder reflection states. No official competition score or outcome is claimed.

Physical devices, Safari/Firefox, actual-browser zoom, comprehensive screen-reader announcements, field performance and live-service/security audits remain outstanding. Existing automated Chromium/mobile emulation does not establish those results.

Repository-local author/committer must remain Pooja `<poojaavijayakumar@gmail.com>`, private configured `origin/main`, exact commit message `Build dedicated audience experiences and participation journeys`. Final normal push, local/remote hash equality and clean-tree status are checked after commit and reported in the handoff. No global configuration, co-author trailer, history rewrite, secret or generated artifact is committed.

Running local entry: http://127.0.0.1:3000/ and all six `/for/...` routes; Constellation remains http://127.0.0.1:3000/constellation. Leave development preview running. **Stop after Phase 6 for Poojaa's visual and functional review. Do not start Phase 7 without approval.**
