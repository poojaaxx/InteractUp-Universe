# Private Supabase setup

The public website runs without Supabase credentials. The owner-configured private development integration has passed recorded authentication, persistence, consented-import and two-account isolation checks. Owner-confirmed email and independent natural-expiry evidence are summarized in [testing](TESTING_AND_VERIFICATION.md). This does not authorize public signup or a new database operation.

## Existing private environment

Preserve the owner's ignored `.env.local`; do not overwrite it. A separate authorized developer may use the blank `.env.example` fields:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SITE_URL=http://127.0.0.1:3000
```

Only use the intended project's URL and publishable key. Never use an administrative/service-role secret in frontend or public hosting. Neither local configuration nor synthetic test passwords may be committed. Empty service variables select guest mode; partial/invalid configuration fails validation.

## Database initialization

The owner's `202612050001_account_foundation.sql` foundation was already applied once after clean preflight. **Do not rerun it on that project.** Future changes need forward migrations.

For a new, explicitly authorized isolated project only:

1. Review [schema](DATABASE_SCHEMA.md), [security](SECURITY_AND_PRIVACY.md), `supabase/tests/preflight.sql` and the full migration.
2. Run preflight in that project's SQL Editor. If any application tables/functions already exist, stop and investigate; do not reset the project or overwrite data.
3. If the target is genuinely empty, run the complete transactional foundation once.
4. Run `supabase/tests/verify-schema.sql`: validators must pass, all four tables must have RLS, and private RPC execution must deny anonymous access while allowing authenticated users.
5. Review `supabase/tests/ownership.sql` before running in a dedicated test project. Its synthetic identities/data are transactional and rolled back; it does not prove email delivery or browser-cookie behavior.

## Authentication configuration

Keep email/password sign-in and email confirmation enabled. New signups remain disabled in the existing project. Preserve existing identities and password policy. The configured local Site URL is `http://127.0.0.1:3000`, with exact `/auth/callback`, `/auth/recovery` and `/auth/confirm` redirects; do not replace them with wildcards.

The default email service was used; no custom SMTP or owned sender domain is configured. Genuine owner signup and recovery were confirmed, but arbitrary-recipient public email capacity is not certified. Never disable confirmation to bypass service limits. A guest-only hosted release needs no new Supabase redirect entries.

## Controlled private verification

Live drivers are `scripts/verify-live-supabase.mjs`, `scripts/verify-live-account-api.mjs`, `scripts/verify-live-browser.mjs` and `scripts/verify-natural-session-refresh.mjs`. They require dedicated synthetic accounts and ignored `.env.test.local` variables `PHASE8_TEST_A_EMAIL`, `PHASE8_TEST_A_PASSWORD`, `PHASE8_TEST_B_EMAIL`, `PHASE8_TEST_B_PASSWORD`. Keep passwords unique and compliant with the application's 12-character minimum; never print them.

These drivers mutate/clear their synthetic data and consume request quotas. Run only with explicit approval against empty dedicated accounts. Do not reset counters, clear another account or collect owner email links/passwords. The natural-expiry driver waits for the real issued lifetime; do not alter clocks, tokens or project lifetime settings to claim a pass. Its recorded completed run took 3,602 seconds.

Verify actual reload/sync, import decline/separate reflection consent, conflicts and idempotency, expected-owner rejection, foreign/anonymous REST/RPC denial, request quotas/withdrawal/deletion and sign-out/expiry cleanup. Dashboard-confirmed users are not evidence of genuine email delivery. Tokens/cookies stay private and out of artifacts.

## Public deployment separation

Omit both Supabase variables from public Vercel Production and Preview. Set public `SITE_URL` to the actual HTTPS website origin. Keep private integration local unless a separately approved protected environment is configured and independently tested. Public account operation also needs reviewed SMTP/privacy/retention/deletion/abuse arrangements. See [deployment](DEPLOYMENT.md).

## Primary references

- [Supabase cookie SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client)
- [Password and recovery](https://supabase.com/docs/guides/auth/passwords)
- [Redirect allowlists](https://supabase.com/docs/guides/auth/redirect-urls)
- [Row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [JSON schema extension](https://supabase.com/docs/guides/database/extensions/pg_jsonschema)
- [Next.js authentication](https://nextjs.org/docs/app/guides/authentication)
