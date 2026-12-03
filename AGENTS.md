# InteractUp Universe — project instructions

## Current authorization

Phase 2: Project Initialization and Frontend Foundation, explicitly authorized by Pooja on 3 December 2026 (Asia/Kolkata). Initialize Next.js directly in this existing workspace, install the approved compatible dependencies, establish configuration and reusable integration boundaries, create only a temporary development screen, run the requested checks, document results, and commit/push to `origin/main` if checks pass. Stop after Phase 2.

Git is configured on `main` with repository-local `Pooja <poojaavijayakumar@gmail.com>` and `https://github.com/poojaaxx/InteractUp-Universe.git`. The private remote and matching initial planning commit were verified in the preceding phase.

- Do not implement final homepage design, 3D experiences, constellation, scroll storytelling, Growth Passport, authentication pages, registration workflows or AI Navigator during Phase 2. Do not select a final color palette/typography system, provision live services or deploy the website.
- Approved dependencies include Three.js/Fiber/Drei, Motion, GSAP, Supabase JS/SSR, Zod, Lucide, clsx, tailwind-merge and Playwright alongside the core stack. Do not install Lenis, LLM SDKs, heavy UI frameworks or unneeded packages. Explain any justified addition; never bypass peer conflicts with force/legacy-peer-deps.
- Preserve planning documents. A credential-free build and run are required. `.env.example` may contain blank public configuration fields only; real environment files must remain ignored.
- Review the full diff and staged paths, verify identity/remote, and push normally only after successful checks. Report authentication or remote blockers; do not guess another repository or rewrite history.
- Preserve existing work and inspect workspace status and applicable instructions before future edits.
- Do not silently turn a later review or question into authorization for implementation. Follow the scope the user actually approves.

## Purpose and audience

Competition: InteractUp Website Redesign Challenge. Concept: **InteractUp Universe**. Proposed tagline: **Your potential. Beyond limits.**

Serve students, young professionals, institutions, companies/brands/partners, event participants, communities, and aspiring entrepreneurs. Make finding a suitable community and taking a useful next step the central product behavior. Universe means connected growth, not a compulsory space aesthetic.

## Read before future work

1. `docs/WEBSITE_AUDIT.md`: evidence, existing-site limitations, and novelty boundaries.
2. `docs/PROJECT_BLUEPRINT.md`: proposed sitemap, journeys, scope decisions.
3. `docs/DESIGN_DIRECTION.md`: visual system, interaction and accessibility rules.
4. `docs/TECH_ARCHITECTURE.md`: proposed stack, boundaries, data model, services.
5. `docs/FEATURE_ROADMAP.md`: phases, acceptance gates, testing, submission plan.
6. `docs/AI_USAGE_LOG.md`: actual AI assistance and future disclosure process.

## Evidence and content standards

- Label content as observed interface, unverified claim, proposed feature, or tested implementation. An interface or success-message template does not prove a working backend.
- Use verified InteractUp content wherever available and clearly distinguish demonstration data. Do not fabricate statistics, testimonials, partnerships, outcomes, certificate validity, online users, opportunities, community achievements or actual registration confirmations. A persisted demo submission is not a real InteractUp registration.
- Do not imply this competition entry is the official site. Obtain permission for logos, member images, stories, and migrated data. Use clearly labeled sample content when authorized; never represent samples as live offerings.
- Cite primary sources and record review dates for research. Recheck changing dependency guidance at initialization.
- Never claim all initiatives were audited or all competition rules verified: neither was possible in this research pass.

## Design standards

Premium, original, competition-quality, human, youthful, sophisticated and credible. Prioritize visual ambition alongside functional usability. Use intentional typography, editorial composition, real permissioned photography, strong hierarchy and ample space. Avoid generic gaming, cryptocurrency or space-themed templates, repetitive card grids, excessive rounding/glass/glow, generic gradients, and continuous distracting movement.

Keep conventional navigation, readable content and direct calls to action. Begin with one signature 3D experience, then add interactions wherever they provide meaningful discovery, storytelling or usability value; there is no website-wide one-interaction limit. Provide equivalent semantic HTML content/controls, including a list for discovery. No essential action may depend on WebGL, hover, dragging, sound, or animation. Accessibility, mobile responsiveness and performance remain core requirements. Native scrolling is the initial default; evaluate Lenis during animation implementation.

## Future coding conventions, once authorized

- Approved foundation: Next.js App Router, TypeScript strict mode, React, Tailwind CSS and Supabase. Use Motion for micro-interactions/component transitions and React Three Fiber/Three.js for meaningful immersive experiences. Retain GSAP/ScrollTrigger as planned options for cinematic scroll storytelling. Defer Lenis evaluation to animation implementation and LLM integration until the core website experience is complete. Avoid unnecessary admin features for Round 1; see architecture before choosing exact compatible versions.
- Prefer Server Components; isolate interactive client components and dynamically loaded 3D. Keep secrets and privileged operations server-only.
- Use kebab-case module names, PascalCase React components and camelCase functions. Group feature logic together; keep shared primitives genuinely reusable. Use the `@/` alias consistently.
- Validate untrusted inputs at server boundaries. Enforce resource ownership in handlers and Supabase RLS; hiding UI is not authorization.
- Use one package manager and commit its lockfile. Do not add a dependency without a concrete purpose and compatibility check. Never commit credentials or real participant data.
- Keep public content cacheable and personal responses private. Model loading, empty, error, retry, expired and unauthorized states deliberately.
- Run checks appropriate to the approved change and report exactly what passed and what remains unverified. Meaningful regression tests should cover behavior and security, not mirror components.

## Phase control and handoff

Follow the roadmap gate by gate. A roadmap estimate is not a deadline commitment. Establish the first signature experience before adding further meaningful immersive interactions; do not treat additional interactions as categorically out of scope. Complete the core website before optional LLM integration; avoid unnecessary Round 1 admin systems and certificates. Keep tools/AI disclosures accurate as work happens. The requested private Git push is authorized subject to identity/remote checks; website deployment, external messages, submission and Drive sharing are not authorized by this task.

## Persistent version control instructions

- Project owner and required Git author name: **Pooja**. All commits must use the owner's configured author and committer identity. The email must be associated with the owner's GitHub account; never invent or guess it.
- Inspect effective author/committer identity, repository status, branch and remotes before committing. If missing or incorrect, report the issue and provide repository-local configuration commands. Do not modify global Git configuration or override identity ad hoc to bypass a mismatch.
- Keep the repository private during development. Verify the intended remote and its visibility before pushing; do not choose a remote by a similar repository name.
- Do not create unnecessary branches, force-push, amend/rebase published commits, or rewrite history without explicit approval.
- Never commit API keys, passwords, credentials, environment secrets, private participant data or authentication state. Review the entire intended diff and staged paths before committing; `.gitignore` does not remove already tracked secrets.
- Use concise, natural, meaningful commit messages without AI co-author trailers. The authorized Phase 2 commit message is exactly: `Initialize Next.js project and frontend foundation`. The completed initial planning commit used `Add project research and initial architecture`.
- Record AI-assisted work accurately in `docs/AI_USAGE_LOG.md`; do not use commit trailers as a substitute for disclosure.
- For this task, push only to the configured remote's `main` after the required checks pass. Stop and report exact authentication, remote or identity blockers instead of trying a different identity, repository or history rewrite.
