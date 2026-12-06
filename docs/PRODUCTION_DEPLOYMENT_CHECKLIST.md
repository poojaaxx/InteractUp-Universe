# Production deployment checklist

Current status, 6 December 2026: Phase 10A free restricted guest deployment is authorized; Vercel Hobby account is owner-confirmed ready; project import/origin configuration is pending. Use the Phase 10A runbook below. No deployment, public-signup certification or repository visibility change has been performed. Earlier Phase 9 checklist gates remain context and are superseded where the selected guest-only release explicitly differs.

## Decision before any deployment

- [ ] Poojaa explicitly approves deployment and the intended Vercel project/account, GitHub integration and final HTTPS origin. Keep GitHub private unless reviewer visibility is separately approved.
- [ ] Decide whether judges receive guest-only access, owner-managed synthetic demonstration access, or verified public signup. Guest discovery/practice/Passport remain available without account creation.
- [ ] Confirm the organizer's actual rubric, deadline, video length/format, source visibility and AI disclosure requirements. Internal scores are not organizer approval.

## Reproducible Vercel-compatible build

1. Import the exact private poojaaxx/InteractUp-Universe repository and main branch only after approval. Framework preset: Next.js; project root: repository root; normal npm install/build; no static-export or separate Express server.
2. Select Node.js 24.x, matching package.json >=24 <25, with npm 11 and committed package-lock.json. Run npm ci, npm run lint, npm run typecheck and npm run build. Do not upgrade dependencies opportunistically or bypass peer conflicts.
3. Existing Next proxy, Server Actions/Route Handlers and Next/OG image generation require a normal Next server/runtime. Verify actual remote build/function behavior; a local build is compatibility preparation, not proof of a Vercel deployment.
4. Configure the three fields below privately for the intended environment, then rebuild. Never copy .env.local or .env.test.local into Git or upload test-account passwords as hosting configuration.

| Variable | Required value / boundary |
| --- | --- |
| NEXT_PUBLIC_SUPABASE_URL | Intended development/pilot project URL; public configuration, no administrative access |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Matching project publishable key; RLS remains mandatory |
| SITE_URL | Exact approved HTTPS application origin, no path/query/hash/userinfo; used for auth callbacks, canonical URLs, social metadata and Secure cookies |

No service-role key or database password is required. Never introduce a public service key. Keep preview and production environment selection deliberate; do not point an unreviewed branch at participant data. Use forward migrations for schema changes; the applied foundation must not be rerun or rewritten.

## Supabase and HTTPS

- [ ] After the actual origin is approved, set Auth Site URL to that origin and add exact /auth/callback, /auth/recovery and /auth/confirm redirect URLs. Retain needed local entries; do not use wildcard patterns or invent a future hostname.
- [ ] Keep email confirmation enabled. Verify real signup and recovery on the deployed origin in the initiating browser, including new-password success, old-password rejection and used-link rejection.
- [ ] Verify Secure + HttpOnly + SameSite=Lax cookies over HTTPS, server-side getUser ownership checks, private/no-store/Vary Cookie responses, normal guest bootstrap, refresh, sign-out and two-account isolation on the deployed instance.
- [ ] Validate the deployed CSP frame-ancestors/object-src/base-uri rules, MIME protection, callback no-referrer behavior and upstream request-log redaction. Development Next logging now omits /auth requests; hosting/proxy/provider logs require their own verified controls.
- [ ] Current robots/noindex intentionally prevent search indexing of the independent prototype. Metadata uses SITE_URL. No crawl sitemap is published while all routes are disallowed; only add a public-page sitemap if indexing is explicitly approved. Account/auth/request routes must remain out of indexing.

## Public signup: current blocker and minimal SMTP setup

Owner-confirmed development mail works for the owner's account. This does not establish mail delivery to arbitrary competition judges. Supabase's default sender is restricted to organization-team recipients and currently very low volume (documented as two messages/hour). Do not add judges as organization administrators to bypass this limitation, disable confirmation or imply that generic form feedback proves delivery.

Minimal recommendation: use an already approved SMTP provider with a verified sender domain and delivery enabled to intended recipients. Resend is one documented example, not an authorization to create/purchase a service. Its Supabase guide requires a verified domain and private API credential; the documented SMTP host is smtp.resend.com, port 465 and username resend. Enter the credential only in Supabase's private SMTP password field, never in frontend variables, Git or reports. Other providers are equally suitable if their sender/domain and recipient restrictions are satisfied.

Owner actions:

1. Choose an existing approved provider/account, an owned sender domain and a recognizable From address/name identifying this independent competition prototype.
2. Complete the provider's required DNS verification (including supplied SPF/DKIM records) and ensure the account is permitted to send beyond sandbox/owner-only recipients. Review DMARC and link tracking; avoid rewriting one-time Auth links.
3. In Supabase Authentication > Emails/Notifications > SMTP Settings, enable custom SMTP and enter sender name/email, host, port, username and private password from the provider dashboard. No purchase or credential sharing is required by this checklist.
4. Review Supabase and provider rate limits, bounce handling and abuse controls. Do not lower confirmation/security protections for a demonstration.
5. With consent, test a controlled mailbox outside the Supabase organization: delivered signup confirmation, link completion on the real origin, signed-in account loading, recovery, new/old password behavior and used-link rejection. Check spam/bounce outcomes. Report sanitized results only.
6. Until that succeeds, clearly treat unrestricted judge signup as blocked. Demonstrate the full guest journey; any prepared synthetic account access must be handled privately by the owner.

Sources reviewed 5 December 2026: [Supabase SMTP restrictions](https://supabase.com/docs/guides/auth/auth-smtp), [Resend Supabase SMTP](https://resend.com/docs/send-with-supabase-smtp), [Vercel Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

## Public-data and operational gate

- [ ] Establish a reachable, owner-verified login-account deletion process and public contact, responsibilities, retention and backup policy before real public users. App-data deletion intentionally retains the login identity, guest originals/exports and abuse counters.
- [ ] Review durable edge/IP abuse protection and CAPTCHA as needed, Auth quotas, provider backups/log retention, inactive abuse-counter cleanup and an incident contact. Existing per-owner quotas are prototype abuse mitigation, not production DDoS protection.
- [ ] Obtain content/brand permissions and confirm current programme availability before presenting any official offering. Existing original SVGs/procedural 3D and licensed local fonts are the permission-safe art strategy; no claimed member photos, partnerships or testimonials.
- [ ] Run deployed deep links, forms, mobile/landscape, keyboard/reduced-motion, errors, public cache behavior, private isolation and measured performance. Test actual Safari/physical devices and screen readers where practical; Playwright WebKit is not that evidence.
- [ ] After separate deployment approval and remote verification, proceed to the final Phase 10 walkthrough and submission artifacts. No final Word document is created in Phase 9.

## Phase 10A restricted free release runbook

Current authorization, 6 December 2026: Poojaa approved free Vercel Hobby deployment with an assigned vercel.app domain, **public guest mode and private authenticated testing**. This supersedes the earlier no-deployment phase boundary above. The existing Vercel Hobby account is owner-confirmed ready and linked to GitHub poojaaxx; project import/deployment has not occurred. [Current verification](PHASE_10_DEPLOYMENT_VERIFICATION.md).

1. Use the existing owner-confirmed Vercel Hobby account connected to GitHub poojaaxx, which owns InteractUp-Universe. Retain personal/Hobby use for this independent noncommercial competition prototype. Do not start a Pro trial, enter a paid plan or buy a domain. Hobby eligibility is subject to Vercel's current terms/quotas; this is not an official commercial InteractUp launch.
2. Dashboard > Add New > Project > Import Git Repository. If the private repository is absent, configure/install the Vercel GitHub App for the owner with access to **only** InteractUp-Universe. Keep GitHub private. Do not create another repository or application.
3. Project name interactup-universe; Next.js preset; root ./; Node 24.x; install npm ci (including build-time devDependencies), build npm run build, default framework output. The root package engines/lockfile are authoritative; do not upgrade libraries or use static export. Production branch is main (confirm Settings > Git / Environments after import). Keep Automatically expose System Environment Variables enabled so Vercel supplies its VERCEL marker to the build/runtime.
4. For the public guest release, leave NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY **absent in every hosted environment**, including inherited/shared variables. Do not upload/import environment files. Do not add synthetic user passwords, SMTP secrets, service-role keys or database passwords. Their existing local values remain untouched.
5. SITE_URL must be the **actual assigned and owner-approved HTTPS Production origin**. If Vercel displays the assigned domain before deployment, copy that origin exactly. If it is unavailable until import, attempt the initial build without SITE_URL: this app deliberately rejects a Vercel build without it, leaving a created project with no successful public application. Open that project's Settings > Domains, copy the assigned production domain, and set Settings > Environment Variables > SITE_URL for **Production**. No path, trailing route, query/hash/userinfo or localhost. Do not invent the hostname or use an unrelated example domain.
6. Redeploy main at the prepared release commit after saving SITE_URL (environment changes require a rebuild). If project-name availability changes the assigned domain, use the one Vercel actually lists. Do not change local .env.local or Supabase Site URL for this guest-only deployment. Supabase's existing local /auth/callback, /auth/recovery and /auth/confirm allowlist remains unchanged.
7. Settings > Deployment Protection: retain free Vercel Authentication / Standard Protection for preview/generated deployment URLs. The Production domain is public under this setting. Do not enable paid Password Protection, a trial/add-on, bypass tokens or a shared public test login. Keep Preview Supabase variables absent; private authenticated testing remains local. Any later authenticated Preview requires independent protection verification and exact SITE_URL/callbacks for that private origin; it must never be promoted/aliased onto the public guest domain.
8. Open the **Production domain** anonymously/incognito. Confirm no Vercel account is required, all guest features work, signup is explicitly unavailable, request actions are disabled, and no private records/session appear. Send only the public HTTPS domain, deployed Git hash and sanitized build outcome back for independent hosted verification. Never share dashboard cookies, access tokens, environment screenshots or actual Auth email links.

### Environment scope for the selected release

| Variable | Production guest deployment | Existing private local testing |
| --- | --- | --- |
| NEXT_PUBLIC_SUPABASE_URL | Unset | Preserve existing private local configuration |
| NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY | Unset | Preserve existing private local configuration |
| SITE_URL | Actual approved assigned HTTPS Production origin | Preserve http://127.0.0.1:3000 |

Both Supabase variables must be absent together; partial configuration fails validation. No new application environment variable is required. The VERCEL platform marker used by the guard is supplied by Vercel, not a credential to configure. Do not expose NEXT_PUBLIC values as confidential secrets: if later enabled, publishable configuration is intentionally public and must be protected by RLS. For this release it is omitted altogether.

### Signup and future authenticated hosting

Owner disabled Allow new users to sign up in the existing Supabase project; the public Auth settings independently confirmed disabled signup while email/password and confirmation remain enabled. Existing users still sign in privately. SMTP is not needed for the guest demonstration. Do not add judges to the Supabase organization or disable email confirmation to bypass mail restrictions.

Before a future public account release, resolve approved SMTP/sender and privacy/deletion/contact/retention requirements, then re-enable signup deliberately and test a controlled external mailbox. Brevo Free offers 300/day but its unverified/free-sender rewriting is temporary; official transactional setup calls for domain authentication. Resend's test domain cannot establish arbitrary-recipient delivery; use an owned verified domain if that option becomes available. No paid service or domain is required/purchased for the current guest release. Full comparison and sources are in the verification report.

Only after a real authenticated hosting origin is approved: set that origin as Supabase Site URL, add its exact /auth/callback, /auth/recovery and /auth/confirm URLs, retain local entries, avoid wildcards, set the matching environment SITE_URL and rebuild. Verify HTTPS Secure/HttpOnly/SameSite cookies, no-store/private caching, getUser/RLS isolation, recovery and sign-out. These hosted account checks do not apply to the intentionally disconnected guest deployment and are not marked passed.

## Phase 10B release gate

Poojaa authorized a focused compatibility/canonical fix and normal private main push with exact message Resolve hosted compatibility and finalize release verification. Verify Vercel success for the resulting SHA and confirm the existing Production domain actually serves the corrected /for/communities canonical and zero-speculative utility navigation. Run Chromium/Firefox/Playwright WebKit representative widths, real guest persistence/practice and isolated cold/warm network measurements after deployment. Preserve all guest restrictions and private local credentials; no SMTP/signup/paid service. Record owner-confirmed physical Windows/Chrome separately from browser emulation; actual Safari/mobile hardware is not available. See [Phase 10B ledger](PHASE_10_DEPLOYMENT_VERIFICATION.md).

### Phase 10B gate outcome

- [x] Focused fix commit 4d9edb0709cfd1d26358025067dfd8c36ef7e917 pushed normally to private main with Poojaa author/committer; exact requested message used.
- [x] Independent Vercel success for that SHA; owner confirms Ready/Production/main/source/domain. Existing URL: https://interact-up-universe.vercel.app.
- [x] Hosted corrected self-canonicals and utility navigation; 29 regressions passed/one intentional skip; 285 three-engine representative route-width views passed with zero errors/overflow.
- [x] Actual guest timer/save/plan/reflection/reload/cleanup and WebKit link-driven persistence/restrictions passed. Eleven security probes and 47 scoped public-resource credential comparisons passed.
- [x] Cache-empty and resource-cache-disabled warm-DNS performance recorded separately, including constrained runs and retained earlier slow-DNS evidence.
- [x] Owner-confirmed physical Windows/Chrome Incognito guest checks passed; loading impression fast and smooth. This does not cover physical mobile or actual Safari.
- [ ] Physical mobile/actual Safari, complete screen-reader and real-user performance coverage remain unavailable/outstanding; no blanket compatibility guarantee.

Restricted guest demonstration is technically ready within these limits. Private local Supabase remains preserved; public account services/signup remain unavailable, email confirmation/RLS unchanged. No SMTP, purchase, final Word/video/submission folder, external submission or repository visibility change. A documentation-only follow-up records post-deployment results without amending the published fix commit; verify its normal push and automatic Vercel status before reporting completion.
