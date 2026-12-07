# Deployment

Live website: https://interact-up-universe.vercel.app/

The existing Vercel Hobby Production release serves public guest exploration and browser-local progress from the public [GitHub repository](https://github.com/poojaaxx/InteractUp-Universe), default branch `main`. Private Supabase integration is implemented and tested separately. Public account creation, recovery, account cloud saves and prototype submission remain unavailable on this guest release.

## Environment separation

| Environment | Supabase variables | `SITE_URL` |
| --- | --- | --- |
| Credential-free local guest | Both absent or explicitly blank | Local application origin |
| Public Vercel Production and Preview | Omit both completely | `https://interact-up-universe.vercel.app` |
| Private local account testing | Existing owner-controlled project URL and publishable key, only in ignored local configuration | `http://127.0.0.1:3000` for the configured local setup |

The two variables are `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never add a service-role/secret key, database password, test-account password, SMTP secret or real `.env` file to the frontend, public hosting or Git. Preserve existing private configuration rather than overwriting it. The server rejects Vercel builds with missing/local/non-HTTPS `SITE_URL`; public guest builds need no Supabase credentials.

## Build and hosting configuration

- Framework: Next.js App Router; repository root is the application root.
- Runtime: Node 24.x and npm 11.x, matching the committed engines/lockfile.
- Installation/build: `npm ci` then `npm run build`; use the normal Next.js output, not a static export or separate Express server.
- Keep both Supabase variables absent in every public hosted environment. The current release must remain usable without Vercel login.
- Existing GitHub/Vercel automation may deploy an authorized push to `main`. Changing deployment settings or publishing another environment requires owner authorization.

Verify Ready/Production/source commit in the dashboard and then check the actual public domain independently: headline/artwork and navigation, Constellation/save, Navigator/Passport reload, genuine timer, restricted signup, canonical URLs, headers and browser errors. A successful build or protected generated preview URL alone does not prove public judge access. Recorded hosted results and conditions are in [testing and verification](TESTING_AND_VERIFICATION.md).

## Preserve private authentication controls

The owner disabled new Supabase signups while keeping email/password sign-in, confirmation, password policy, existing users and RLS intact. Do not disable confirmation to work around email limits. No custom SMTP or owned sender domain was configured for this release.

Public guest hosting needs no new Supabase callback entries. Preserve the private local Site URL and exact `/auth/callback`, `/auth/recovery` and `/auth/confirm` redirects. A separately approved protected account environment needs its own verified protection and exact HTTPS origin; never promote private account configuration to the public guest domain accidentally. Follow [Supabase setup](SUPABASE_SETUP.md).

Before enabling real public accounts, resolve email delivery capacity, owner contact/deletion/retention responsibilities, logs/backups, abuse controls and content permissions. No regulatory compliance, universal session revocation or production security certification is claimed. Existing live verification is development evidence, not approval to open registration.

## Rollback and source review

Use Vercel's existing owner-controlled deployment history for an approved rollback; do not rewrite Git history or force-push. Keep a concrete known-good source commit and confirm its Ready status and live behavior. The application reference and scoped evidence are recorded in [testing](TESTING_AND_VERIFICATION.md); documentation-only commits do not change application logic.
