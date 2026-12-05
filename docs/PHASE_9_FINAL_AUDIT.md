# Phase 9 final competition-readiness audit

5 December 2026, Asia/Kolkata. Baseline: clean main at 6293eeac5935bd35c961a94b04267416350765bc. Approved scope: whole-application audit/refinement and production preparation, not deployment, another redesign, a major feature, final Word creation or Phase 10.

## Executive decision

The approved Living Weave/Confluence identity and existing product journeys are preserved. Meaningful defects in account discovery, initial storage-mode saves, request-field readiness and stale feature claims were corrected. Production metadata/error/navigation/security preparation is in place, with the measured and tested evidence below. The local application is a credible competition demonstration candidate; unrestricted public account signup and a public production release remain conditional on owner SMTP/domain/operational decisions. No deployment or repository visibility change occurred.

This review uses actual rendered browser screens, interaction tests, fresh hosted-service checks and local production measurements. It is not a code-only audit, physical-device study, security certification or official organizer assessment. Review/checklist material: [deployment](PRODUCTION_DEPLOYMENT_CHECKLIST.md), [judge sequence](COMPETITION_DEMO_SCRIPT.md), [submission](SUBMISSION_CHECKLIST.md).

## Before-refinement audit and scoring

Before significant edits, 19 routes were captured at 1440 and 390 px (38 views), with zero document overflow or uncaught page errors. The same 38 initial visible states had zero axe WCAG A/AA violations. A real synthetic-account sign-in reproduced zero visible account links on the homepage: account access was hidden in For you. Screenshots also exposed stale claims that the implemented authenticated Passport was a future feature and that no enquiry service existed despite prototype forms.

The sixteen-category framework is unchanged from the historical audit. Equal weight: sum of category values / 160 x 100. Historical Phase 4B.2: 119/160 = 74.375, rounded 74.4/100. New pre-refinement checkpoint: 126/160 = 78.75, rounded 78.8. Post-refinement: 131/160 = 81.875, rounded 81.9. These are the same assistant's subjective internal judgments, not the organizer rubric, an independent jury or an arbitrary target. The pre-refinement values were recorded before implementation in tmp/phase-9/before/score.json.

| Category | Before Phase 9 | After | Evidence and limit |
| --- | ---: | ---: | --- |
| First impression | 8 | 8.5 | Preserved editorial opening; visible account entry and a direct Find my path route remove return-visitor ambiguity. Abstract first impression still needs a short explanation. |
| Visual design | 8 | 8.5 | Consistent account control at all header widths, original sharing art, readable 404/error states and corrected finished-feature copy. Approved page compositions retained. |
| Originality | 8 | 8 | Original procedural sculpture, goal-based SVG landscape and connected visual language. Existing InteractUp programme concepts are credited, not claimed as inventions. |
| Creativity | 8 | 8.5 | Goal, audience, discovery, plan, real practice and consented account continuation now form a demonstrable connected thread. No decorative scene was added. |
| UI/UX quality | 7 | 8.5 | Account/saved/request/sign-out actions are discoverable; storage readiness prevents refused early saves and lost request input. Public exploration remains account-free. |
| 3D experience | 7.5 | 7.5 | Approved Confluence geometry, bounded reactions, static fallback and idle-stop behavior preserved. No new 3D novelty is claimed. |
| Animation and storytelling | 7.5 | 8 | Direct Navigator entry and truthful Passport handoffs connect the existing Motion/GSAP/SVG narrative. No elaborate cinematic tour or continuous animation was manufactured. |
| Functional interactions | 9 | 9 | Actual hosted persistence/import/conflicts/three request forms/limits/cleanup passed fresh workflows. Prototype storage is not delivery or an official registration. |
| Audience personalization | 8.5 | 8.5 | Six distinct audience guides, explicit reversible preferences, shared catalogue and deterministic recommendations retain all prior behavioral tests. Catalogue remains five references. |
| Human-centric design | 7 | 7 | Useful practice/reflection and institution/company context, without false testimonials. Permissioned member photography and first-person stories remain absent. |
| Mobile experience | 8 | 8.5 | Account icon is always visible on mobile; panel/controls fit required and intermediate widths. Browser emulation and landscape checks are not physical-device evidence. |
| Accessibility | 8 | 8.5 | Automated A/AA scans, keyboard/Escape/focus, native dialogs and reduced-motion checks pass. No complete screen-reader or accessibility-conformance certification. |
| Performance | 8 | 8 | Measured local production payload/timing/request/idle behavior; scene remains deferred. Local software-GPU/CDP samples are not field guarantees. |
| Brand alignment | 7.5 | 7.5 | Published descriptions/contact paths and original independent identity stay clear. Formal brand/organizer approval and current availability remain unconfirmed. |
| Real-world usefulness | 8 | 8 | A real connected guest/account workflow with practical organization pathways. Public email, operational ownership and real InteractUp delivery remain limits. |
| Competition differentiation | 8 | 8.5 | Coherent bespoke design plus a reliable demonstration strengthens differentiation. Scores cannot predict organizer results or substitute for external user feedback. |


## Findings, priority and resolution

| Priority | Confirmed finding / boundary | Resolution or owner action |
| --- | --- | --- |
| Critical | No confirmed exploitable ownership/credential defect in the exercised scope | RLS, immutable applied migration, server getUser, strict input/origin checks, private caching and quota protections preserved; no certification claim |
| High | Signed-in homepage had no visible account entry; sign-out was difficult to find | Always-visible account control beside desktop CTA and as a labeled mobile icon; My account, Passport, Saved opportunities, My requests and protected Sign out; no private email in the header |
| High | Save opportunity could be activated while initial account mode was unresolved, and the store correctly refused the write | Save/review/plan actions now wait for mode resolution; a delayed real bootstrap response verifies disabled state and successful subsequent persistence |
| High | Request fields accepted input before the keyed authenticated form was ready, allowing hydration to discard it | Fields wait for verified account mode; drafts remain account-keyed, with explicit readiness tests and actual submission rehearsal |
| High, external | Default SMTP does not establish arbitrary-recipient judge signup/recovery | Owner must configure/verify an approved sender/domain/provider or offer a limited guest/synthetic demonstration; exact steps in deployment checklist |
| High, external | No approved deployed origin or verified public login-deletion/contact/retention process | Owner approval and operational setup required before real public users; do not invent domains or delivery channels |
| Medium | Passport/metadata and organization handoffs described finished features as future/unavailable | Copy now describes delivered guest/account storage and stored-but-not-forwarded prototype requests; qualifications/availability/privacy limits retained |
| Medium | Find my path still scrolled to homepage audience choices instead of the existing Navigator | Direct context-preserving Navigator link; audience paths remain available in their original places |
| Medium | Generic unknown/error pages, missing sharing/favicon/canonical/robots preparation | Original favicon/PNG sharing card, validated SITE_URL metadata base, public canonical paths, explicit noindex/disallow and useful 404/retry states |
| Medium | Sign-out could not be treated as successful when the protected request was unconfirmed | The new control navigates/clears private memory only after a successful response; failures retain retry feedback; offline injection verified |
| Medium | Callback queries could appear in development incoming-request logs | Next logging omits auth paths; minimal framing/plugin/base-URI, MIME and referrer headers added. An explicit auth-path no-referrer rule prevents the global policy overriding stricter callback responses; final production probes and regression assertions verify this. Upstream hosting/provider logs remain a deployment check |
| Low | Long editorial pages and repeated reference structures remain | Retained useful progressive disclosures/direct actions; no low-impact decorative redesign or information clipping |
| Future | Permissioned people/stories, physical devices/screen readers and field performance | Obtain rights/real evidence and test when available; do not fabricate content or claim coverage |

No new administrative area, LLM/runtime AI, Lenis, payment, social network, extra 3D scene, live official registration or external enquiry forwarding was introduced.

## Account navigation and first-time experience

The control derives presentation from the existing server-verified account channel and adds no account lookup. Loading offers a truthful check state and guest exploration. Guest choices are Sign in, Create account and Continue exploring. Authenticated choices link only to real routes/anchors; request anchors wait for the rendered account section and are focusable. Expired/missing sessions remove private account choices and offer sign-in again. Click-outside, leaving by Tab, Escape and focus restoration are implemented; Escape is document-level while open so pointer-focus differences in WebKit do not strand the panel. Targets are at least 44 px and fit the viewport at 320/375/390/768/1024/1440/1920 plus 1100/1200 header checks.

Real sign-out calls the existing owner-validated endpoint, warns about pending unsaved work, broadcasts/clears private memory after success and navigates out of retained UI. A network-aborted request displays failure instead of success. No email, token or browser-local authentication flag is trusted by the server. Existing mobile navigation and account link remain; the separate account icon provides direct mobile access without opening the large navigation dialog.

A new visitor can discover published references, choose a goal/audience, use graph or directory, generate/save a local journey and practice without registration or mandatory onboarding. Direct Navigator, practice and organization pathways avoid a compulsory full-homepage tour. Disclosures remain concise where possible; detailed privacy/retention information intentionally stays explicit.

## Six audience journeys and content provenance

| Audience | Useful independent route and action | Boundary |
| --- | --- | --- |
| Students | Direction/stage roadmap to speaking references, practice, Navigator and Passport | Editorial guidance, not an official curriculum or earned achievement from clicks |
| Young professionals | Objective selection for expression, peer learning and ideas, with relevant source references | No promised job, mentor matching or event eligibility |
| Institutions | Published learning-cycle interaction and cohort-conversation preparation, official Immersion context and prototype enquiry | No personal timer/milestone requirement; current terms and outcomes unverified |
| Companies | Collaboration-question chooser, preparation brief, official contact and prototype enquiry | No invented company programme, package or partnership |
| Communities | Conversation-interest choices and relevant public speaking/exchange references | No fabricated membership, online presence or person-to-person links |
| Founders | Idea-to-next-question stages and optional unsaved scratch note, Startup Launchpad references | No funding promise, private matching service or saved confidential idea by default |

All six retain explicit context, source-linked references and appropriate next steps; organization audiences are not forced through personal achievements. Shared search/filter/history/selection contracts and preference-versus-progress separation remain covered by previous regressions.

Official homepage and Immersion sources were rechecked on 5 December 2026. Speaking activity, a matching quiz, member/account concepts, initiative names and institutional immersion exist on the original site; those concepts were not invented here. The contribution is the original visual system, accessible editorial graph/directory, reversible context, deterministic saved journeys and consent/ownership-aware personal workflow. Published numerical, financial, credential and availability claims were not imported as verified facts. The five-reference catalogue is neither a complete nor an active roster. The official WhatsApp destination was checked as a link only; no message was sent.

Sources: [official homepage](https://www.interactup.in/), [Immersion programme](https://www.interactup.in/immersion.html), [catalogue provenance](INITIATIVE_CATALOGUE.md), [asset record](CONTENT_ASSET_PLAN.md). Original SVG/procedural art and OFL local fonts remain; no permission-dependent photos, testimonials or logos were added.

## Executed verification and scope

| Layer | Actual result | Counting / evidence limit |
| --- | --- | --- |
| Complete guest production regressions | 213 passed, 1 intentional mobile WebGL skip in the final full run (7.9 min) | 214 test cases, including 46 added Phase 9 cases; one historical expected copy string updated because Passport is delivered, no behavior assertion removed |
| Final affected request/account/accessibility rerun | 58 passed (2.6 min) after the final request-readiness guard | Overlapping subset, not 58 additional independent product tests |
| Validation and mocked adapter | 11 passed | Pure/mock evidence, not hosted-service evidence |
| Fresh hosted SDK/REST/RPC | 71 checks passed | One live workflow: two identities, owner CRUD, stale/NULL/idempotency, foreign/anonymous denial and own cleanup |
| Actual application endpoints | 27 checks passed | One real SSR-cookie/application/database workflow: consent/import/private input/origin/deletion/sign-out |
| Actual full browser persistence/forms | 47 checks passed | One fresh workflow including real elapsed timer, plan/reflection edits, concurrent 409, draft export/discard, all three request kinds, fourth-request 429, withdrawal/deletion and account switch |
| New configured navigation/readiness | 14 checks passed | One live workflow with delayed real response and network-abort fault injection; missing-cookie session loss is not a natural-expiry test |
| Cross-browser sweep | Chromium, Firefox and WebKit each passed 133 route/width views plus real sign-in/account navigation/anchors/sign-out, zero uncaught page errors | 399 rendered views, not 399 independent test cases; 3 authenticated engine journeys. Final readiness fixes additionally passed Firefox/WebKit checks |
| Automated accessibility | No violations in 38 final guest route/viewport states, 22 authenticated route/panel/dialog states and the guest account panels | axe WCAG 2A/2AA/2.1AA visible-state checks; no full screen-reader or WCAG-conformance certification |
| Responsive | Seven required widths across 19 routes in all engines; 1100/1200 header/panel checks and 844x390 Navigator landscape | Browser emulation, not actual phone/tablet testing |
| Recording | 78.88-second representative rehearsal passed with zero uncaught errors | Actual 3D/goals/audience/discovery/plan/save/elapsed timer/import/request/cleanup; 5 concluding assertions, not five standalone tests |
| Build/static | ESLint, TypeScript, credential-free and configured production builds passed; npm audit reported 0 vulnerabilities on install | No claim that a local build proves deployed Vercel behavior |

After the final auth-header precedence correction, ESLint, TypeScript and the configured production build passed again. The two affected metadata/header browser cases passed against the development preview; separate final production probes verified callback, recovery and confirm all return no-referrer/no-store and omit the supplied invalid code from redirects, while public pages retain their normal referrer policy. These are overlapping follow-up checks, not additions to the full-suite total. The header-only correction changes no application JavaScript.

The Phase 8B genuine email/signup/recovery outcomes remain owner-confirmed. Its 17-check, 3,602-second natural access-token expiry/refresh/revoked-refresh workflow remains prior verified evidence; no clock or expiry settings were changed and the hour-long test was not needlessly repeated in Phase 9. All destructive data operations here use the dedicated synthetic users. Their application data is cleared; quota counters are retained and must not be reset to bypass limits.

Initial failures are not hidden: the first expanded run had 205 passes/8 failures/1 skip, from the missing visible 404 identifier, outdated Planned feature expectation, the test build's canonical origin mismatch and an outside-click test selecting an obscured heading. Fixes retained the 404 assertion, aligned the one stale copy expectation, used the test server's SITE_URL and clicked a genuine outside gutter. Later full runs passed 213/1. The rehearsal exposed the actual readiness defects above and also required correct existing control locators and waiting for asynchronously loaded Passport state. Successful recording was reviewed only after its complete checks passed.

Firefox initially crashed under the restricted process sandbox; Firefox/WebKit launch and their complete sweeps passed outside that restriction without disabling browser security. Downloaded browser/WebInspector files caused an initial lint scan of generated third-party files; ignored tmp/cache artifacts are now excluded, while application/tests remain linted. Windows Playwright production-server teardown stalled after all assertions; stopping only the known test server allowed normal exit/reporting. The live development preview was preserved. These are harness/environment findings, not hidden application passes.

## Local production measurements

Three-sample desktop Chrome comparisons use the same production measurement driver, 1440x900, reduced motion and no throttling. These are local lab observations, not field Core Web Vitals. Values below are medians; byte counts are encoded transferred JavaScript.

| Route/mode | Before LCP | Final LCP | Before JS | Final JS | Before / final CLS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Homepage, guest | 416 ms | 784 ms | 175,359 B | 178,376 B | 0 / 0 |
| Passport, guest | 260 ms | 336 ms | 171,256 B | 164,469 B | 0 / 0 |
| Passport, account | 304 ms | 360 ms | 176,283 B | 169,509 B | 0.00263 / 0.00240 |

The homepage adds 3,017 B (1.72%) and one initial script for discoverable account access. Chunk redistribution accounts for route payload differences; no claim of a general runtime optimization follows from the smaller Passport transfer. The homepage timing increase was investigated with a second production sweep and the original measurement driver: reduced-motion medians were 796 ms and 784 ms, versus 396 ms for the normal-motion homepage sweep. These small local samples vary with rendering/system conditions; the slower result is retained rather than replaced with the best run. Final TTFB medians were 27/12/13 ms for the three rows. Account bootstrap durations varied from 662 to 1,160 ms on the final authenticated samples; this includes real network/service latency. Private state waits for verified readiness.

The wider three-sample route sweep (immediately before the final conservative sign-out failure handling adjustment) measured LCP 372 ms for Constellation, 328 ms students, 332 ms institutions, 352 ms Navigator, 240 ms sign-in and 684 ms account management. Encoded JS was respectively 163,975 / 162,319 / 162,319 / 162,508 / 190,480 / 193,941 B. Observed median CLS was zero except Navigator 0.01977 and account management 0.00767. These are separate route samples, not interchangeable with the final three-row comparison.

Normal-motion hero samples reached scene readiness at 2,073 / 1,895 / 1,996 ms (median 1,996 ms), with median text LCP 396 ms and CLS zero. Total JS was 424,462 B; the deferred 3D contribution remains 246,062 B. Renderer triangle count was 28,968 and frame count remained stable at rest in all three samples. The approved WebGL scene remains route-deferred, with semantic controls/static alternatives; no extra canvas was added.

A single deliberately constrained CDP sample (4x CPU slowdown, 150 ms latency, 1.6 Mbps down / 0.75 Mbps up) recorded LCP 3,720 ms and scene readiness 10,434 ms, CLS zero. This is a meaningful slow-network limitation, not a claim of consistently fast mobile 3D. Controls and fallback remain usable; real-device and deployed field measurements are still required.

Public routes and Passport each issued one initial account bootstrap. Account management issued three intended reads (bootstrap, state and requests). Across the measured 4.7-second settled observations there was no repeated polling, and opening the account panel caused zero additional API requests. Local fonts use swap; original SVG and the generated sharing image avoid third-party media calls. Route-level deferred splitting is preserved. Evidence: before/performance.json, performance-core-final.json and performance.json under tmp/phase-9/.

## Visual review and evidence paths

Local ignored root: tmp/phase-9/. Before and after contain desktop/mobile captures for all 19 routes. Filename convention: a leading dash replaces the route slash, query punctuation becomes dashes, and width is appended (for example after/-for-students-1440.png). Homepage is after/--1440.png and after/--390.png. Live captures use explicit redaction; no private emails, passwords, token URLs or reflection text enter committed artifacts.

- before/: unchanged 38-view baseline, authenticated homepage/account and baseline score/accessibility reports.
- after/: final 38 route views, hero-confidence.png, hero-connections.png, hero-ideas.png, constellation-selected.png, navigator-generated.png, passport-earned.png and prototype-request-stored.png.
- after/account-authenticated-navigation.png: actual signed-in global control; account-guest-320.png and account-guest-1440.png at the root also capture initial loading behavior.
- live/account-desktop.png and live/account-mobile.png: masked actual owner account controls; other live Passport captures are masked synthetic state.
- representative-walkthrough.webm: reviewed 78.88-second local synthetic-data rehearsal, approximately 14 MB, not website media or the final Phase 10 submission video.
- walkthrough-frame-1.png through walkthrough-frame-4.png: reviewed representative frames at approximately 10/40/70/90 percent; actual timer and prototype-only storage are visible, private values are masked.
- social-card.png: reviewed generated sharing image, original art and independent-prototype attribution.
- browser-final-summary.json, secondary-readiness.json, navigation-results.json, authenticated-accessibility.json, live/ and performance.json: sanitized detailed outcomes. Failed/interrupted preliminary reports remain distinct from final summaries.

Reviewed captures cover the homepage/three hero goals, graph, all six audience compositions, Navigator/Passport, guest/account navigation, authentication/recovery, account controls and three form contexts. The story remains deliberately editorial rather than a generic game/space/crypto template. Human photo/story permissions are a remaining content improvement, not invented evidence. Full physical-device, Safari and screen-reader audits are not claimed.

## Five most important remaining improvements / owner actions

1. Verify an approved SMTP sender/domain and actual arbitrary-recipient signup/recovery before offering judge-created accounts. Keep confirmation enabled; default owner email success does not remove this gate.
2. Approve the exact hosting origin and perform the deployment checklist on that real origin, including HTTPS cookies, callbacks, caching, logs and public deletion/contact/retention ownership. No unknown domain has been entered anywhere.
3. Obtain current programme/brand/competition-rule confirmation and any permissioned human stories/images. Do not expand the catalogue with fabricated active opportunities or statistics.
4. Test real iOS/Safari/Android devices, assistive technology and representative users; review the long mobile editorial journey and keyboard/form behavior with those users.
5. Measure deployed/throttled/field behavior and independently review public operational/abuse/security limits before a real-user launch. Current per-owner quotas and prototype deletion boundaries are explicit.

Recommendation: ready for an owner-reviewed, conditional competition deployment decision after the external gates; not yet an unrestricted public production service. Keep the repository private, do not create the final Word document or final hosted walkthrough yet, and stop after the authorized Phase 9 commit/push. Git hash/push/working-tree verification is reported with the final handoff rather than guessed inside this document.
