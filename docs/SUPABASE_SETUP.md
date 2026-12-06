# Supabase setup - Phase 8A to Phase 8B

Phase 8A historical handoff on 5 December 2026: no `.env.local`, no nonblank Supabase process variables, no connected project or database tooling. The application builds/runs without credentials. No migration was applied and no live account, email, database write, import or RLS result is claimed.

## Exact owner actions

1. Sign in to your own [Supabase dashboard](https://supabase.com/dashboard). Create/select a dedicated development project for this private competition prototype. Review region, plan and quotas yourself; no project or paid service was created by this task. Keep the database password privately in your password manager, not this repository or chat.
2. In the project **Connect** dialog (or Settings > API Keys), copy the **Project URL** and browser-safe **publishable key** beginning `sb_publishable_`. This preparation intentionally accepts the modern publishable key, not a secret/service-role key or an arbitrary JWT. Do not copy a database password or `sb_secret_` key.
3. From the workspace PowerShell, create the ignored file once: `Copy-Item .env.example .env.local`. If that file already exists, edit it in place instead of overwriting existing values. Set:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=<your project URL>
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<your publishable key>
   SITE_URL=http://127.0.0.1:3000
   ```

   These are configuration placeholders, not working credentials. `.env.example` remains blank. No privileged key is needed. Never commit the real file. Use this exact browser origin consistently rather than alternating localhost and 127.0.0.1.
4. In Database > Extensions, confirm `pg_jsonschema` is available in schema `extensions`. The reviewed migration enables it if absent. Open SQL Editor, create a new query, paste the **entire** `supabase/migrations/202612050001_account_foundation.sql`, review the target project and execute once. It runs in a transaction and creates fresh application objects. Do not run against an already migrated schema again, reset a remote database or delete existing tables. If the project contains existing data/schema, stop and reconcile a forward migration first. Record successful execution and any exact error before calling the backend integrated.
5. In Authentication > Providers/Sign In, keep email/password and **Confirm email** enabled. The actual project currently reports email enabled, signup allowed and automatic confirmation off. Password creation/recovery require 12-128 characters in the app; use two distinct dedicated test accounts with private passwords of at least 12 characters. Dashboard-confirming only those users is an authorized test procedure, not email-delivery verification. The current project's password/session/SMTP settings beyond the public flags must still be reviewed in its dashboard.
6. In Authentication > URL Configuration, set Site URL to `http://127.0.0.1:3000` and use exactly `http://127.0.0.1:3000/auth/callback`, `http://127.0.0.1:3000/auth/recovery` and `http://127.0.0.1:3000/auth/confirm`. No wildcard is needed. Signup uses the fixed callback and leads to Account; ordinary sign-in still honors a validated local destination. Password recovery uses its own fixed PKCE endpoint. Alternatively configure signup template links as `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=signup` and recovery links as `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`. Callbacks redirect using the canonical configured origin, not normalized request hosts. Verify actual email template delivery, expiry, replay and cross-browser behavior; never share real links/tokens.
7. Review Auth rate limits, allowed recipients and email delivery settings. Hosted development email defaults are limited and may restrict recipients; do not assume mail will arrive. Configure an owner-approved SMTP service only if needed; keep its credentials in Supabase dashboard, never in browser code or Git. No external mail provider or paid service was provisioned. Do not disable verification to make a demo appear functional. Before public release evaluate Supabase CAPTCHA, durable edge/IP abuse controls and accessible recovery paths.
8. Restart `npm.cmd run dev -- --hostname 127.0.0.1 --port 3000`. Next public configuration is embedded at build time; rebuild production after changes. Close any older preview occupying the port first. Open `/sign-up`, create two dedicated synthetic test accounts using addresses you control and private unique passwords, confirm email and run the Phase 8B checklist. Do not record passwords, tokens or real participant information.

## Verification gate after setup

Run local checks: `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`, `npx.cmd playwright test --config=playwright.unit.config.ts`. Existing default e2e tests deliberately start a credential-free local-mode server; they are not live backend tests. Do not point them at real production data or describe them as auth/RLS validation.

In the dedicated test project, review and run `supabase/tests/ownership.sql` in SQL Editor as the project owner. It inserts two temporary synthetic identities inside a transaction and rolls back; do not change it into a permanent seed. It tests SQL policies/RPC behavior, not real email or browser cookies.

With two real test accounts and separate browser profiles, verify all of the following and retain sanitized evidence:

- Signup, email confirmation, login/reload, logout, reset delivery, expiry, new-password login, old-password rejection and applicable other-session revocation behavior.
- Guest originals stay local after login. Import preview/counts, decline, import without reflections (inspect request payload), separate note consent, preserved unknown dates, repeat import, existing account conflicts, explicit plan/preferences replacement, failed import retaining originals.
- Actual write/read/reload of preferences, source saves, review reversals, timer completion, notes/edit/delete, plan/save/replacement and derived milestones. Separate-device/browser persistence and explicit empty/loading/failure states.
- Account A cannot read B's growth/reflections/activity/plan/profile/requests via UI, REST or RPC; cannot update/delete B. Anonymous private access fails; no admin function exists. A browser-owner mismatch is rejected before accepting private writes. Test expired sessions and sign-out with multiple tabs.
- Concurrent-device edits produce a visible revision conflict and retain tab work; exporting/discarding/reloading is explicit. Network interruption never claims successful synchronization. Sign-out/unmount removes account memory; guest originals are separate.
- Participation, institution and company request insertion/read, acknowledgement wording, duplicate protection, invalid fields, database quotas, withdrawal and deletion. Stored/withdrawn are the only application statuses; nothing is forwarded externally.
- Typed application-data deletion removes owned data without touching the other account. Login identity deletion remains an owner-verified Supabase Auth operation, not self-service UI. Verify cascading records and backup/retention implications before real users.

Actual Supabase execution is **Phase 8B**, currently blocked. Supplying configuration is not by itself proof of a working backend. Complete the checklist and update verification before claiming integration. No Phase 9 or deployment is authorized.

## Primary compatibility references

Reviewed 5 December 2026: installed Next.js 16.5.0, React 19.3.1, `@supabase/ssr` 0.12.7, `@supabase/supabase-js` 2.120.0 and Zod 4.6.7 remain unchanged. Cookie SSR/client factories are retained; protected operations validate `getUser()` against Auth rather than trusting local flags or `getSession()`. A narrowly matched Next proxy refreshes account/API/recovery cookies; it is not the authorization boundary. The browser does not load the Supabase SDK into public routes.

- [Supabase cookie SSR and authorization](https://supabase.com/docs/guides/auth/server-side/creating-a-client)
- [Password and recovery flows](https://supabase.com/docs/guides/auth/passwords)
- [Redirect allowlists and glob escaping](https://supabase.com/docs/guides/auth/redirect-urls)
- [Supabase row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase JSON schema extension](https://supabase.com/docs/guides/database/extensions/pg_jsonschema)
- [Next.js authentication boundaries](https://nextjs.org/docs/app/guides/authentication)
- [Next.js Server Action origin checks](https://nextjs.org/docs/app/api-reference/config/next-config-js/serverActions)


## Current Phase 8B configuration and execution record

The ignored `.env.local` is now present and valid; its project/key pair is accepted by the actual Auth service. The owner confirmed a read-only preflight with no application objects, then applied the corrected `202612050001_account_foundation.sql` once in the intended development project's SQL Editor. Actual authenticated RPCs now work. Do not rerun that migration; use forward migrations for any subsequent schema change.

The owner reports metadata/ownership SQL checks completed: all three validators true, all four RLS flags true, six RPCs anonymous-denied/authenticated-allowed, ownership script without errors. Test credentials live solely in ignored .env.test.local using the four PHASE8_TEST_A/B_EMAIL/PASSWORD variables. Both passwords now meet policy; no password helper or administrative key is needed.

Use `node scripts/run-guest-checks.mjs` for the credential-free build/full regression suite on Windows; shell assignment of empty variables may remove them and cause Next to reload `.env.local`. Unit command remains `npx.cmd playwright test --config=playwright.unit.config.ts`; unit artifacts are isolated under ignored `tmp/unit-test-results`. Live API checks use `node scripts/verify-live-supabase.mjs`, require dedicated empty accounts and mutate/clear only their synthetic application records. Repeated runs consume the database request quota; do not reset remote counters to bypass it. No live email result is claimed from those tests.

Previous checkpoint owner gate, now resolved below: genuine emailed signup/recovery and natural session expiry/refresh. The owner confirmed exact local callback URLs, no wildcards, confirmation enabled and default mail. Default hosted mail restricts recipients to organization members and volume; use a controlled eligible mailbox or an existing suitable custom SMTP configuration. See the exact steps and evidence limits in [verification](PHASE_8_VERIFICATION.md). No deployment is authorized.

Live drivers: scripts/verify-live-supabase.mjs, scripts/verify-live-account-api.mjs and scripts/verify-live-browser.mjs. They use synthetic private credentials, require empty dedicated accounts initially, mutate their data and consume request quotas. The browser driver can resume only a recorded failed forms stage with --resume-forms. Do not rerun casually, clear unrelated data or reset quota counters. PLAYWRIGHT_CHANNEL=chrome selects installed Chrome for the guest suite when bundled browser binaries are unavailable.

## Owner-confirmed signup follow-up

Poojaa confirms actual signup email receipt, completed confirmation and successful account-mode data loading through the application. This closes the owner-confirmed signup-delivery gate; no private account details or email links were collected. Recovery was subsequently completed and owner-confirmed below. scripts/verify-natural-session-refresh.mjs is a real wall-clock expiry test with dedicated synthetic users, no configuration changes and no stored tokens; it takes the actual issued token lifetime (about one hour in this project). Its sanitized result lives under ignored tmp/phase-8b/natural-session-results.json. A running status is not a pass.

Owner-confirmed recovery follow-up, 5 December 2026: Poojaa reports signing out, requesting and receiving a genuine Supabase recovery email in the same browser, reaching /reset-password, setting a password meeting the existing minimum, rejection of the old password, acceptance of the new password and rejection of the already-used recovery link. These are owner-confirmed results, not agent-observed mailbox events. No private email, password or link was collected. At that checkpoint natural expiry/refresh was still running; its completed result follows.

## Phase 8B sign-off follow-up

Genuine signup and password recovery are owner-confirmed, including successful new-password login, old-password rejection and used-link rejection. The natural-expiry integration workflow passed 17 checks after 3602 seconds of actual wall-clock waiting. The original issued access tokens expired without token/clock/project-setting changes or early refresh requests. A real request through the application proxy refreshed A, rotated both token values, returned a later expiry in updated response cookies, preserved owner identity and private/no-store caching, and succeeded on a following request. B's genuinely revoked refresh grant was denied with HTTP 401 after access expiry, followed by normal guest bootstrap with no private records. Refreshed A then signed out through the application and lost private access. Tokens/cookies stayed in memory; no personal account data was edited. This is a real hosted-service and local-handler workflow using API cookie clients, not an additional browser-UI test.

No further dashboard change is required for the verified local setup. Earlier pending-step notes record the investigation checkpoints. The expiry driver takes the actual issued lifetime; do not shorten settings or mock clocks to claim a natural-expiry pass, and do not run other sign-ins/changes for its dedicated users during its wait. No Phase 9/deployment.

## Phase 10A guest-release configuration, 6 December 2026

Poojaa chose public guest exploration with private authenticated testing. The owner turned OFF Allow new users to sign up; independent public Auth settings confirmed signup disabled, email sign-in enabled and confirmation required. Existing identities/passwords and local redirects remain unchanged. Keep .env.local private and unchanged for local testing; no SMTP or paid service/domain is configured.

For Vercel public Production AND Preview, omit both Supabase variables. Set only SITE_URL to the actual assigned approved HTTPS Production origin after it is known. A guest-only deployment needs no Supabase hosted callback entries; do not replace the current local Supabase Site URL or redirects. Existing user authentication, consented import and prototype storage remain available through the configured private local application, not public hosting. Read-only configuration verification is not a new live browser/RLS/email test.

If a protected authenticated hosted environment is later deliberately approved, first verify protection independently, scope its configuration to that environment only, use that exact private HTTPS SITE_URL and three explicit callbacks, preserve local allowlist entries and verify real HTTPS cookies/session/account isolation. Do not accidentally promote that build to the public guest domain. Public signup additionally requires approved SMTP and privacy operations; never disable confirmation or treat generic feedback as mail delivery. [Exact Vercel steps](PRODUCTION_DEPLOYMENT_CHECKLIST.md#phase-10a-restricted-free-release-runbook); [current verification](PHASE_10_DEPLOYMENT_VERIFICATION.md).
