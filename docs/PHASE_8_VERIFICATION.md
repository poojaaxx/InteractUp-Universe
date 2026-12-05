# Phase 8 - Backend, authentication and prototype workflows

Name correction: the owner is **Poojaa**. Historical Git identity/configuration excerpts retain their original spelling as evidence; they are not current instructions. See [correction record](AUTHOR_NAME_CORRECTION.md).

Date: 5 December 2026, Asia/Kolkata. Starting point: clean `main` at `79aa9ba166460a7032c3d75ffc10e5d093cdd122`. Phases 1-7 approved. This report distinguishes prepared implementation from tested local behavior and live services.

## Phase 8B development verification - 5 December 2026

Starting point: clean main at d83f7bf07b9007275025a539fe40bb4b26ec6021. The configured development project is connected and the application/database workflows below passed. **Phase 8B development verification is complete: genuine signup and recovery are owner-confirmed, and natural access-token expiry, server refresh and revoked-refresh denial passed the independent live workflow.** No Phase 9 or deployment. Dashboard-created, individually confirmed synthetic users are not email-delivery evidence.


### Owner-confirmed email and completed session verification

Poojaa confirms genuine signup email receipt, completed email verification and successful /account access with ACCOUNT MODE, her authenticated email displayed and account data loaded. She also confirms signing out, receiving a genuine recovery email in the same browser, reaching /reset-password, setting a password meeting the minimum, rejection of the old password, acceptance of the new password and rejection of the already-used recovery link. These are owner-confirmed results, not an independently recorded mailbox audit. No personal email address, link, token or password was collected. Earlier statements of unverified delivery describe the preceding checkpoint.

The natural-expiry integration workflow passed 17 checks after 3602 seconds of actual wall-clock waiting. The original issued access tokens expired without token/clock/project-setting changes or early refresh requests. A real request through the application proxy refreshed A, rotated both token values, returned a later expiry in updated response cookies, preserved owner identity and private/no-store caching, and succeeded on a following request. B's genuinely revoked refresh grant was denied with HTTP 401 after access expiry, followed by normal guest bootstrap with no private records. Refreshed A then signed out through the application and lost private access. Tokens/cookies stayed in memory; no personal account data was edited. This is a real hosted-service and local-handler workflow using API cookie clients, not an additional browser-UI test.

### Configuration and database evidence

Ignored .env.local and .env.test.local contain owner-provided configuration and two dedicated synthetic users; values never enter this report, screenshots, storage snapshots or Git. Auth settings returned HTTP 200: email enabled, signup enabled, project-wide automatic confirmation disabled. Both updated test passwords satisfy the existing 12-character application minimum. No administrative/service key, database password or CLI database connection was used.

Owner-reported SQL Editor evidence: clean preflight (four tables absent; no application functions), corrected foundation migration executed once, all three validator booleans true, all four tables have RLS enabled, six private account RPCs deny anon execution and allow authenticated execution, transactional ownership test completed without reported errors. These metadata results were read by the owner; the agent independently exercised actual hosted Auth/REST/RPC behavior. The applied foundation is frozen; subsequent schema edits require forward migrations.

Tables: account_profiles, account_growth, prototype_requests and request_limits. Identity is derived from auth.uid(); direct state/profile/request creation is revoked, owner reads/deletes are policy-bound and private functions have fixed empty search paths. Private handlers validate auth.getUser(), expected account identity, strict bounded input and browser origin before mutation. All personal responses are private/no-store.

Owner confirmed Site URL and exact /auth/callback, /auth/recovery and /auth/confirm redirect paths on the local preview origin, no wildcards, and default Supabase mail (no custom SMTP).

### Actual hosted integration workflows

| Layer | Executed evidence | Result |
| --- | --- | --- |
| Hosted SDK/REST/RPC | Two real sign-ins/getUser; profile, growth, saved IDs, reflections, practice, plans and reversible reports; null legacy date preservation; retry/content deduplication; stale/NULL revision rejection; cross-owner reads/updates/deletes and forged ownership; anonymous denial; own cleanup | One workflow, 71 checks passed |
| Actual application APIs | Real SSR-cookie session obtained through normal hosted Auth; strict consent/import selections, no duplicate activity, collision preservation, stale imports/profile, owner mismatch, cross-origin and oversized requests, typed clear, login retention and sign-out | One workflow, 27 checks passed; this driver does not exercise the sign-in form |
| Actual browser UI | Two real form sign-ins, HttpOnly cookies, reload persistence, explicit import/decline, unchecked reflection text absent from actual transmitted payload, separate reflection consent, Navigator save, reflection save/edit, actual elapsed 30-second timer, concurrent browser 409, retained draft/export/discard, three request forms, fourth-request quota, withdrawal/deletion, owner clear and same-browser account switch | One resumed workflow, 51 checks including repeated setup/state reads; zero uncaught page errors |
| Privileged SQL | Metadata, validator and transactional ownership scripts in intended project | Owner-reported success as described above |
| Pure/mocked validation/adapter | Strict schemas, import merge limits, safe redirect rules, SQL schema literals/quoting, serialized writes, expired mocked session removal, normal guest bootstrap, late refresh preservation | 11 tests passed; these are not live backend evidence |
| Complete guest production regression | Original frontend assertions retained; credential-free production build and desktop/mobile browser suite | 167 passed, 1 intentional mobile WebGL skip; final Chrome run 6.9 minutes |
| Static/build | ESLint, TypeScript, credential-free build and configured production build | Passed |

Browser workflow was resumed at forms after correcting test locators: the account navigation is inside a closed desktop disclosure, and participation pages expose readiness through their submit button rather than a storage-mode aside. Before the corrected full growth attempt, only known synthetic A fixtures were cleared through A's own RPC; no owner data, history or rate counters were reset. The final resumed report preserves preceding successful growth/conflict checks and adds the form/deletion checks. Counts are assertions within workflows, not independent test cases and not to be added to the regression test count.

All three submitted forms store prototype intentions only: participation, institutional enquiry and company enquiry. Stored records are neither external delivery nor real registrations/partnerships. Database duplicate retries were tested independently, and the fourth distinct A submission returned HTTP 429 after the three allowed creations. Withdrawal and deletion work. Clearing application data leaves the login identity and abuse counters intact and does not affect B. Tests finish with both users' synthetic application data cleared; credentials remain private for owner cleanup/retesting. A consumed three request slots and B consumed one; rerunning workflows can hit quotas. Never reset counters to bypass limits.

### Findings corrected

- Before first application: invalid SQL function dollar quoting, NULL revision comparison bypass, changed-content reuse of the current mutation UUID and missing request/clear lock coordination. Actual direct RPC checks now reject NULL, stale and changed-content reuse; SQL quoting is covered by the schema test.
- Actual redirect probes found Next normalizes the loopback host. Auth success/failure redirects now use validated canonical SITE_URL; fixed recovery/signup endpoints need no wildcard allowlists. Invalid-link redirects omit supplied codes, use no-referrer/no-store and stay on the configured origin.
- Routine configured guests were producing protected-endpoint errors. A no-store bootstrap now returns normal guest state without weakening private CRUD. Eight actual configured guest routes produced zero browser errors and one bootstrap request per page.
- Auth browser checks found JavaScript-readable default session cookies. This app uses server-only Auth/refresh and private APIs; server/proxy cookie options now explicitly set HttpOnly and SameSite=Lax, with Secure for HTTPS and off for local HTTP. Real browser sign-in/sign-out confirmed flags and removal. The unused browser factory must not be introduced without reviewing this contract.
- A late state read could replace newly confirmed/unsaved changes. Sequence, revision and pending-write guards preserve newer tab work. Mocked timing tests and an actual two-context conflict verify their respective layers.
- Redundant initial account reload was removed, private account panel reads wait for authenticated mode, and loading copy is explicit. Account still reads its own state and request list after bootstrap; no claim of globally minimal query count.

### Local production performance

Installed desktop Chrome, 1440 x 900, reduced motion, no CPU/network throttling, localhost production server plus actual hosted Auth/database. Three fresh page samples per row. Encoded JS is browser resource encodedBodySize, not a real-network guarantee. Deferred hero 3D was not activated by these reduced-motion measurements.

| Route/mode | Median LCP | Median CLS | Loaded encoded JS | Script requests |
| --- | --- | --- | --- | --- |
| Homepage, configured guest | 372 ms | 0 | 175,359 B | 10 |
| Passport, configured guest | 308 ms | 0 | 171,256 B | 10 |
| Passport, authenticated | 316 ms | 0.00263 | 176,283 B | 11 |

Each sample made one bootstrap request, with no repeats over the roughly 4.7-second idle observation. Median bootstrap duration: guest homepage 13 ms, guest Passport 11 ms, account Passport 1,033 ms. Median real application API round trip across the earlier 27-check development workflow was 541 ms. These measure different server modes/sample sets; they do not establish an SLA. No client Supabase SDK was loaded for public discovery. Slow/offline/real mobile networks, Safari/Firefox, physical devices and full screen-reader audits remain outstanding.

The Windows guest runner passes explicit blank environment strings in a Node child so Next cannot reload live settings. Initial attempts exposed PowerShell's removal of empty environment variables and overlapping unit artifact output; both were corrected. A final installed-Chrome suite completed all assertions but its production web-server teardown stalled; stopping only that known test server let Playwright finish with exit 0 and 167 passes. The development preview was preserved. Browser binaries were unavailable in this process environment, so installed Chrome was selected; only a small Playwright video tool was downloaded under ignored tmp, with no dependency/lockfile change.

### Visual and recording review

Actual desktop/mobile captures were viewed. The first account-mobile capture was still loading and was replaced after waiting for authenticated controls; the replacement has no horizontal overflow. Screenshots mask account email, input values and reflection text. The walkthrough inserts redaction CSS before rendering and performs actual form sign-in/sign-out with synthetic B; generating a Navigator draft in that recording does not save growth data. No traces, cookie snapshots, exported plaintext notes or raw network bodies were retained as review artifacts.

Local ignored artifacts under tmp/phase-8b:

- account-desktop.png, account-mobile.png: actual account controls, private fields masked; desktop includes synthetic requests before cleanup, mobile is a later empty B account.
- passport-desktop.png, passport-mobile.png: actual persisted synthetic plan, practice and reflections; note text hidden/collapsed.
- signin-masked.png and empty-account-passport.png: masked form and genuine empty account state.
- live-account-walkthrough.webm: masked actual browser walkthrough.
- live-api-results.json, live-application-api-results.json, live-browser-results.json and performance.json: sanitized detailed checks/timings.

### Phase 8B sign-off and remaining environment limits

All requested Phase 8B development checks are now recorded across owner-confirmed email/SQL results and independently executed hosted/API/browser workflows. Natural-expiry result: tmp/phase-8b/natural-session-results.json; opt-in repeat driver: scripts/verify-natural-session-refresh.mjs. This adds one workflow with 17 checks, not 17 independent browser tests. The follow-up changes documentation and an integration driver; application code and dependencies are unchanged. ESLint and driver syntax checks passed; the preceding full regression/build evidence above remains applicable and was not needlessly rerun.

No further dashboard change is required for the tested local development flows. Keep confirmation enabled, the existing exact local callback allowlist and ignored private environment files. Do not rerun the applied foundation migration. Default mail restrictions still apply; production SMTP, deployment-origin/HTTPS, rate limits, abuse/CAPTCHA controls and hosting cache/cookie policies require future review and are not authorization to deploy. See [official SMTP guidance](https://supabase.com/docs/guides/auth/auth-smtp).

Limitations remain explicit: mailbox actions and SQL metadata were owner-confirmed; the expiry test used API cookie clients, not an hour-long visible browser recording; genuinely expired unused email links were not separately timed (genuine used-link rejection and invalid-link handling were verified); arbitrary long-term/session-policy combinations, physical devices, Safari/Firefox, full screen readers, production load/hosting and independent security certification are outside this sign-off. Login-account deletion follows the documented owner process; application-data deletion does not erase guest originals, exports or provider backups. No Phase 9, external enquiry delivery, new AI/API feature or deployment occurred.

## Stage status at the Phase 8A handoff (historical)

**Phase 8A: implementation preparation completed, subject to the executed checks below. Phase 8B: blocked by absent owner-provided Supabase project configuration.** Only the blank `.env.example` exists; the public URL/publishable-key process variables are unset. No connected project, PostgreSQL/Docker/Supabase CLI, database password or administrative credential was found/used. No paid service/project, external email, submission forwarding or deployment was created. No migration has been applied anywhere.

Missing configuration intentionally preserves a functioning guest application and disables account creation/email/request submission with visible explanations. A missing backend cannot produce a success acknowledgement. Mocked checks below do not establish real Auth, database persistence, RLS, email delivery or cross-device synchronization.

## Routes and preserved frontend

New pages: `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account`, `/privacy` and `/participate`. The latter has distinct participation, institution and company form contexts through its validated `kind` query. Callback routes are `/auth/callback` (PKCE code) and `/auth/confirm` (one-time signup/recovery hash). Private APIs under `/api/account/` cover state, explicit import, profile, application data, requests and sign-out.

The approved homepage/hero/geometry, source catalogue, Constellation/directory, six audience guides, public URL/filter behavior, deterministic Navigator and guest Passport/timer remain. Integration adds account navigation, visible guest/account mode, contextual prototype-request links and a persistence boundary; no redesign, new dependency, WebGL scene, LLM, payment, messaging or certificate. Existing six e2e files/assertions are unchanged.

Auth/request visuals use the established light surface, typography and original connecting-path SVG, with a two-column editorial opening, direct labels, responsive single column and clear unavailable/prototype notices. Company/institution motifs use distinct accent contexts without fictional partnerships or commercial packages. Actual review caught and corrected missing light-surface inheritance and checkbox wrapping; contrast is tested rather than inferred from compilation.

## Architecture, schema and migration

See [complete schema](DATABASE_SCHEMA.md). `supabase/migrations/202612050001_account_foundation.sql` prepares four owner-FK tables: `account_profiles`, `account_growth`, `prototype_requests`, `request_limits`. All enable RLS. No duplicated milestone ledger, catalogue descriptions, fictional availability or client authorization role is stored.

One bounded versioned JSONB aggregate holds the existing 500-event/20-note/five-save/one-plan model with core preferences and a monotonic revision. This preserves atomic event/note/plan/report consistency for this small prototype; normalized analytics/large histories need a future forward migration. Zod-generated JSON-schema literals and catalogue IDs are checked against source in unit tests. SQL additionally checks event identity/kind/context, unique IDs, legacy-null dates, future-date allowance, note references and date order. SQL execution/extension compatibility remain unverified.

Account SDK use stays server-side. Existing installed versions are unchanged: Next 16.5.0, React 19.3.1, `@supabase/ssr` 0.12.7, `@supabase/supabase-js` 2.120.0 and Zod 4.6.7. Official cookie-SSR, password/recovery, RLS, JSON-schema and Next authorization guidance was reviewed; [sources and exact setup](SUPABASE_SETUP.md). The server validates Auth `getUser()` for every private operation, not `getSession()` or local mode flags. A narrowly matched proxy refreshes cookie sessions; public browsing does not run Auth or load its SDK.

## Guest/account persistence and synchronization

Guest local keys and all original behavior remain. If configured, a deferred fetch adapter loads the authenticated owner's account state; existing guest records are not uploaded. Account records stay in tab memory and the owner database, never the guest growth key. Public core preferences still obey explicit URL intent; only explicit preference actions persist account preferences, not hydration/restoration.

Same-tab writes serialize and use a revision plus mutation ID. The server validates expected account ID against the authenticated user before sending identity-bound SQL. Stale revisions conflict; there is no blanket last-write-wins. The latest unconfirmed draft stays only in memory with pending/failure feedback, unload warning, explicit private-JSON export and deliberate discard/reload. Identical last-operation retry is idempotent; a delayed older mutation after other changes can conflict. Durable offline persistence or automatic cross-device conflict merging is not claimed.

Focus/visibility refresh loads current data without replacing pending work; even pending tabs check session identity. Expiry removes private memory. Sign-in, successful recovery and sign-out clear retained account UI, broadcast session change to supported other tabs and perform full navigation. Expected-owner checks guard stale tabs at private mutation boundaries. Reflection/request editors reset on mode/account change. Edited account notes compare their original update timestamp; profiles compare revision and original name. Meaningful stale content is not silently overwritten. Actual multi-browser/backend behavior remains a Phase 8B test.

## Import, activities, plans and privacy

Account UI previews local event/save/note/plan counts. Import requires explicit consent; reflection upload, local-plan replacement and local-preference replacement have separate choices. Unchecked reflection text and unchecked plan are removed before the network request. The server recomputes the merge against current account state and revision. Existing account IDs/content win collisions, new IDs/save references union, over-capacity combinations reject without trimming, and repeated imports do not duplicate IDs. A deliberate later import can restore a saved local reference previously removed from the account. Original guest records remain after success/failure/decline.

Legacy dates remain null, never invented. Authenticated actions persist behind strict server/database validation; arbitrary milestone flags/owner fields are rejected. First Direction, First Discovery, First Voice, Thoughtful Step and Next Chapter use the unchanged Phase 7 evaluator/requirements. Timer sessions retain unique completion IDs; abandoned timers earn nothing. Reviews and plan reports remain explicit reversible self-reports, not independently verified skills or official qualifications.

Passport and Navigator use the same account record in account mode, retaining deterministic matching, selected-reference priority, saved-plan snapshots, explicit replacement, relevant next action and actual requirement evaluation. Save controls across discovery/audience/Constellation/Navigator/Passport share that boundary. Account mode is visibly distinct; optimistic/pending requirements are not a claim of confirmed server synchronization.

Notes require informed explicit save. Account copy explains upload/access across devices, plaintext/operator access and absence of end-to-end encryption. Guest notes remain local unless separately imported. Drafts, text in public URLs and ordinary application logs are avoided. Reflection edit/delete, saved removal, self-report reversal, growth clear and typed application-data clear are prepared. Wider clearing leaves the login identity and abuse counters; guest originals, downloads and provider backups are separate. Self-service Auth identity deletion is **not** implemented: ownership-verified project-owner deletion in Supabase Auth must be performed for this private development prototype. Establish a reachable verified deletion process/retention policy before real users. See [security/privacy](SECURITY_AND_PRIVACY.md).

## Prototype request workflows

Participation uses an existing known initiative reference with unverified availability. Institutional and company forms collect distinct organization context and allowed visitor intentions, not verified offered packages. Authentication, bounded fields, explicit prototype acknowledgement and a honeypot are required. No real submission was made.

Prepared SQL creates owner-scoped records with server timestamps and actual `stored`/`withdrawn` statuses only. A client UUID and content fingerprint prevent duplicate insertion; retries keep the same fields/operation, while explicitly editing starts a new operation with an uncertain-submission warning. Per-owner database limits allow three new requests/hour and twenty across conservative 24-hour buckets. These do not replace production IP/edge/CAPTCHA hardening.

Success text is shown only after database acknowledgement and says stored in this competition prototype, not delivered to InteractUp or confirmed participation. Account lists only owned latest requests, official-information links and actual withdrawal/deletion controls. No external email/contact, approval, partnership or response promise. Request read failures are surfaced; an absent withdrawal cannot fabricate a recorded withdrawn status.

## Security verification and limits

Prepared controls: strict Zod/SQL schemas; bounded JSON reader; same-Origin/Host/protocol and Fetch Metadata checks; secure local redirects; Auth user validation at every private operation; no administrative key; RLS and revoked direct mutations; empty-search-path fixed-owner RPCs; revision/name checks; no private cache; safe generic errors; database idempotency/quotas and explicit privacy/deletion.

Executed missing-configuration API tests verify fail-closed 503 responses, private/no-store headers, 403 cross-origin mutations and invalid callback rejection. Mocked adapter tests exercise serialized writes, conflict retention, guest/account separation, passive-preference non-upload and private-memory removal on expiry. Pure validation/import tests check hostile fields/IDs/dates, legacy dates, capacities, consent-sensitive merge semantics, plan replacement, request validation, redirects and generated SQL-schema/source consistency.

`supabase/tests/ownership.sql` prepares a transactional two-identity SQL policy test that rolls back. It has **not run**. Real JWT/cookie authorization, SQL function syntax/extension behavior, owner isolation through actual REST/RPC, signup/login/recovery/email, network interruption, request quotas, cross-device persistence and deletion remain **unverified**. There is no production-security certification or regulatory-compliance claim.

## Executed checks

- ESLint, TypeScript and credential-free production build passed. The final punctuation-only status correction was linted/built again successfully.
- Full production Playwright suite: **167 passed, one intentional mobile hero WebGL skip, 168 cases in 4.0 minutes**. All six pre-existing e2e files/assertions remain unchanged, preserving the earlier 155 passing cases. Six new account scenarios run on desktop and mobile Chromium (12 cases).
- After the final account-only surface-height/privacy wording adjustment, all **12 account browser cases passed again in 38.5 seconds**, including nine page contexts at seven widths, notice contrast >=4.5:1, labels/focus, missing configuration, same-origin protection, callback rejection, navigation and no external service requests. No production-auth claim is inferred from these local checks.
- **Nine pure validation/import/schema and mocked adapter tests passed** (latest run 2.9 seconds): bounded hostile input, canonical IDs/legacy dates, no unconsented-note merge, account collision preservation, explicit plan replacement/capacity rejection, prototype request validation, safe redirects, SQL-schema/catalogue parity, serialized/conflicting saves, passive-preference non-upload and private-memory clearing on expiry.
- Prepared SQL ownership tests: **not run**. Real signup/login/logout, email verification/recovery, actual database CRUD/import, two-account RLS, cross-device persistence, live quotas and deletion: **not run** because configuration is absent.
- Actual production visual capture: 63 new-page screenshots across seven widths, no overflow/canvas and zero recorded page/console errors. The separate 46.56-second boundary walkthrough recorded zero errors and used a real 30-second timer, without clock acceleration or seeded growth. Representative video frames were inspected.
- Generated evidence, browser reports and recordings remain ignored. No dependency/lockfile, historical audit, approved hero renderer or earlier test file changed.

Browser failures led to corrections, not weakened earlier assertions: actual Host comparison avoids NextURL's localhost normalization; helper text is separated from the password label; native input hydration guards prevent lost pre-hydration changes while buttons retain early keyboard focus/event replay. Actual visual review corrected contrast and checkbox wrapping. Account-switch, consent/draft reset, stale note/profile and request-retry safeguards were reviewed separately. Historical Phase 5/6/7 audits remain unchanged.

## Actual production performance

Three cold HTTP-cache local production samples per route, Chromium 1440x900 DPR2, unthrottled Windows; the hero uses its existing DPR cap and SwiftShader software GPU. Encoded response-body sizes are reported, not full network transfer. Phase 7 before-values are the recorded final Phase 7 production samples. This is an **unconfigured guest build**; authenticated loading, database latency and configured deferred-adapter cost require Phase 8B measurement.

| Measurement | Phase 7 | Phase 8A |
| --- | --- | --- |
| Homepage initial JavaScript | 174,190 B | 175,753 B (+1,563 B) |
| Constellation initial JavaScript | 169,602 B | 171,120 B (+1,518 B) |
| Passport initial JavaScript | 169,282 B | 171,650 B (+2,368 B) |
| Navigator initial JavaScript | 167,788 B | 169,627 B (+1,839 B) |
| Hero deferred 3D | 246,062 B | 246,062 B, unchanged |
| Homepage median interactive text LCP | 560 ms | 344 ms (312/344/380) |
| Homepage median scene readiness | 2.175 s | 2.065 s (2.065/2.019/2.248) |
| Constellation median interactive LCP / readiness | 256 / 372 ms | 248 / 403 ms |
| Passport median LCP / readiness | 156 / 266 ms | 164 / 269 ms |
| Navigator median LCP / readiness | 192 / 283 ms | 232 / 377 ms |
| Sign-in initial JS / median LCP | Not implemented | 187,810 B / 120 ms |
| Sign-up initial JS / median LCP | Not implemented | 187,810 B / 156 ms |
| Unconfigured account shell JS / median LCP | Not implemented | 191,164 B / 116 ms |
| Institution request shell JS / median LCP | Not implemented | 179,020 B / 172 ms |
| Company request shell JS / median LCP | Not implemented | 179,020 B / 184 ms |

Observed interactive CLS: homepage samples 0/0.003762/0; Constellation 0/0.001516/0. Passport, Navigator and all fifteen auth/account/request samples observed 0. Do not describe all routes as zero shift. Host-dependent timing improved in some routes and increased in others; these small local samples do not establish field performance or an optimization claim.

The hero retains 28,968 triangles/six draw calls including shadow passes, DPR 1.4987 and a stable idle frame count in all three runs. Constellation and growth routes have zero canvases and no frame requests/running animations after the measured settle/idle second. Growth/Constellation finite Motion still defers 3,171 B. New account/request shells likewise have zero canvases/running animations. The homepage remains the only WebGL scene.

Homepage initial chunks contained none of the inspected Supabase SDK or dedicated auth/request UI markers. Import boundaries keep the SDK/server validators out of public clients; the small mode channel accounts for a measured integration cost, not a claim of zero cost. Account navigation disables prefetch. No account API request was observed in the measured unconfigured shells; private API access intentionally returns 503. No actual database request or authenticated-loading measurement was possible. All helpers recorded zero page errors. Raw samples/conditions: `tmp/phase-8/performance-{home,constellation,growth,account}/performance.json`.

## Actual visuals and recording

Final production captures use the corrected light surface and readable notice/label contrast. All nine new page contexts were captured at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. Every document fitted its viewport width and contained zero canvases. Narrow/mobile, desktop, institutional/company, unavailable account and expired-link states were visually inspected; screenshots of an empty account are honest unavailable shells, not fabricated profiles.

- [Sign-in desktop](../tmp/phase-8/review/sign-in-1440.png) and [mobile](../tmp/phase-8/review/sign-in-390.png).
- [Sign-up desktop](../tmp/phase-8/review/sign-up-1440.png), [mobile](../tmp/phase-8/review/sign-up-390.png) and [320 px](../tmp/phase-8/review/sign-up-320.png).
- [Unavailable account](../tmp/phase-8/review/account-1440.png), [guest Passport](../tmp/phase-8/review/guest-passport.png) and [expired-link notice](../tmp/phase-8/review/expired-link.png).
- [Participation request](../tmp/phase-8/review/participation-1440.png), [institution desktop](../tmp/phase-8/review/institution-1440.png)/[mobile](../tmp/phase-8/review/institution-390.png), [company desktop](../tmp/phase-8/review/company-1440.png)/[320 px](../tmp/phase-8/review/company-320.png).
- `forgot-password-*`, `reset-password-*` and `privacy-*` captures; all widths/observations in [visual-review.json](../tmp/phase-8/review/visual-review.json). [Actual unavailable API response](../tmp/phase-8/review/unavailable-response.json).
- [46.56-second Phase 8A boundary walkthrough](../tmp/phase-8/review/phase-8a-boundary-walkthrough.webm): source discovery/save/review -> unavailable sign-in/signup -> guest Navigator/save -> real timer completion -> guest Passport/reflection/reload -> unavailable prototype submission -> unavailable account. [Recording observations](../tmp/phase-8/review/walkthrough-review.json). No live account operation appears.

Reproduce with `scripts/review-accounts.mjs` (use `REVIEW_URL=http://127.0.0.1:3100` for production), `scripts/review-account-performance.mjs` and existing hero/Constellation/growth performance helpers. Artifacts are ignored under `tmp/phase-8/`, not committed or available automatically in another clone. Last punctuation corrections affect only unconfigured-success/reset text, not the displayed capture states.

Authenticated Passport, actual import UI with a real owner, synchronized saves/plans, stored submission acknowledgements and the requested complete live account journey cannot be truthfully captured without Supabase configuration. No mocked success screens are substituted for them. The recording demonstrates real guest behavior and the explicit external boundary. No password/token or real third-party information is included. Physical devices, Safari/Firefox, full screen-reader behavior and field metrics remain outstanding.

## Handoff and exact next actions

Follow [SUPABASE_SETUP.md](SUPABASE_SETUP.md): create/select an owner-controlled development project; copy its public URL/publishable key into ignored `.env.local`, set `SITE_URL`; review/apply the single fresh migration; configure email confirmation, password policy, callback allowlists and actual email delivery; restart; use two dedicated controlled test accounts and execute the full Phase 8B checklist. Never paste secrets/test passwords into chat or Git. Record migration application and actual results before claiming integration. No remote reset/destructive SQL is authorized.

Repository-local Pooja `<poojaavijayakumar@gmail.com>`, intended private `origin/main`, authorized preparation message `Prepare Supabase backend and secure account architecture`. Review/stage only approved source, SQL, tests and documentation; no credentials, auth state or generated evidence. Final commit/push/hash/clean-tree evidence is reported after execution. No global Git change, AI trailer, history rewrite or force push.

Local development remains http://127.0.0.1:3000 with new `/sign-in`, `/sign-up`, `/account`, `/participate` and `/privacy`, plus all approved discovery/growth routes. **Stop at the external Phase 8B configuration boundary. Do not start Phase 9 or deploy.**
