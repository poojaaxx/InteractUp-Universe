# Testing and verification

InteractUp Universe is a deployed guest demonstration with separately verified private account integration. Results below consolidate the final recorded evidence; cleanup checks are identified separately. Poojaa's owner-confirmed actions are distinguished from automated observations. No test total combines overlapping scopes.

## Recorded release checks

| Scope | Result | Limit |
| --- | --- | --- |
| Local browser regressions | 217 passed, one intentional mobile WebGL skip | Credential-free production application |
| Focused hosted regressions | 29 passed, one intentional skip | Existing public Vercel release |
| Unit contracts | 18 passed | Validation, configuration and persistence contracts |
| Hosted route/viewport sweep | 285 views: 19 contexts × five widths × three engines | Chromium, Firefox and Playwright WebKit emulation |
| Physical desktop | Poojaa confirmed Windows Chrome Incognito discovery/save, Navigator, Passport reload, timer and restricted signup | Owner-confirmed; not independently witnessed hardware testing |
| Private live integration | 71 SDK/REST/RPC checks, 27 application API checks and a resumed 51-check browser workflow | Separate overlapping workflows, not additional independent test counts |
| Natural expiry/refresh | 17 checks after 3,602 real seconds | Actual expiry, refresh rotation, revoked refresh rejection and sign-out |

The owner applied the reviewed migration and reported validator/RLS/RPC/transactional ownership results. Genuine signup email, confirmation and recovery outcomes are owner-confirmed. Dashboard-confirmed synthetic users alone were never treated as proof of email delivery. Two-account tests covered persistence, consented import, conflicts, prototype creation/quotas/withdrawal/deletion and foreign/anonymous denial.

The verified application reference is `691c8fe5187741c5dcd88c4d436e77da831b85bb`; the hosted compatibility fix originated at `4d9edb0709cfd1d26358025067dfd8c36ef7e917`. Subsequent documentation changes are not new feature releases or fresh full browser audits. The owner confirmed Ready/Production/main and the existing domain. A documentation push can trigger existing Vercel automation; it does not itself establish a new hosted test result.

## Accessibility and compatibility

Recorded checks cover keyboard/focus behavior, reduced motion, SVG/list alternatives, WebGL/context failure, visible state labels, mobile overflow and functional guest journeys. The real speaking practice ran for the actual 30-second interval. Guest persistence/reload and explicit cleanup passed. Controlled WebKit speculative-prefetch failures were reproduced, corrected and verified absent; canonical URLs were also corrected.

Physical mobile, actual Safari, full screen-reader workflows, larger usability studies and field performance remain unverified. Playwright WebKit is not actual Safari. Automated accessibility checks and design contrast calculations are not a full accessibility certification.

## Hosted synthetic performance

Desktop Chrome/software GPU, Vercel CDN HIT and fresh browser contexts with empty resource caches were used. The constrained condition used 4× CPU, 150 ms latency and 1.6/0.75 Mbps down/up.

| Condition | Samples | LCP | CLS | Scene ready |
| --- | ---: | ---: | ---: | ---: |
| Fresh static/reduced motion | 3 | 572 ms | 0 | Not loaded |
| Fresh interactive | 3 | 624 ms | 0 | 2,145 ms |
| Fresh constrained interactive | 1 | 2,516 ms | 0.00058 | 7,127 ms |
| Warm connection, cache disabled, interactive | 3 | 744 ms | 0 | 2,443 ms |
| Warm constrained interactive | 1 | 5,120 ms | 0 | 10,368 ms |

Earlier slow-DNS samples reached approximately 10 seconds LCP, including a measured 9,192 ms DNS lookup. Shorter later DNS does not prove the small compatibility changes caused the timing difference. These small synthetic samples are not real-user percentile guarantees. The initial static JavaScript measurement was 180,929 encoded bytes; 252,768 bytes of 3D code were deferred. Rendering settled at rest and reduced motion loaded no canvas.

## Security and public-release boundary

Hosted probes verified public access, expected HSTS/CSP/nosniff, private no-store responses, rejected cross-origin writes, safe callbacks, no Auth cookies and unavailable private account reads. Comparison of fetched public resources found no private configuration matches. Current/public-history credential-pattern screening found no credential matches in its stated scope; it is not an independent security certification. Historical owner-local paths remain in Git history and are not erased by this cleanup.

Both Supabase variables are absent from public hosting. New signup remains disabled with confirmation intact. Private requests are stored demonstrations, never forwarded to InteractUp. See [security and privacy](SECURITY_AND_PRIVACY.md), [database schema](DATABASE_SCHEMA.md) and [deployment](DEPLOYMENT.md).

## Reproduce locally

```powershell
npm.cmd ci
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npx.cmd playwright install chromium
npm.cmd run test:e2e
npx.cmd playwright test --config=playwright.unit.config.ts
```

Playwright owns its production test server on port 3100; keep that port free and build first. If real local configuration exists, use `node scripts/run-guest-checks.mjs` to explicitly suppress both Supabase variables while building/running the full guest suite. Browser installation may require network access. Live integration drivers mutate dedicated synthetic accounts and consume quotas; run them only with separate authorization and ignored test credentials. They are not part of routine documentation verification.

The full original evidence is preserved in Git history and an ignored local archive; this document retains the final results and their limitations. The internal 81.9/100 readiness assessment was not an organizer score. Competition rules, final audio approval, content permissions and Viewer-role decisions remain owner responsibilities.

## Documentation cleanup checks

On 7 December 2026, all 67 internal Markdown links passed, ESLint passed, Next route type generation/strict TypeScript passed and the production build passed with both Supabase variables explicitly blank. All 158 protected source/test/script/asset/migration/configuration files matched pre-cleanup hashes. The original 38 documentation files plus README/AGENTS were preserved before consolidation.

Current-tree screening covered 172 intended files with no credential or personal-local-path pattern matches. Available history screening covered 32 commits and 532 blob versions with no credential-pattern or real-environment/auth-state-file findings. Previously published owner-local Windows paths remain in 34 historical blob versions across the old AI log and foundation report. Their removal from the current guides does not erase those commits; no history rewrite was performed. No secret values are printed. This was not a new full browser, live database or independent security audit.
