# AI and tools usage log

Project: InteractUp Universe. Started 3 December 2026, Asia/Kolkata. This log describes actual assistance in this workspace and future logging requirements; it is not evidence that unbuilt features exist.

## Actual usage to date

| Date | Tool / assistant | Actual contribution | Human verification / limits |
| --- | --- | --- | --- |
| 2026-12-03 | Codex AI coding assistant, via ChatGPT workspace | Read the user brief; researched accessible public pages and primary technical documentation; proposed product scope, design, architecture, tests and roadmap; authored the seven planning Markdown files | User review pending. Exact underlying model identifier is not independently verified here; do not guess one. |
| 2026-12-03 | Web browsing/retrieval tool | Retrieved public InteractUp home/immersion content and selected official framework/accessibility documentation | Text/link research only. Some URLs were inaccessible; website inventory and technical findings have explicit limits. |
| 2026-12-03 | PowerShell and local file tools | Read attached brief, inspected workspace/instructions, created and checked planning files | No dependency install, app initialization, runtime tests or external submission. |
| 2026-12-03 | Codex AI assistant with PowerShell, Git and GitHub CLI | Applied Pooja's approved planning refinements across the seven documents; added persistent version-control rules and a Next.js-oriented `.gitignore`; reviewed changes against a temporary pre-edit snapshot | Architecture/core scope approved by user; implementation remains unauthorized. No AI co-author trailers. No commit or push was made because repository/remote configuration and author name requirements are not satisfied. |

During the original planning phase, no AI image, video, audio, 3D asset or website implementation was generated. The later authorized Phase 2 code contribution is recorded below. No LLM recommendation service is integrated; AI-assisted development does not mean the planned Navigator is AI-powered.

## Historical Git inspection during refinement

The following findings describe the earlier refinement pass and are superseded by the authorized Git setup entry below.

- Current workspace is not a Git repository: `git status`, root, branch and remote inspection returned `fatal: not a git repository (or any of the parent directories): .git`.
- Inherited configuration source: `C:/Users/pooja/.gitconfig`. Configured/effective author and committer: `poojaa1715 <poojaavijayakumar@gmail.com>`. The name differs from required `Pooja`; no global configuration or identity override was applied.
- GitHub CLI initially could not read its configuration due to access denial. A permitted read-only check succeeded outside that restriction: active account `poojaaxx`; public account email `poojaavijayakumar@gmail.com` matches configured Git email. The private email-list endpoint returned HTTP 404 and reported a missing `user` scope; no additional scope was requested. Public profile association was established, but private verified-email flags were not available.
- No local branch, configured remote, repository visibility, latest commit or Git working-tree status can be verified without a repository. No remote was guessed, repository created, branch created, commit made or push attempted.
- Required correction after the intended repository is available: `git config --local user.name "Pooja"`. The existing email matches the active GitHub public profile; if a repository-local email must be set, use `git config --local user.email "poojaavijayakumar@gmail.com"`. Verify both effective author and committer before committing. These commands were provided, not executed.
- Remaining Git prerequisite: Pooja supplies the intended private repository URL or makes the intended checkout available. Verify its privacy, branch/history and remote before the exact authorized commit and ordinary push to `main`.

## Authorized initial Git setup

- Pooja supplied `https://github.com/poojaaxx/InteractUp-Universe` and explicitly authorized Git initialization, the initial commit and an ordinary push to `origin/main` with upstream tracking.
- GitHub CLI verified `poojaaxx/InteractUp-Universe` as private; the initial `git ls-remote` check succeeded and returned no existing refs.
- Codex used Git to initialize this existing workspace on `main`, set repository-local `user.name` to `Pooja` and `user.email` to `poojaavijayakumar@gmail.com`, and configure the supplied HTTPS URL as `origin`. Effective author and committer identities both matched. No global Git settings were modified.
- AI assistance covered review of the existing planning files and `.gitignore`, documentation status updates, staged-file/secret/whitespace checks, and execution of the authorized commit/push workflow. The required commit message is `Add project research and initial architecture`; no AI co-author trailer is to be added.
- This entry is prepared before the initial commit. Final push outcome, commit hash, remote/local equality and working-tree status are to be verified after execution and reported to the user; this pre-commit entry does not assert success prematurely.
- Only the seven planning Markdown files and `.gitignore` are intended for this commit. No application initialization, dependency installation, generated media, participant data or website implementation is included.

## Planning-phase disclosure draft

This historical draft covers planning only. Include the Phase 2 contributions below in any current disclosure.

“We used the Codex AI assistant to help research public source material and draft the product, design and technical planning documents. Public page content and official technical references informed recommendations; their verification limits are recorded. Pooja approved the architecture and core scope, then supplied refinements that the assistant incorporated into the planning documents, version-control instructions and `.gitignore`. Detailed content/brand review remains pending. No application code or generated media was produced in this planning phase.”

This is a planning-only disclosure. Rewrite it to reflect actual implementation contributions before final submission; do not reuse it unchanged if AI later writes code or produces assets.

## Phase 2 — project initialization and frontend foundation

- Date: 3 December 2026. User explicitly authorized application initialization, the approved dependency installation, QA, documentation and conditional commit/push; final design and product features remain outside scope.
- Tools: Codex AI assistant, PowerShell/Git/npm/Node, web retrieval of primary package documentation, npm registry metadata and Playwright Chromium. No sub-agents, generated media tools, LLM runtime SDKs or live Supabase services were used.
- AI contribution: wrote the manual in-place Next.js foundation, temporary Server Component screen/root layout, neutral CSS, strict types/alias, lint/build/test configurations, optional Supabase browser/server/config modules, class helper, CI workflow, environment example, README and verification report. Updated current authorization/status without replacing the planning archive.
- Added dependencies: Next 16.5.0, React/ReactDOM 19.3.1, Three 0.187.0, Fiber 9.8.2, Drei 10.7.9, Motion 14.14.0, GSAP 3.15.1, Supabase JS 2.120.0/SSR 0.12.7, Zod 4.6.7, Lucide React 1.86.0, clsx 2.1.1 and tailwind-merge 3.7.3. Added `server-only` 0.0.1 as a justified boundary guard. Dev packages: TypeScript 6.0.3, ESLint 9.39.5/config-next 16.5.0, Tailwind/PostCSS adapter 4.3.5, Playwright Test 1.65.2 and aligned type packages listed in README/manifest.
- Compatibility decisions: avoided latest TypeScript 7 and ESLint 10 due advertised peer-range conflicts; matched React/Fiber/Drei majors and Node 24 engines. No force/legacy-peer-deps. Maintained exact direct versions and npm lockfile. Optional scene/animation packages are installed but unused by the temporary page.
- Preservation decisions: manual initialization avoids a generator overwriting the populated workspace. Explicit Turbopack root avoids an ancestor-lockfile warning. Disabled Next's documented automatic agent/upgrade file blocks after first dev startup, removing only the generated additions and preserving project instructions.
- Verification actually executed: lint, Next route typegen/strict TypeScript and final production build passed. Production desktop/mobile Chromium smoke: 2 passed; dev-server Chromium visit: HTTP 200/correct heading/no error-console or page errors. Inspected both screenshots. Optional Supabase-config assertions passed without network requests. npm reported zero vulnerabilities. Exact commands, scope and nonblocking warnings are in [PHASE_2_VERIFICATION.md](PHASE_2_VERIFICATION.md).
- Pre-commit review: 26 intended staged files, complete source/config/document changes and structured lockfile contents inspected. Manifest/lock matched; only npm registry package URLs; no credential-pattern matches or dependency/build/real-environment paths staged. GitHub CLI reconfirmed private visibility and remote main matched the planning parent before commit.
- Data and media: no real credentials, participant data, generated images/media, fictional community fixtures or actual registration confirmations. No final palette, brand typography, 3D scene, auth workflow, Passport, registration or AI Navigator implemented.
- Human review: Pooja supplied phase scope and constraints; final code/visual review by the owner remains pending. The assistant's executed checks are not a substitute for organizer/content approval, full accessibility review or future service integration tests.
- Git: requested message `Initialize Next.js project and frontend foundation`, configured Pooja identity, no AI co-author trailer or global config edits. This entry records work before committing; the final commit/push/hash-match verification is performed afterwards and reported to the user without rewriting history.

## Phase 3 — creative direction and experience definition

- Date: 3 December 2026. Pooja authorized design definition, research, documentation-based wireframes and a normal commit/push only. No application implementation or dependency installation is authorized in this phase.
- Tools used: Codex AI assistant; read-only web retrieval; installed Playwright/Chromium for original-site inspection; Node for reading public HTML/CSS and calculating contrast; PowerShell/Git/GitHub CLI for workspace and workflow checks. No sub-agents, generated media tools or new packages.
- Research actually performed: reviewed project instructions/README/plans; re-opened InteractUp home and institutional programme page; read linked index.css and observed selected computed colors/font-family declarations. Research browser blocked most images, video and font files; only the small public logo was allowed. Intro remained visible, so this is not a full current-site visual/motion audit. No login, recording or form submission occurred.
- Reference limits: public Stripe, It's Nice That and Are.na content was retrievable and informed original design principles; their full visual/motion behavior was not tested. Awwwards and The Dots could not be retrieved; no award-winning-entry review is claimed. Font license-source pages and accessibility/performance references were reviewed. Links and evidence boundaries are in DESIGN_DIRECTION and DESIGN_SYSTEM.
- AI contribution: compared three hero concepts; recommended the Living Weave with explicit goal-level meaning, an accessible/mobile alternative and a consistent editorial identity. Defined proposed tokens/contrast roles, homepage sequence and per-section specifications, Community Constellation states, six audience journeys, navigation, content/rights inventory, budgets and six documentation-based wireframe screen families. Drafted the new documents and current-scope/index updates.
- New deliverables: DESIGN_SYSTEM, HOMEPAGE_BLUEPRINT, INTERACTION_STORYBOARD, CONTENT_ASSET_PLAN and WIREFRAMES. Updated DESIGN_DIRECTION while retaining the older proposal as an explicitly superseded archive; updated this log, AGENTS, README and current blueprint/architecture/roadmap pointers. These are design proposals awaiting Pooja's creative approval, not implemented/tested UI or approved official branding.
- Verification: numeric opaque sRGB contrast calculations recorded; design/document links, section/asset references and staged paths reviewed before commit. These checks do not establish WCAG conformance or achieved runtime performance. No application tests are claimed for design-only changes.
- Prior-phase check: GitHub Actions run [47036464570](https://github.com/poojaaxx/InteractUp-Universe/actions/runs/47036464570) for Phase 2 commit `4fcee4c3260e3991d34049bb245cdb8e43fe64cc` was read via GitHub CLI and reported completed/success. Private repository visibility and unchanged remote main were also verified before work.
- Content/media safeguards: no fabricated testimonials, partnerships, attendance, outcome figures or actual registration confirmations. No final production media/font files generated/downloaded; ignored original-site screenshot used for research only. No original-site assets copied into the app. Rights and operational facts remain pending as listed in CONTENT_ASSET_PLAN.
- Human review: creative direction, palette/type pairing, conditional sections, real content permissions and mobile-interaction choices require owner approval. No user-study, prototype-performance or awards validation is asserted.
- Git: requested message `Define visual identity and interactive experience design`, configured author/committer Pooja with existing email, no AI co-author trailer, global-config change or history rewrite. This entry is written before committing; final push/hash-match/clean-tree results are verified after execution and reported to the user.

## Phase 4A — visual foundation, global navigation and signature hero

- Date: 3 December 2026. User approved the Living Weave/palette/font/asset strategy and explicitly authorized only root/design system/navigation/hero/goal selection/fallback implementation, QA, documentation and commit/push. No extra homepage section or live service was authorized or built.
- Tools: Codex AI assistant, PowerShell/Node/Git/GitHub CLI, installed Next/Three/Fiber/Drei documentation and primary web docs, npm-installed Playwright Chromium and image viewing for actual screenshot review. No sub-agents or new dependencies. No ImageGen or other generative media service was used.
- AI-written code: semantic CSS tokens/responsive styles, local-font root layout, brand treatment/header/disclosure/mobile menu, reusable Button/Modal and future-destination context, goal definitions/URL hook, hero, original procedural ribbon geometry, lazy demand-rendering scene, static SVG counterpart, browser regression tests and a reproducible screenshot/performance helper. Removed only the superseded temporary screen/smoke test and replaced their behavior within authorized scope.
- Original artwork: three independently authored Catmull–Rom paths with beveled swept rectangular cross-sections, finite material/position transitions, restrained pointer depth and analytic lights; original inline SVG fallback and small project connection mark. These are AI-assisted code-native assets, not imported models or the official logo. No copied photos, testimonials, partner marks, outcomes or registrations.
- Third-party assets: downloaded only Manrope v23 Latin variable WOFF2 (24,532 bytes), Source Sans 3 v20 Latin WOFF2 (28,872 bytes) and their OFL files from Google Fonts/official license sources. Exact URLs and licensing records are in `src/assets/fonts/README.md`. Local self-hosting eliminates runtime font-provider calls; no dependency/lockfile changes.
- Implementation choices: native radio semantics plus URL persistence; native dialogs with explicit Tab wrap/Escape/return focus; future sitemap entries are availability dialogs, not fake pages or bookings. Static artwork below 1100 px, on coarse pointers/reduced motion/save-data or unavailable/lost WebGL. Heavy renderer only loads in eligible visible views; idle rendering stops and hidden/offscreen views unmount. CSS owns simple UI feedback; Fiber owns finite scene transitions; no Motion/GSAP import overhead for this subset.
- Issues found/fixed by actual checks: Next home-anchor lint, imperative camera update, 768 px art outset overflow, overlapping ribbon endpoints, default-radio re-click persistence, modal focus wrap/return, missing demand-render invalidation for material-only selection and shadow-inclusive geometry count. No force/legacy-peer-deps or global configuration changes.
- Executed verification: final lint/strict types/production build passed; final production Playwright suite **19 passed, 1 intentional mobile skip**. Verified all seven requested widths, goal/URL/keyboard/navigation, static/reduced-motion/unavailable or throwing WebGL initialization, finite renderer idle and actual WebGL context loss. Actual screenshots were captured from the development server and opened for visual review. Final review helper observed zero page/error-console messages.
- Actual performance: three cold-cache local production observations using desktop Chromium/SwiftShader, no network/CPU throttling. Critical JS 158,816 encoded bytes; deferred scene chunks 246,160 bytes; fonts 53,404 bytes; median DOM/text LCP 160 ms; CLS 0; median scene-ready marker 1721 ms; 14,484 unique triangles / 28,968 triangles and 6 calls including shadow pass. Frame counts stable after finite transitions in all three final idle samples. No field INP, real-device FPS, Lighthouse or WCAG certification claim. Conditions/raw paths/limitations are in [PHASE_4A_VERIFICATION.md](PHASE_4A_VERIFICATION.md).
- Evidence: `test-results/phase-4a/` holds ignored PNGs for desktop/mobile/tablet, three selected goals, mobile menu and fallbacks, plus raw performance JSON. These are QA artifacts and are not committed. Source font assets/licenses and `scripts/review-hero.mjs` are retained for reproducibility.
- Human review: the user supplied approved creative scope; the implemented Phase 4A experience now awaits their visual review before more homepage sections. The assistant's screenshot judgment and Chromium tests do not replace physical-device, screen-reader, content/rights or competition review.
- Git: expected author/committer remains Pooja with configured email. Requested message `Build visual foundation and Living Weave hero`; no AI co-author trailer, forced push, history rewrite or deployment. This entry precedes commit; final push/hash/clean-tree evidence is verified and reported afterwards.

## 3 December 2026 — Phase 4A.1 Living Weave refinement

- Tool: OpenAI Codex coding assistant; exact underlying model/version is not exposed in this session. Assistance covered rendering investigation, original procedural design/code, content refinement, motion, browser testing, documentation and Git preparation. No runtime AI, generated people/media or private participant information was used.
- Input: Pooja's Phase 4A.1 brief and manual-review findings, approved Living Weave documents, Phase 4A source/evidence. The technical foundation remained approved; visual changes were explicitly requested, not assumed final human approval.
- Investigation: before screenshots and capability logs confirmed actual WebGL in Chromium with default and explicit software settings; ANGLE/SwiftShader software GPU, reduced motion off, settled canvas. The ring effect came from similarly scaled near-closed curves and framing. Ordinary browsing kept the skip link hidden; keyboard focus behavior is now explicitly covered. Original user recording files were not independently available.
- Design/code: rendered three lightweight original Three.js studies (Confluence, Folded dialogue, Open assembly), selected open Confluence; authored shared pure path/projection data, tapered/twisted beveled ribbon meshes and matching static SVG. Refined satin lighting, staggered typography/art staging, meaningful interruptible goal poses, short readable entrance, compact mobile tiles/selected descriptions and larger labels. Preserved URL state, semantic controls, demand rendering, lazy capability checks and static/reduced-motion failure parity. No dependencies or package/lockfile edits.
- Content/source: practical community/skills/peer support copy is an editorial paraphrase of the [official InteractUp homepage](https://www.interactup.in/), checked 3 December 2026. No counts, partnership, availability, certification, funding or actual registration claims were migrated. Original fonts/licenses are unchanged; procedural visual assets are code-authored rather than image-generation outputs.
- Verification: final ESLint/strict TypeScript/build passed; production Playwright **21 passed, 1 intentional mobile skip, 24.3 s**. Included keyboard/menu/skip focus, all seven widths, goal URL/refresh, compact-control accessible descriptions, rapid selection, intermediate/final orientation samples, reduced motion, unavailable/throwing WebGL, idle and actual context loss. Initial new tests incorrectly targeted the hidden radio input; changed them to visible label clicks. Visual review corrected SVG face winding, segmentation and pose/headline/legend clearance. Full before/after screenshots and an actual WebM were captured; performance helper observed zero browser errors.
- Performance: three local unthrottled cold-cache Chromium/SwiftShader loads; critical JS 159,878 B (+1,062 B); deferred 3D 246,062 B (-98 B); fonts 53,404 B; median DOM LCP 144 ms vs previous 160; CLS 0; median scene-ready marker 1,589 ms vs 1,721; geometry/render cost unchanged at 14,484 unique / 28,968 reported triangles and 6 calls including shadow pass. Idle frames stable. These are lab observations, not field, physical-device or causal speed guarantees. Exact measurements/scopes are in [PHASE_4A1_VERIFICATION.md](PHASE_4A1_VERIFICATION.md).
- Evidence: ignored `tmp/phase-4a1/` retains before, three prototypes, after (all goal/WebGL/static/mobile states), recording and raw production measurements. Committed review helpers reproduce current results; no PNG/WebM/JSON output is committed. Known dependency Clock warning and software GPU capture warnings are documented; obsolete shadow-map warning was resolved without dependency patching or suppression.
- Human review and boundary: the resulting visual experience awaits Pooja's judgment. Physical device/Safari/hardware GPU/full screen-reader audits remain unverified. No extra homepage sections, backend, live Supabase or deployment. Git uses configured Pooja author/committer, exact requested refinement message, no AI co-author trailer or history rewrite; commit/push/hash state is verified separately after this record.
## Future per-use entry template

- Date and phase:
- Tool/provider/model/version, only where actually known:
- Task and relevant prompt summary:
- Inputs and data provenance; whether any private data was involved:
- Output files/assets/code affected:
- Human review, changes and validation performed:
- Source/license/attribution requirements:
- Known limitations or rejected output:
- Status: proposed, incorporated, revised or discarded:

Record meaningful assistance as it happens, including code generation, debugging, copywriting, design references, test creation and asset generation. Do not log secrets or private participant data in prompts or documentation. Keep source/asset attribution separate from AI authorship; an AI-generated output does not automatically establish rights to third-party material.

## Final disclosure checklist, future work

- Record actual libraries and resolved versions from the lockfile, service providers and hosting arrangement.
- Identify AI-written/revised code, content and media honestly, and describe human integration/review.
- Separate runtime AI features from development-time AI assistance and ordinary deterministic recommendation logic.
- List approved photography, logos, icons, fonts, 3D assets and licenses/permissions, including any generated media and the tool used.
- Cite research sources and dates; distinguish evidence from assumptions and measured results from targets.
- Obtain organizer AI policy and required declaration format; the user-supplied requirement to disclose tools is known, but the exact organizer wording is not.
- Reconcile the final Word document, repository README, video narration and this log. Do not claim manual-only authorship or tests that did not run.

## Related records

- Source inventory and audit boundaries: [WEBSITE_AUDIT.md](WEBSITE_AUDIT.md)
- Technical source references and stack decisions: [TECH_ARCHITECTURE.md](TECH_ARCHITECTURE.md)
- Submission and validation plan: [FEATURE_ROADMAP.md](FEATURE_ROADMAP.md)
