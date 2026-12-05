# Supabase setup - Phase 8A to Phase 8B

Status on 5 December 2026: no `.env.local`, no nonblank Supabase process variables, no connected project or database tooling. The application builds/runs without credentials. No migration was applied and no live account, email, database write, import or RLS result is claimed.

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
5. In Authentication > Providers/Sign In, enable email/password and keep **Confirm email** enabled. Set password policy to at least 12 characters where supported. In Authentication > URL Configuration, set Site URL to `http://127.0.0.1:3000`; allow exactly `http://127.0.0.1:3000/auth/callback` and `http://127.0.0.1:3000/reset-password`. The code includes a validated `next` query for return paths. For this local development project also add the narrow query pattern `http://127.0.0.1:3000/auth/callback\?next=**` (escaped literal question mark, globstar only after the fixed local callback). Verify the exact signup/recovery URLs against the dashboard allowlist during Phase 8B; an allowlist mismatch can otherwise fall back to Site URL. If using token-hash templates below, also allow `http://127.0.0.1:3000/auth/confirm`. Avoid broad production wildcards. Deployment is not authorized here.
6. Use supported PKCE confirmation/recovery email flows. The app passes `/auth/callback?next=...` to signup/recovery; the callback exchanges a code and validates its local return destination. Alternatively configure the confirmation template link to `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=signup` and recovery template to `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`. The latter works when opening email in another browser by verifying the one-time token hash. Do not mix an implicit access-token fragment flow with these handlers. Recheck allowlists/templates against the actual project and test expiry/replay. Never share real token-bearing URLs or screenshots.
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
