# Feature roadmap, validation and submission

Current stage: authorized Phase 9 competition-readiness audit/refinement and production preparation. See [final audit](PHASE_9_FINAL_AUDIT.md), [deployment checklist](PRODUCTION_DEPLOYMENT_CHECKLIST.md), [demo script](COMPETITION_DEMO_SCRIPT.md) and [submission checklist](SUBMISSION_CHECKLIST.md). No deployment, repository visibility change, final Word submission or Phase 10. Earlier stage notes below are historical.

Phase 8B live development integration and the recorded database/browser workflows are verified, with the Phase 8B development verification gate complete. The owner applied the corrected migration once; real hosted Auth, owner persistence and two-account REST/RPC isolation have passed. Owner-reported SQL results confirm all four tables have RLS, validator checks pass and private RPC execution is authenticated-only. Browser/import/submission evidence and remaining email limitations are recorded in [PHASE_8_VERIFICATION.md](PHASE_8_VERIFICATION.md). Signup email delivery, confirmation and authenticated account access are owner-confirmed; genuine password recovery and rejection of its used link are also owner-confirmed. No Phase 9 or deployment. Natural access-token expiry, server refresh/rotation and denial with a revoked refresh grant passed independently; see the updated verification report. Earlier phase/status notes below are historical.

Status: Phases 1–4A.1 are complete and approved; Phase 4B implements the complete homepage and functional local interactions. Await Poojaa's visual and functional review before dedicated product routes, backend, authentication or deployment. See [PHASE_4B_VERIFICATION.md](PHASE_4B_VERIFICATION.md).

The original estimates below describe a broader roadmap, not automatic authorization or the user's current phase numbering. Phase 2 delivered the foundation without detail routes, test auth or durable saves; see [PHASE_2_VERIFICATION.md](PHASE_2_VERIFICATION.md). Phase 3 defined the now-approved visual/experience package; Phase 4A implements its hero/navigation subset. Approval for later work remains explicit, not implied by the broader roadmap.

## Scope and priorities

| Proposed feature | Competition core | Optional / later boundary |
| --- | --- | --- |
| Immersive homepage | Premium original HTML experience plus a signature meaningful, lazy 3D interaction; develop visual quality alongside usable flows | Further interactions evaluated by visitor value, not a fixed one-scene cap; avoid gratuitous shaders and virtual-world navigation |
| Audience adaptation | Explicit switcher and dedicated audience entry routes | Automatic inferred segmentation |
| Community constellation | Same data/selection as accessible searchable list | Large force simulation or live social graph |
| Growth Passport | Own saved items, profile preferences and registration status | Attendance evidence, certificates, points, public profile |
| Growth Navigator | Rules-based recommendations with reasons and no-match state | LLM integration only after core website completion |
| Events/challenges | Details, filtering, real registration persistence and cancellation policy | Payments, brackets, live streaming, generalized competition engine |
| Cinematic storytelling | Motion micro-interactions/component transitions; planned GSAP/ScrollTrigger options for meaningful scroll storytelling | Lenis necessity evaluated during animation implementation; no automatic adoption |
| Institutions/companies | Relevant landing content and durable enquiry/reference | CRM automation, pricing engine or contract workflows |
| Community participation | Verified external join link or honest application route | Open chat, peer matching and member messaging |
| Accessibility/responsiveness | Full non-3D task parity, keyboard/touch and reduced motion | Never optional |
| Admin operations | Restricted provider dashboard and documented operator workflow | Avoid unnecessary Round 1 admin features; custom application requires a specific need |

If schedule pressure appears, remove optional animation and secondary content before weakening persistence, accessibility or truthful status feedback. If 3D cannot meet usability/performance gates, submit the working list experience and document the cut honestly; do not claim an unfinished feature as delivered.

Preserve premium, original competition-quality visuals alongside functional usability when adjusting scope. Avoid generic gaming, cryptocurrency or space templates. Begin with one signature experience and introduce additional immersive interactions only for meaningful value, with equivalent non-3D access and measured cost. Use verified InteractUp content wherever available; never fabricate real confirmations or social proof, and keep demonstration labels visible throughout the user journey.

## Proposed phases and approval gates

Estimates assume one experienced developer, usable approved content, prompt reviews and available service access. They are rough working-day ranges, not commitments or a claim about the competition deadline. Approximate total: 20–32 working days; scope must be adjusted to actual deadline and team capacity.

| Phase | Estimate | Deliverable | Exit gate / dependency |
| --- | --- | --- | --- |
| 0. Research, refinement and Git setup | Current phase | Seven updated Markdown files, `.gitignore`, approved decisions, evidence limits and Git inspection | Architecture/core scope approved; conditional commit/push only if identity and configured private remote pass; stop before app initialization |
| 1. Content and design definition | 2–3 days | Approved roster/sample mode, moodboard, mobile/desktop flow screens, tokens | Approve core sitemap, content rights and design; obtain organizer rules |
| 2. Foundation and vertical slice | 2–3 days | Authorized Next.js setup, pinned compatible dependencies, semantic layout, one detail route, isolated test backend | Build/lint/typecheck pass; public detail → test auth → durable save works |
| 3. Discovery and audience routes | 3–4 days | Explore filters, community details, audience content and deterministic Navigator | Deep links, list navigation, recommendations and empty states pass |
| 4. Durable participation | 4–6 days | Auth, event registration, Passport, enquiry storage and policies | Ownership/RLS, duplicates, session expiry, capacity and failure checks pass |
| 5. Immersive and cinematic experience | 3–5 days initially | Signature constellation, Motion transitions, GSAP/ScrollTrigger storytelling where useful; evaluate Lenis and further meaningful interactions | Non-3D parity, reduced motion, mobile fallback and budgets pass for every interaction; extend estimate explicitly if scope grows |
| 6. QA and release preparation | 3–5 days | Cross-browser/manual accessibility review, user tasks, production-like preview, test report | No critical flow/security/accessibility blockers; documented remaining limitations |
| 7. Submission packaging | 3–6 days | Authorized live deployment, source repo, walkthrough, final Word document and Drive bundle | All links and artifacts reviewed; organizer requirements confirmed; publication/submission authorized |

Prior private pushes are complete. The creative package and Phases 4A/4A.1 are approved; the Phase 4B homepage now awaits review. Dedicated features, account setup and website publication remain separately scoped work.

## Acceptance requirements

### Functional and data integrity

- Public discovery and detail routes work without sign-in. Filters have readable names and shareable URLs; refresh/back preserve context.
- Recommendation reasons reflect actual approved metadata; no-match behavior offers revised filters. No recommendations point to unpublished records.
- Sign-in returns to the intended safe local destination. Test expired links, invalid callbacks, cancelled sign-in, session expiry and sign-out.
- Registration is stored before success appears. Repeated clicks/retries do not duplicate entries. Closed/cancelled/full events have accurate actions. Concurrent final-seat requests cannot oversubscribe.
- Demo submissions stay explicitly labeled in feedback and Passport; saving one never produces an actual InteractUp registration confirmation. Real confirmations require authorized operational data and truthful persisted status.
- Passport reads only the current user's data and distinguishes saved, pending, confirmed and cancelled. It must not imply attendance or certification.
- Enquiries have server validation, spam controls, durable references and a real operator retrieval path. If email is absent, say the request was recorded rather than emailed.
- Test loading, no results, no saved items, missing/deleted event, permission denied, network outage and backend failure. Preserve safe form input on retry; no false success toast.

### Accessibility and responsive behavior

Target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/), with manual review of critical flows. This is a target, not a current conformance claim.

- All core tasks work using keyboard only and through semantic HTML without WebGL. List and 3D selections agree.
- Test skip links, landmarks, heading order, focus order/visibility, dialog focus/Escape/return, field instructions and announced errors/status.
- Test NVDA with a supported Windows browser; add VoiceOver/Safari review where a device is available. If unavailable, record the gap explicitly.
- Respect reduced motion at initial load; no continuous camera movement, scroll trapping, flashing or sound dependency.
- Check text/control contrast, touch targets, 320 px reflow and 200%/400% zoom. Validate at 360/390/768/1024/1440 px, portrait/landscape and software keyboard open.
- Check current supported Chrome, Edge, Firefox and Safari. Playwright Chromium/Firefox/WebKit coverage is useful, but WebKit emulation is not proof of testing on a real iPhone. Include at least one real Android/iOS mobile review where available.

### Performance and resilience

Use [Core Web Vitals](https://web.dev/articles/vitals) targets: LCP ≤2.5 seconds, INP ≤200 ms and CLS ≤0.1 at the 75th percentile when sufficient field data exists. Lab tests are proxies; do not invent field pass rates for a new deployment.

Proposed engineering budgets (our targets, not official standards):

- Initial route JavaScript ≤200 KB gzip where practical, excluding deferred 3D; use ≤1.5 MB compressed as the initial scene's first-load code/asset budget. Additional meaningful interactions need documented incremental and whole-route budgets, shared-runtime accounting and lazy loading; the initial budget is not a one-scene limit. Record actual measurement scope and transfer sizes.
- Hero image roughly ≤250 KB; responsive image sizes and modern formats; no auto-playing hero video. Limit font families/weights and preload only what the first view needs.
- Reserve media/canvas dimensions to prevent layout movement. Render headline, navigation and discovery link before canvas initialization.
- Limit device pixel ratio to a tested cap around 1.5; avoid expensive postprocessing and real-time shadows unless measured. Pause offscreen/hidden-tab rendering and release resources on unmount.
- Test on a representative mid-range mobile device and throttled network. Target stable 30 fps for optional 3D there; switch to the list when unsupported, failed or consistently slow. Do not require a high-end GPU for any task.
- Seek mobile Lighthouse performance ≥90 and accessibility ≥95 on representative routes using a recorded repeatable profile. Report median of three comparable runs plus environment; scores do not replace manual checks or field metrics.
- Confirm useful HTML when scene loading fails, and readable public content with JavaScript disabled. Mutating forms may require JS, but must explain failure rather than silently stop.

Budgets may be revised with evidence before adding features, not silently ignored. Any exception should have a recorded reason, measured effect and fallback.

## Test plan and future CI

| Layer | Meaningful coverage | Evidence |
| --- | --- | --- |
| Static | Strict types, lint, production build; secret scan before pushing | Commands, versions and results |
| Unit | Ranking constraints/reasons/ties/no-match; validation and status transitions | Focused behavior tests |
| Database integration | Own/other/anonymous RLS matrix, duplicate constraints, registration capacity race | Isolated synthetic fixture results |
| Browser E2E | Discover → detail → sign-in → register → Passport; institution enquiry; return/retry paths | Playwright report and failure traces |
| Accessibility | Automated axe on key routes/states plus keyboard/screen-reader review | Findings, fixes and outstanding manual gaps |
| Visual/responsive | Approved key screens plus real content, long titles and error states | Viewport/device records and reviewed screenshots |
| Performance | Public home/detail and authenticated Passport; deferred canvas | Lab reports with conditions and asset sizes |
| Deployment smoke | Production auth redirects, environment variables, stored submissions, no private cache leakage | Timestamped release checklist; rollback target |

Reference: [Playwright introduction and browser coverage](https://playwright.dev/docs/intro). Its accessibility guide could not be retrieved during this research pass; the testing recommendations above are proposed project requirements, not claims about an executed test suite.

Later CI should run lint, typecheck, appropriate unit/integration checks and production build for every change, plus critical E2E on a safe test environment. Keep authenticated test state/credentials and reports containing personal information out of a public repository. Tests must not submit real applications, email participants or mutate production data.

## Risk register

| Risk | Severity / trigger | Mitigation and decision owner |
| --- | --- | --- |
| Unknown deadline/rubric/AI rules | High; scope cannot be ranked against judging criteria | User obtains organizer brief before implementation commitment |
| Unapproved/outdated content or assets | High; real publishing blocked | User/content owner approves sources or explicit demo mode |
| Scope exceeds delivery capacity | High; too many half-working features | Implement core vertical slice; cut optional work first; user prioritizes |
| 3D causes poor mobile usability | High; slow loads/input/rendering or accessibility gap | Engineer uses lazy optional scene and full list parity; cut scene if needed |
| Auth/RLS/privileged-key mistakes | High; cross-user access possible | Isolated test project, negative authorization tests and secret isolation |
| Concurrent registration races | High for finite seats | Transactional allocation and contention test; otherwise pending applications without seat promises |
| Email redirects/delivery fail | Medium/high; users cannot sign in | Configure URLs/SMTP and test actual production callback before launch |
| Serverless abuse controls ineffective | Medium/high; enquiry spam | Shared rate-limit mechanism, validation and accessible challenge only if needed |
| Dependency or React renderer mismatch | Medium; build/hydration failures | Recheck peer ranges and prove minimal production slice before animation work |
| No owner process for enquiries | High; site appears useful but requests disappear operationally | Confirm who reviews records and what users are told before real submissions |
| Legacy-data migration expands scope | High; private data and incompatible records | Defer; require inventory, owner authorization and separate migration plan |
| Provider cost/quotas or outage | Medium; deployment/auth becomes unavailable | Verify current quotas, budget alerts where available, honest degraded states and rollback |

## Documentation and mandatory submission plan

The following deliverables come from the user's supplied checklist. Organizer-specific formats, limits and deadlines remain unverified. Do not label these additional assumptions as official rules.

| Required artifact | Future contents | Validation before delivery |
| --- | --- | --- |
| Live website link | Authorized Vercel deployment; demo/official status clear | Test incognito, mobile, deep links and real auth redirects |
| GitHub source | README, reproducible setup, lockfile, environment-variable names only, license/credits, tests | Keep private during development; verify any later reviewer-access requirement with Poojaa; clean setup/build, no credentials or real data |
| Walkthrough video | Problem → design → student journey → institution/company journey → list/3D parity → limitations | Clear audio/captions; hide credentials and personal data; confirm organizer duration/format |
| Project documentation | Overview, audit, architecture, schema/API outline, setup, test evidence, limitations and operations handoff | Distinguish implemented/tested/proposed features; working links |
| Technologies and AI disclosure | Actual dependency versions, services, asset licenses and human/AI contributions | Reconcile with source, lockfile, asset records and AI log |
| Consolidated Word document | Cover/team; problem/research; concept/IA; design; implemented features; architecture; validation; links; limitations; AI/tools; references | Future DOCX creation and page-by-page rendered visual review; no placeholder results |
| Supporting Google Drive folder | Final report, walkthrough, selected screenshots/test summaries and link index | Confirm destination/permissions; test reviewer access; no private data |

Suggested future documentation additions: README, `docs/SETUP.md`, `docs/TEST_REPORT.md`, `docs/CONTENT_ASSET_REGISTER.md`, `docs/OPERATIONS.md`, and a final submission index. Do not create empty placeholders now.

Suggested Drive structure: `01-Report`, `02-Walkthrough`, `03-Screenshots`, `04-Validation`, `05-Links-and-Disclosures`. Keep the GitHub repository as the source of truth for code rather than divergent Drive copies. No Drive folder or Word document has been created by this planning phase.

## Current completion boundary

Planning/foundation/design commits are pushed. Phase 4A adds only the root/visual system/navigation and H01 hero with actual test/screenshot/performance evidence in [PHASE_4A_VERIFICATION.md](PHASE_4A_VERIFICATION.md). No catalogue, constellation, Passport, registration/authentication, institutional/company page, AI integration, deployment or submission is delivered. Stop after the Phase 4A commit/push for visual approval before more sections.

## Current Phase 4B gate

The complete homepage and its functional local discovery/practice/Passport-preview interactions are implemented after explicit approval of 4A/4A.1. Source-linked references and honest schedule states replace placeholders; actual registration/authenticated Passport/dedicated map and audience pages remain deferred. Stop for Poojaa's visual and functional review, using [PHASE_4B_VERIFICATION.md](PHASE_4B_VERIFICATION.md). No deployment or backend phase is authorized by completion of this gate.

## Phase 5 status — 5 December 2026

The user-approved Phase 5 is the dedicated Community Constellation and source-linked discovery experience at `/constellation`. It delivers immersive SVG/HTML and directory parity, search/filter/deep-link state, selected/related initiative detail, organization alternatives and continued practice/local-progress journeys. It does not implement the older table's backend/authentication/registration/audience-page proposals. Those phase estimates remain historical planning, not completion claims.

Review the rendered experience and [PHASE_5_VERIFICATION.md](PHASE_5_VERIFICATION.md) before authorizing Phase 6. No production deployment, full authenticated Passport, real enquiry/registration delivery, social messaging or AI Navigator is included. Verify meaningful catalogue additions and owner-approved content rather than expanding graph size for appearance. Physical-device/cross-browser/screen-reader audits and current availability/rights remain future gates.

## Phase 6 gate - 5 December 2026

User-approved scope: six dedicated audience experiences, distinctive lightweight interactions and integration with existing discovery/practice/local progress. This phase does not implement the historical roadmap's release/backend proposals. Preserve homepage and Constellation compositions, all original regression assertions and the shared catalogue. Review [PHASE_6_VERIFICATION.md](PHASE_6_VERIFICATION.md) before approval of Phase 7. Authentication, live Supabase, actual registration/enquiry delivery, payments, messaging, full Navigator/Passport, AI and deployment remain out of scope.

## Phase 7 local-product gate

The authorized phase delivers complete browser-local Passport/Navigator routes and connected development journeys, preserving Phases 1-6. Validate [PHASE_7_VERIFICATION.md](PHASE_7_VERIFICATION.md) before approving Phase 8. Authentication, live Supabase, real registration/enquiry delivery, payment, external AI, speech recording/evaluation, official certificates, social networking and deployment remain deferred. Phase 8 must first define ownership/RLS, consented local import, conflict resolution, idempotency, privacy/retention/deletion and service verification; a local completion marker is never independently verified skill or participation.


## Phase 8A / 8B gate - 5 December 2026

Phase 8A implements reviewed migration preparation, auth/account/privacy/request interfaces, strict ownership-bound APIs, account/guest separation, explicit local import and conflict-aware growth integration. Missing external configuration means live Auth/database/email/RLS are not verified. Complete [SUPABASE_SETUP.md](SUPABASE_SETUP.md) and the full two-account Phase 8B checklist before treating the prototype as a live account-backed service. [Actual checks](PHASE_8_VERIFICATION.md). Existing regressions, visual/keyboard access and honest prototype semantics remain required. No Phase 9 or deployment.
