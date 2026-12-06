# Submission checklist ? preparation, not submission

Phase 9 ended before deployment. Phase 10A now authorizes the restricted guest release described below; final Word/video creation and external submission/sharing remain deferred.

## Owner/organizer decisions still required

- [ ] Confirm organizer rubric, closing date, timezone, video/document formats, duration/size limits, required team details, AI declaration wording and repository access rules. The supplied challenge brief is the planning basis, not an independently verified organizer rulebook.
- [ ] Approve the intended hosting origin and deployment; retain the repository's private visibility until a separate reviewer-access decision.
- [ ] Resolve arbitrary-recipient signup/recovery via verified SMTP or choose a clearly limited guest/synthetic demonstration strategy; see [deployment gate](PRODUCTION_DEPLOYMENT_CHECKLIST.md).
- [ ] Approve current brand/content presentation, current availability claims and any future photo/logo use. No unsupported member stories, partner logos, metrics, schedules, certificates or guaranteed registrations.

## Source material prepared in this repository

- [ ] Reconcile [final audit](PHASE_9_FINAL_AUDIT.md), [demonstration sequence](COMPETITION_DEMO_SCRIPT.md), architecture, schema, security/privacy, asset provenance and AI usage log with the final checked-out commit.
- [ ] Verify exact installed technologies from package-lock.json. Runtime: Next.js App Router, React/TypeScript, Tailwind, Motion, GSAP/ScrollTrigger, React Three Fiber/Three.js/Drei and Supabase Auth/database/SSR. Development assistance: OpenAI Codex; verification: Playwright and axe. Lenis, runtime LLM/AI, generated photos/video and unused media plugins are not implemented tools.
- [ ] Identify original SVG/procedural sculpture/connection mark and local Manrope/Source Sans 3 OFL assets. Keep official content source references separate from AI authorship and asset permission.
- [ ] Recheck source links, README setup, blank .env.example, lockfile and clean credential-free installation. Never include real environment files, test passwords, session state, personal reflections or raw provider logs in a source/Drive export.

## After separate deployment approval

- [ ] Verify the actual hosted URL, incognito/deep links, arbitrary-recipient email if offered, private caching, Secure cookies, RLS/ownership, errors, mobile and browser behavior. Local test results are not deployed verification.
- [ ] Create and review the final walkthrough on that origin using synthetic data, narration/captions and approved organizer timing. Phase 9's local rehearsal is source material only.
- [ ] Create the mandatory Word document only after final hosted URL and walkthrough are available; render/review every page. Include problem/research, concept, audiences, original-versus-existing features, architecture/schema, actual validation, limitations, asset/source credits and accurate AI disclosure.
- [ ] Prepare any required Drive folder/index; obtain explicit destination/sharing approval and verify reviewer access. No external folder, sharing or submission is authorized by Phase 9.
- [ ] Verify final links, commit hash, privacy, document/video availability and organizer-specific checklist before an explicit submission action.

## Phase 10A selected release, 6 December 2026

Poojaa approved a free Vercel Hobby guest demonstration with an assigned vercel.app domain and private authenticated testing. SMTP, an owned sender domain and public account/privacy operations are not configured. Keep both Supabase variables absent in hosted environments, new Supabase signups disabled, and existing local integration/confirmation/password protections intact. Verify actual anonymous access to the assigned Production domain before placing it in submission materials; a generated protected preview URL is unsuitable for judges. See [current deployment verification](PHASE_10_DEPLOYMENT_VERIFICATION.md) and [the runbook](PRODUCTION_DEPLOYMENT_CHECKLIST.md#phase-10a-restricted-free-release-runbook). No hosted URL or hosted test result is yet available. The final Word document, final competition video, external submission/sharing and repository visibility change remain unauthorized. All new attribution and Git work use Poojaa.
