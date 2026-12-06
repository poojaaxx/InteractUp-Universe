# Phase 10A deployment preparation and verification

6 December 2026, Asia/Kolkata. Owner: **Poojaa**. Status: deployed restricted guest Production at **https://interact-up-universe.vercel.app**; independent hosted verification is recorded in the follow-up below. Earlier preparation checkpoints remain historical.

## Approved release and baseline

Phase 9 is approved (internal assessment 81.9/100, not an organizer score). The actual clean starting main and matching remote were 850aa3a38dc0148e56c2910493a07636be6dda22, including the subsequent owner-name correction. The Phase 10A attachment's older 962d3ba reference and previous author spelling do not authorize reverting that correction. Both effective Git identities are Poojaa with the existing email. GitHub CLI verified the exact poojaaxx/InteractUp-Universe repository as PRIVATE; no history rewrite, branch or visibility change.

Poojaa explicitly selected a free restricted public guest demonstration using an assigned vercel.app domain. The owner confirms an existing Vercel Hobby account connected to GitHub poojaaxx is ready; no project import/deployment, SMTP provider or owned sender domain is configured yet. Public Production must leave BOTH Supabase variables unset. Existing accounts and local authenticated testing stay connected to the existing project through ignored local configuration. The owner disabled new signups; an independent read of public Auth settings confirmed signup disabled, email sign-in enabled and confirmation required. No private user/SMTP/admin metadata was retrieved. Existing redirects/users/passwords remain unchanged according to the owner.

## Changes and compatibility review

- Added a server-side origin guard: Vercel requires an explicit public HTTPS SITE_URL; absent/HTTP/localhost origins fail before a release can silently use local metadata or authentication redirects. Local credential-free defaults remain. Seven new unit cases exercise this contract alongside the existing validation/adapter suite.
- Guest auth notices explicitly say public signup is temporarily unavailable. Disabled submit actions, normal discovery and guest storage remain. A missing configuration never confirms a save/submission to a backend.
- Existing Next App Router/proxy/Route Handlers, Supabase SSR getUser checks, HttpOnly/SameSite cookies, HTTPS Secure behavior, RLS, strict validation, quotas, no-store/private responses, callback no-referrer headers and canonical metadata remain. No migration, new dependency, 3D redesign or password/confirmation weakening.
- Node engines require 24.x, npm 11 and the committed npm lockfile. Vercel lists Node 24.x; exact local patch versions are not guaranteed remotely. Use the Next.js preset, repository root, npm ci, npm run build and default output. Do not use static export or omit development dependencies needed for build.
- Public guest builds do not initialize the account bridge and have no Supabase SDK/database request requirement. The existing local integration is preserved; no real environment file was changed or uploaded; .env.example contains only blank fields and sanitized deployment comments.

## SMTP decision

No SMTP is required for this guest release because public account creation and account-backed forms are unavailable. No sender domain/service purchase or account creation was performed. Supabase default mail remains unsuitable for arbitrary judges: it is restricted to project-team recipients, two messages/hour and best-effort delivery. Previous genuine owner email evidence remains owner-confirmed local evidence, not new hosted email verification.

| Option | Requirements / free allowance | Decision |
| --- | --- | --- |
| Brevo Free | Account verification/transactional access and verified sender; 300 messages/day. Official transactional setup calls for domain authentication. Temporary compliant-address rewriting is a stopgap, not reliable permanent domain-free delivery. SMTP uses dashboard login plus SMTP key, never the account password | Consider only after approved sender setup and controlled external-recipient delivery tests; no account created |
| Resend Free | Verified owned sender domain and private SMTP/API credential; pricing lists 100/day, with a free monthly quota to confirm in the selected account. SMTP relay available. Test-domain delivery to oneself is not public recipient delivery | Suitable if a domain already becomes available; do not buy one for this release |
| Existing dedicated Gmail SMTP | Domain purchase unnecessary; eligible account needs 2-Step Verification and an app password. Google discourages app-password use where alternatives exist; sending/abuse restrictions apply | Evaluated as an owner-controlled low-volume fallback, not a verified public Auth delivery service or a reason to expose a personal mailbox |

Provider-specific credentials must live only in Supabase's private SMTP settings, never Vercel/frontend/Git/chat. Sender identity, quotas, recipient permission and actual delivered signup/recovery must be verified before enabling arbitrary-recipient accounts. No SMTP value or delivery outcome is invented.

## Owner dashboard boundary

Follow the numbered [Phase 10A runbook](PRODUCTION_DEPLOYMENT_CHECKLIST.md#phase-10a-restricted-free-release-runbook). Use the owner-confirmed existing Vercel Hobby account linked to poojaaxx, authorize only the intended private repository, import one project named interactup-universe, configure Node/build, keep Supabase variables absent in Production AND Preview, and obtain the actual assigned domain from Vercel. No assumed domain is entered in this report.

Set Production SITE_URL to that actual approved HTTPS origin and redeploy the prepared main commit. If the initial import cannot assign/display a domain until a build attempt, the missing-SITE_URL build intentionally fails closed; use the created project's Settings > Domains to obtain its assigned domain, set SITE_URL and redeploy. Do not invent a URL, use localhost to bypass the guard or upgrade the plan. Private-repository deployment author must be linked to the Hobby owner through their GitHub integration.

Hobby Standard Protection protects preview/generated deployment URLs but leaves the production domain public. Judge guest access must use the assigned Production domain, confirmed in an incognito browser. Do not put live Supabase settings in a Production deployment and assume its generated URL's protection secures its public alias. Keep private authenticated testing local for this release; a future protected Preview requires its own verified access and exact-origin setup.

## Privacy and permissions

Public guest users can explore all six audience guides, source-linked catalogue/Constellation, Navigator, guest Passport and real speaking practice without registration. Guest reflections are plaintext local browser data after explicit save, not confidential or synchronized account data. Prototype forms remain unavailable; nothing is sent to InteractUp. Existing accounts/records are never seeded into public pages. The independent attribution uses Poojaa, with original code-native art and OFL local fonts; no new official logo/photo/story permission is asserted.

Before offering public accounts: establish a reachable verified identity-deletion/contact process, owner-approved retention/backups/log responsibility, appropriate abuse protection, sender/SMTP verification and current content/brand permission review. Existing app-data deletion does not erase Auth identity, guest originals, exports/backups or all abuse counters. Public guest release does not assert all full-service privacy gates are satisfied. Use no shared public account or real private records for demos.

## Verification ledger

| Layer | Actual result | Scope |
| --- | --- | --- |
| Baseline/configuration | Clean main/local-remote equality/private remote/Poojaa identities verified; local env fields present and Auth reachable without value output | Before edits; credential scan excludes real values from reports |
| Static/build | ESLint, TypeScript and configured baseline production build passed; credential-free production build and final notice rebuild passed | Local Node 24, not a remote Vercel build |
| Unit contracts | 18 passed in 7.8 s, including seven new real-function origin cases | Existing validation/import/schema plus mocked adapter; no hosted claim |
| Complete guest regressions | 213 passed, one intentional mobile WebGL skip; 214 cases, 6.4 min | All prior assertions preserved; full run preceded the final notice sentence |
| Final affected notice/account/accessibility | 14 passed in 41.5 s against the rebuilt final guest production server | Overlapping subset, not 14 additional independent product cases |
| Three-browser guest release sweep | Chromium, Firefox and WebKit each passed 38 route/width views (19 routes x 390/1440), 114 total; account menu/Escape, explicit disabled signup, guest Passport | Local production/emulation; zero uncaught errors, external requests, account API requests or Auth cookies in each engine |
| Existing private integration | Actual synthetic B sign-in, owner state read, visible global sign-out and subsequent private HTTP 401 passed after signup restriction | Local configured browser/API with real hosted Auth/database; no private writes, import, request creation or mail |
| Supabase signup restriction | Fresh public Auth settings confirm disabled signup, enabled email/password and required confirmation | Owner configured; independently read; admin SMTP/SQL metadata not claimed |
| Visual evidence | Regenerated signup notice screenshot reviewed; browser captures/report under tmp/phase-10a | Synthetic/no account data; ignored artifacts |

The Windows guest test server stalled during teardown after all assertions; stopping only its known port-3100 process allowed the runner to finish with exit 0. Firefox/WebKit initially had browser-cache-path setup failures; subsequent route sweeps incorrectly rejected normal cached HTTP 304 responses. The harness now accepts 200 or 304 and independently requires visible main content; all three final engine sweeps passed. The first private smoke attempt returned a generic failure; an unchanged-app retry with phase diagnostics passed. No unexplained preliminary failure is counted as a pass or concealed by weakening an application assertion.

### Local performance investigation

Local credential-free production, installed Chrome, 1440x900, software GPU. Three reduced-motion/static samples, three normal-motion samples, one constrained CDP sample (4x CPU, 150 ms latency, 1.6 Mbps down / 0.75 Mbps up). These are neither deployed measurements nor field Core Web Vitals.

| Mode | Median LCP | CLS | Scene readiness | Encoded JS |
| --- | ---: | ---: | ---: | ---: |
| Static/reduced motion, 3 samples | 392 ms | 0 | Not initialized | 176,790 B |
| Interactive, 3 samples | 384 ms | 0 | 1,977 ms | 422,852 B |
| Constrained, 1 sample | 3,772 ms | 0 | 10,973 ms | 422,852 B |

Deferred 3D remains 246,062 B. All interactive/constrained samples stopped rendering at rest; all seven made zero account/API or external requests. Guest mode avoids the configured account bridge/bootstrap rather than weakening authorization. Headline/CTA visibility was asserted independently of scene readiness, and static SVG is retained until a ready renderer replaces it. No extra image/model/HDRI/font or initial 3D preload was introduced.

Compared with Phase 9's single constrained sample (3,720 ms LCP / 10,434 ms scene), this is not a measured slow-network improvement; sample/system/environment differences prevent a causal speed claim. The retained 350 ms deferred capability check is a small part of the roughly 11 s constrained scene time. Eager-loading the 246 KB scene or lowering geometry/material quality was rejected: the initial semantic experience and meaningful static artwork already work while deferred initialization completes. No low-risk evidence justified changing the approved sculpture. Hosted CDN/cache/CPU measurements on the actual origin remain necessary. Evidence: tmp/phase-10a/performance.json, browser-results.json, auth-public-settings.json and private-auth-smoke.json.


Historical pre-deployment checkpoint: URL/project import and all hosted checks were pending at preparation handoff. The actual live URL and executed hosted follow-up below supersede this checkpoint. The intended deployment commit and final Git verification are reported at handoff; no self-referential release hash is fabricated here.

## Hosted acceptance gate after URL handoff

Check the public Production domain without Vercel login in a fresh profile: homepage headline/CTAs, actual WebGL and static fallback, goals/navigation/mobile account control, graph/directory/search/filters, all six audience routes, Navigator save/replace, real elapsed practice and guest Passport reload/reflections/reset. Verify unavailable signup/recovery/request actions, zero Supabase/other private-data calls, no session cookies, guest-mode disclosures, internal links, 404, metadata/share image, noindex/robots and callback/header behavior. Check Chromium/Firefox/WebKit and required widths; distinguish emulation from physical devices.

Repeat the same normal/constrained lab method on HTTPS for LCP/CLS/scene readiness/initial/deferred JS and idle rendering, while recording cold/warm cache and provider region effects. None of the local numbers are hosted/field measurements. Keep synthetic private Auth/RLS/import/request tests on the local configured origin until a protected authenticated environment is deliberately approved and verified; previous Phase 8B/9 evidence remains historical, not new hosted proof.

## Sources reviewed 6 December 2026

- [Vercel Hobby](https://vercel.com/docs/plans/hobby), [deployment protection](https://vercel.com/docs/deployment-protection), [GitHub import](https://vercel.com/docs/git/vercel-for-github), [Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [build configuration](https://vercel.com/docs/builds/configure-a-build).
- [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [signup/confirmation settings](https://supabase.com/docs/guides/auth/general-configuration).
- [Brevo free limits](https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan), [SMTP setup](https://help.brevo.com/hc/en-us/articles/7924908994450-Send-transactional-emails-using-Brevo-SMTP), [sender rewriting limits](https://help.brevo.com/hc/en-us/articles/14925263522578-Comply-with-Gmail-Yahoo-and-Microsoft-s-requirements-for-email-senders).
- [Resend pricing](https://resend.com/pricing), [Supabase SMTP integration](https://resend.com/docs/send-with-supabase-smtp), [Google app-password requirements](https://support.google.com/mail/answer/185833).

The preparation stopped at the owner Vercel configuration/URL handoff. The owner subsequently deployed and authorized hosted verification below. No paid service/domain, repository visibility change, final Word/video or external competition submission.

## Hosted verification follow-up - 6 December 2026

Live HTTPS origin: **https://interact-up-universe.vercel.app**. Owner reports Ready, Production, main, Hobby and 47-second deployment duration. SITE_URL uses the assigned origin; Supabase variables remain absent. Ready/environment/plan/duration are owner-confirmed dashboard facts; HTTP availability and the checks below are independently exercised. Expected application release: ef70bac303a2c16ad7f74443de733002724c9a72. GitHub's commit-status API independently returned Vercel/success for that exact SHA and the matching Vercel project; Poojaa subsequently confirmed that ef70bac is associated with the Ready Production deployment serving this domain and that the Vercel build logs confirm the approved source commit and successful deployment. This alias/build-log evidence is owner-confirmed, complementing the independent GitHub status check. The deployed temporary-signup notice and corrected Poojaa attribution also match this release.

### Executed hosted results

All checks below target the actual HTTPS Production domain, using fresh guest profiles and synthetic browser-local data. No Vercel authentication bypass, account credentials, real participant record or Supabase key is used in hosted workflows.

| Layer | Actual hosted result | Evidence / limit |
| --- | --- | --- |
| Public access and routes | Anonymous HTTPS 200 on all 19 requested page contexts, including all six audience routes, Passport, Navigator, auth/account/privacy and three prototype form contexts | 17 distinct page paths; no Vercel login gate on Production |
| Full guest browser regressions | **213 passed, one intentional mobile WebGL skip**, 214 cases, 10.9 minutes; zero failed/flaky cases | Hosted-only ignored test copy changes six loopback-origin request-prefix checks to the actual HTTPS origin and increases remote timeouts; product assertions retained |
| Accessibility | Zero axe A/AA violations in 38 hosted route/viewport states and the guest account panels | Automated visible-state checks, not a complete screen-reader or WCAG-conformance audit |
| Genuine guest journey | Reference save/review, generated-and-deliberately-saved plan, real pause/reset and **30,159 ms** actual timer completion, Passport/reflection persistence across reload and another tab, cancel/confirm deletion all passed | Seven concluding checks in one real workflow; no clock simulation or seeded achievement; zero uncaught errors/account API/external requests; only synthetic local data cleared |
| Hero | Actual hosted Chromium WebGL scene responds to goal changes, rests after transitions and toggles to static view; reduced motion and injected unavailable/throwing WebGL preserve SVG/HTML tasks | Software GPU/emulation. The mobile skip is intentional; mobile uses static art |
| Constellation and audiences | Search, filters/reset, graph/directory parity, related references, history/URL/local context, all six audience interactions and organization pathways passed existing hosted regressions | Published references remain five source-linked entries with unverified current availability |
| Chromium / Firefox sweep | Each passed 133 page/width views across 320/375/390/768/1024/1440/1920; visible main content, no document overflow, account menu/Escape, unavailable signup and guest Passport | 266 combined rendered views, zero uncaught/console errors, external/account API requests or Auth cookies |
| WebKit sweep | All 133 page/width layouts completed without overflow and guest isolation remained intact, **but the sweep failed its uncaught-error check**; a diagnostic full rerun recorded 10 page errors | Separate two-width diagnostic identified same-origin Next RSC prefetch fetch/access-control errors, not private data calls; no clean WebKit sign-off |
| Link-driven mobile WebKit | Mobile Explore menu, Constellation save, Navigator plan save, Passport reload, disabled request and signup flows completed | Three background RSC prefetch page errors also occurred during this genuine interaction sequence. Functional completion does not erase the console/error limitation |
| HTTP/security | 18 read-only responses passed 121 header/origin/reflection assertions; normal TLS validation and HSTS present, no sampled response sets an Auth cookie | Assertion count is not 121 independent tests. Explicit framework/API probes include expected unavailable/404 responses |
| Private boundary | Bootstrap returns guest 200 with private/no-store and Vary Cookie; protected state returns 503. Existing hosted regression probes confirm same-origin private mutations unavailable and cross-origin mutations rejected with 403 | No account persistence, import or backend requests are exposed by ordinary guest UI; 503 means disconnected, not authenticated |
| Callback safety | Invalid signup/recovery/confirm links return 307 to the actual HTTPS /sign-in?link=expired, private/no-store and no-referrer, omitting supplied probes | Fixed invalid inputs only; no genuine email token, mail delivery or authenticated HTTPS-cookie claim |
| Static/private files | robots/icon/social image return 200; unknown route and /.env.local, /.env.test.local, /.git/config return 404 | No private file contents exposed or retained |
| Metadata and links | Titles/descriptions present, 17 distinct titles across 19 contexts (three form-kind queries share their page title); 17 discovered internal paths and all collected fragments work; 28 linked static assets return 200; correct HTTPS metadata origin, independent attribution and noindex/robots retained | Nine of ten canonical targets work; the Communities canonical defect below remains. Sharing PNG fetched and visually reviewed with Poojaa credit |

### Security observations and boundaries

The deployed responses retain CSP frame-ancestors none / object-src none / base-uri self, MIME nosniff, strict-origin-when-cross-origin on public pages and stronger no-referrer on callbacks. Vercel supplies HTTPS HSTS max-age=63072000 with includeSubDomains/preload. Private APIs/callbacks remain no-store; private API responses vary on Cookie. No tested response redirects to localhost or reflects supplied invalid callback codes. Guest snapshots have no Supabase session cookie and normal page traversal makes no account API or external service requests.

This demonstrates the selected disconnected guest boundary, not a penetration-test certification, public Auth/RLS/deletion-operation sign-off or administrative inspection of Vercel environment values. Supabase variables being absent, Hobby/environment/Ready/duration and unchanged local redirects are owner-reported dashboard configuration; observed unavailable endpoints and zero guest account traffic corroborate the selected mode. SMTP/arbitrary-recipient email remains unverified and public account operation stays unavailable. Do not enable public accounts to make these intentionally unavailable workflows appear passed.

### Hosted synthetic performance

Measurements use installed desktop Chrome, 1440x900, software GPU and fresh contexts against a CDN already warmed by verification. The constrained profile adds 4x CPU slowdown, 150 ms latency, 1.6 Mbps down and 0.75 Mbps up. These are hosted synthetic observations on this execution network, not physical-device or field Core Web Vitals.

| Connection/profile | Samples | Median text LCP | Median CLS | Scene readiness | Encoded JavaScript |
| --- | ---: | ---: | ---: | ---: | ---: |
| Fresh context, static/reduced motion | 3 | 10,780 ms | 0.00058 | Not initialized | 180,920 B |
| Fresh context, interactive | 3 | 10,020 ms | 0 | 11,722 ms median | 433,688 B |
| Fresh context, constrained interactive | 1 | 13,324 ms | 0.00418 | 21,837 ms | 433,688 B |
| Warm DNS/connection, browser resource cache disabled, interactive | 3 | 636 ms | 0 | 2,413 ms median | 433,688 B |
| Warm DNS/connection, browser resource cache disabled, constrained | 1 | 5,712 ms | 0 | 12,923 ms | 433,688 B |

All sampled interactive scenes stopped rendering at rest; normal guest samples made zero account API/external requests. The observed enabled-3D script increment is 252,768 B over the hosted static profile. This is the measured hosted transfer/build split, not a claim that geometry or dependencies changed. Prior local byte/timing figures are retained as their own environment, not reused as hosted proof. Response HTML reported CDN HIT in the sampled runs.

The poor fresh-context timings were investigated rather than omitted. A navigation timing trace measured **9,192 ms DNS lookup**, approximately 130 ms connection/TLS, and **67 ms from request start to first response byte**; scripts/CSS then took roughly 129-243 ms each in that sample. The next same-context route received its first byte at 57 ms; a homepage revisit received it at 62 ms. Warm measurement samples had zero DNS duration and normal request-to-first-byte intervals of about 60-76 ms. This points to a major cold browser DNS condition on this execution network, rather than proving nine seconds of server processing. It does not establish every judge's DNS behavior. Both cold and warm results remain reported, and warm constrained rendering is still materially slow. Verify fresh incognito visits on the owner's and representative real-device networks before final performance sign-off; do not advertise the best warm sample as a universal guarantee.

### Browser failures, evidence and remaining acceptance gates

The main hosted Chromium suite completed without retries or failed assertions. Its practice regressions include explicitly clock-controlled browser tests; the separate genuine workflow above supplies actual elapsed-timer evidence. Root canonical serialization without a trailing slash was normalized by URL origin when checking metadata; its target works. A diagnostic WebKit journey first stopped on an incorrect Explore/footer locator, then completed with actual controls; that harness mistake is not a product failure. WebKit prefetch page errors remain a genuine observed limitation and were not filtered out. Direct read-only HTTP probes of the corresponding RSC endpoints returned 200 text/x-component without cross-origin redirects, so the underlying WebKit cancellation/prefetch/access-control cause is not conclusively established by the error text alone.

Ignored evidence root: tmp/phase-10-hosted/. Reports include regression-results.json, browser-initial-results.json, webkit-results.json, webkit-diagnostic.json, webkit-interactions.json, genuine-journey.json, http-results.json, header-assertions.json, metadata-links.json, performance.json, performance-diagnostic.json, connection-diagnostic.json and warm-performance.json. Captures include --1440.png / --390.png, all six -for-*-1440/390.png route compositions, -constellation-1440.png, -navigator-390.png, genuine-guest-passport.png, signup-chromium.png, hero-interactive.png and social-card.png. Actual live captures of these major experiences were reviewed; no large artifacts or synthetic progress are committed. No final submission video was created.

Recommendation: the restricted guest demonstration is publicly usable and its core hosted Chromium/Firefox journeys pass. **Hold full cross-browser/final competition sign-off** for the WebKit prefetch-error investigation, the small Communities canonical correction and representative cold-network/device checks. The original verified deployment's source-to-Production-domain binding is now owner-confirmed from Vercel deployment/build logs, complementing the independent GitHub success status for the approved SHA. That verification gate is resolved; the WebKit, canonical and network/device follow-ups remain open. This is a documentation-only follow-up: no application code, credentials, data, security setting or deployment configuration was changed. A normal documentation push may trigger an automatic Vercel build of the same application source; the verification release SHA above remains the application baseline.

### Confirmed metadata follow-up

The working Communities route /for/communities advertises /for/participants as canonical; that target returns 404. The audience metadata generator uses content.id where the public pathname uses content.slug. Record a future one-line canonical correction and deployed recheck. All pages currently retain noindex/nofollow and robots disallows crawling, so this does not prevent guest use; metadata is not marked wholly defect-free. This verification/documentation task does not silently alter deployed application code.

No live account, import, actual registration, submission forwarding, email delivery or database-write verification is claimed for this deliberately disconnected public guest environment. Existing private local/hosted-service Phase 8B/9 evidence remains distinct. Do not enter real account credentials or private reflections into this public demonstration for testing. Final submission materials and repository visibility remain unchanged.

## Phase 10B focused compatibility release - 6 December 2026

Poojaa authorized fixes on clean main at 87ff1299355134a3af23630e16e7c6639d16823d. The deployed baseline application is ef70bac303a2c16ad7f74443de733002724c9a72, with the subsequent documentation commits preserving its source. Existing Phase 10A findings above remain historical evidence. Production remains https://interact-up-universe.vercel.app, restricted guest mode, no public Supabase values/signup/SMTP and no new service/domain.

### Reproduced cause and scoped resolution

The unmodified production utility surfaces automatically prefetched Home/sign-in/signup/recovery/Passport destinations, while the shared discovery ContextLink already used prefetch=false. A settled native trace observed 40 prefetch requests and no errors; timing alone does not make every prefetch fail. A controlled WebKit trace delaying real prefetch requests by four seconds while navigating between utility surfaces reproduced 15 speculative requests, 14 cancellations and eight page errors. Failed requests reported Load request cancelled; native page errors reported same-origin RSC fetches refused due to access-control checks before pagehide. Earlier ordinary hosted sweeps and a real link-driven journey also observed this error class.

This is a background-prefetch/navigation teardown race in the exercised Playwright WebKit/Windows environment, not evidence that the server needs permissive CORS or that private data is exposed. Direct RSC responses were same-origin HTTP 200. The upstream Playwright report linked below describes the same failure class; its status is not a substitute for this application reproduction. Ordinary destination pages and saved progress still worked, but the errors were genuine and retained.

The fix sets prefetch=false on the remaining 29 account/auth/privacy/breadcrumb/error-recovery utility links in ten files. Existing discovery links were already intent-driven. All links remain Next Link anchors with the same href, client-side navigation, keyboard behavior, history and cache reuse; no handler swallows page errors or suppresses logging. No UA sniffing, blanket native-navigation replacement, CORS relaxation, framework upgrade or dependency was introduced. This avoids the unnecessary speculative requests rather than hiding their failures. The same delayed trace on the fixed local production build recorded zero prefetches/cancellations/page errors.

Communities canonical generation now uses content.slug, matching /for/communities, rather than the internal participants ID. All six audience route canonicals and homepage/Constellation/Navigator/Passport are checked for exact pathname, origin, empty query and HTTP 200. Data/preference/database identifiers are unchanged.

Two new behavior scenarios run in desktop/mobile Chromium: exact self-canonical targets, and zero speculative utility requests with working sign-in/Passport navigation. All four cases failed against the unchanged baseline for the confirmed defects before the fix. No prior assertion was weakened.

### Phase 10B verification ledger

Local lint, strict TypeScript, 18 existing unit contracts and credential-free production build passed. Full guest regressions: **217 passed, one intentional mobile WebGL skip**, 218 cases, 12.0 minutes. The four new cases failed before and passed after the fixes. Chromium/Firefox/WebKit each passed 95 local route/width views (19 contexts x 320/390/768/1024/1440), zero uncaught/console errors, external/account API requests or Auth cookies. These are 285 views, not extra test cases. A real private-local synthetic B sign-in, owner state read, visible global sign-out and private 401 passed with no writes/import/mail; the first attempt exceeded its default account-readiness expectation, so the diagnostic allowed the existing loading state up to 20 seconds without changing application behavior. Windows test-server teardown again stalled after all assertions; stopping only that known test server allowed exit 0. Hosted verification follows the automatic deployment and is not claimed by these local results.

Owner reports only a physical Windows laptop with Google Chrome is available. A final physical desktop checklist will be supplied after the fixed deployment. Tablet/mobile checks here use browser emulation; actual iOS/Safari/Android devices are unavailable and cannot be claimed as tested.

Sources reviewed 6 December 2026: [Next Link prefetch contract](https://nextjs.org/docs/app/api-reference/components/link#prefetch), [upstream Windows/WebKit cancellation report](https://github.com/microsoft/playwright/issues/42823). No final Word/video/submission folder or repository visibility change.
