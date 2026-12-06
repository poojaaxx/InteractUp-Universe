# Phase 10A deployment preparation and verification

6 December 2026, Asia/Kolkata. Owner: **Poojaa**. Status: preparation verified locally; deployment requires the owner's project import/origin configuration. No hosted URL exists in the verified record. Do not infer deployment from a local build.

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


Hosted URL: **not assigned/verified**. Vercel Hobby/GitHub account: **owner-confirmed ready**. Project import/origin: **owner action required**. Hosted functionality, headers, Secure cookies, cross-browser/mobile, normal/constrained performance and any external-recipient email: **not run**. The intended deployment commit and final Git verification are reported at handoff; no self-referential release hash is fabricated here.

## Hosted acceptance gate after URL handoff

Check the public Production domain without Vercel login in a fresh profile: homepage headline/CTAs, actual WebGL and static fallback, goals/navigation/mobile account control, graph/directory/search/filters, all six audience routes, Navigator save/replace, real elapsed practice and guest Passport reload/reflections/reset. Verify unavailable signup/recovery/request actions, zero Supabase/other private-data calls, no session cookies, guest-mode disclosures, internal links, 404, metadata/share image, noindex/robots and callback/header behavior. Check Chromium/Firefox/WebKit and required widths; distinguish emulation from physical devices.

Repeat the same normal/constrained lab method on HTTPS for LCP/CLS/scene readiness/initial/deferred JS and idle rendering, while recording cold/warm cache and provider region effects. None of the local numbers are hosted/field measurements. Keep synthetic private Auth/RLS/import/request tests on the local configured origin until a protected authenticated environment is deliberately approved and verified; previous Phase 8B/9 evidence remains historical, not new hosted proof.

## Sources reviewed 6 December 2026

- [Vercel Hobby](https://vercel.com/docs/plans/hobby), [deployment protection](https://vercel.com/docs/deployment-protection), [GitHub import](https://vercel.com/docs/git/vercel-for-github), [Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [build configuration](https://vercel.com/docs/builds/configure-a-build).
- [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [signup/confirmation settings](https://supabase.com/docs/guides/auth/general-configuration).
- [Brevo free limits](https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan), [SMTP setup](https://help.brevo.com/hc/en-us/articles/7924908994450-Send-transactional-emails-using-Brevo-SMTP), [sender rewriting limits](https://help.brevo.com/hc/en-us/articles/14925263522578-Comply-with-Gmail-Yahoo-and-Microsoft-s-requirements-for-email-senders).
- [Resend pricing](https://resend.com/pricing), [Supabase SMTP integration](https://resend.com/docs/send-with-supabase-smtp), [Google app-password requirements](https://support.google.com/mail/answer/185833).

Stop at owner Vercel configuration/URL handoff. No paid service/domain, repository visibility change, final Word/video or external competition submission.
