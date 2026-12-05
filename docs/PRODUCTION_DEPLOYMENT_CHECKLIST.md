# Production deployment checklist

Phase 9 preparation only. No deployment, public-signup certification, repository visibility change or unknown-domain redirect update has been performed. Keep the local preview working. Reviewed 5 December 2026, Asia/Kolkata.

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
