# Submission checklist ? preparation, not submission

Phase 9 ended before deployment. Phase 10A now authorizes the restricted guest release described below; final Word/video creation and external submission/sharing remain deferred.

## Owner/organizer decisions still required

- [ ] Confirm organizer rubric, closing date, timezone, video/document formats, duration/size limits, required team details, AI declaration wording and repository access rules. The supplied challenge brief is the planning basis, not an independently verified organizer rulebook.
- [ ] Approve the intended hosting origin and deployment; retain the repository's private visibility until a separate reviewer-access decision.
- [ ] Resolve arbitrary-recipient signup/recovery via verified SMTP or choose a clearly limited guest/synthetic demonstration strategy; see [deployment gate](PRODUCTION_DEPLOYMENT_CHECKLIST.md).
- [ ] Approve current brand/content presentation, current availability claims and any future photo/logo use. No unsupported member stories, partner logos, metrics, schedules, certificates or guaranteed registrations.

## Source material prepared in this repository

- [ ] Reconcile [final audit](PHASE_9_FINAL_AUDIT.md), [demonstration sequence](COMPETITION_DEMO_SCRIPT.md), architecture, schema, security/privacy, asset provenance and AI usage log with the final checked-out commit.
- [ ] Verify exact installed technologies from package-lock.json. Runtime: Next.js App Router, React/TypeScript, Tailwind, Motion, GSAP/ScrollTrigger, React Three Fiber/Three.js/Drei and Supabase Auth/database/SSR. Verification: Playwright and axe. Lenis, runtime LLM/AI, generated photos/video and unused media plugins are not implemented tools.
- [ ] Use the current AI disclosure summary: Poojaa used ChatGPT for brainstorming, day-by-day planning, learning unfamiliar concepts, refining presentation wording, and coding help through error explanations and short code suggestions. Poojaa chose which suggestions to use and approved the project direction and scope. This is not exhaustive; reconcile additional assistance in the dated AI usage log before submission.
- [ ] Identify original SVG/procedural sculpture/connection mark and local Manrope/Source Sans 3 OFL assets. Keep official content source references separate from AI authorship and asset permission.
- [ ] Recheck source links, README setup, blank .env.example, lockfile and clean credential-free installation. Never include real environment files, test passwords, session state, personal reflections or raw provider logs in a source/Drive export.

## After separate deployment approval

- [ ] Verify the actual hosted URL, incognito/deep links, arbitrary-recipient email if offered, private caching, Secure cookies, RLS/ownership, errors, mobile and browser behavior. Local test results are not deployed verification.
- [ ] Create and review the final walkthrough on that origin using synthetic data, narration/captions and approved organizer timing. Phase 9's local rehearsal is source material only.
- [ ] Create the mandatory Word document only after final hosted URL and walkthrough are available; render/review every page. Include problem/research, concept, audiences, original-versus-existing features, architecture/schema, actual validation, limitations, asset/source credits and accurate AI disclosure.
- [ ] Prepare any required Drive folder/index; obtain explicit destination/sharing approval and verify reviewer access. No external folder, sharing or submission is authorized by Phase 9.
- [ ] Verify final links, commit hash, privacy, document/video availability and organizer-specific checklist before an explicit submission action.

## Phase 10A selected release, 6 December 2026

Poojaa approved a free Vercel Hobby guest demonstration with an assigned vercel.app domain and private authenticated testing. SMTP, an owned sender domain and public account/privacy operations are not configured. Keep both Supabase variables absent in hosted environments, new Supabase signups disabled, and existing local integration/confirmation/password protections intact. Verify actual anonymous access to the assigned Production domain before placing it in submission materials; a generated protected preview URL is unsuitable for judges. See [current deployment verification](PHASE_10_DEPLOYMENT_VERIFICATION.md) and [the runbook](PRODUCTION_DEPLOYMENT_CHECKLIST.md#phase-10a-restricted-free-release-runbook). At that preparation handoff no hosted URL/test result was available; the live follow-up below supersedes that checkpoint. The final Word document, final competition video, external submission/sharing and repository visibility change remain unauthorized. All new attribution and Git work use Poojaa.

## Live restricted guest URL - 6 December 2026

Owner deployed **https://interact-up-universe.vercel.app** on Vercel Hobby/Production/main and authorized independent hosted verification. Use this actual Production domain when recording future submission source material; it is a guest-only demonstration with public signup, recovery and account-backed prototype submission unavailable. Poojaa attribution is retained. Hosted results, the exact checked source release and the Communities canonical metadata follow-up are in [deployment verification](PHASE_10_DEPLOYMENT_VERIFICATION.md). Do not present private local account/RLS/email checks as public hosted features. Final Word/video/sharing/submission and repository visibility changes still require explicit approval.

Hosted evidence is recorded: 213 Chromium tests passed with one intentional mobile WebGL skip, real guest timer/persistence/cleanup passed, and Chromium/Firefox seven-width sweeps passed. WebKit core tasks completed but background-prefetch errors remain; Communities canonical metadata needs correction, and cold-network/device validation remains. Keep final competition sign-off and final materials on hold for those follow-ups. Cold and warm hosted synthetic timings are reported separately; neither is a field guarantee. GitHub verified a successful Vercel deployment for approved source ef70bac303a2c16ad7f74443de733002724c9a72; Poojaa confirmed the Ready Production deployment/domain and Vercel build logs bind that approved source commit to the live website. Source verification is resolved; the other follow-ups remain open.

## Phase 10B focused follow-up

Compatibility and self-canonical corrections are implemented for verification. Earlier hosted failures remain in the historical report; only executed post-fix checks may close those gates. The live restricted guest origin remains https://interact-up-universe.vercel.app. Owner has a physical Windows laptop/Chrome; tablet/mobile/Safari checks remain emulated/unavailable hardware unless explicitly reported otherwise. Final Word/video/folder/sharing/submission and repository visibility changes remain unauthorized. All new attribution and Git work use Poojaa.

### Current technical release decision - Phase 10B

The historical Phase 10A follow-ups above are superseded by the verified application release **4d9edb0709cfd1d26358025067dfd8c36ef7e917** at **https://interact-up-universe.vercel.app**. WebKit background-prefetch and Communities canonical defects are resolved and hosted regression-verified. Independent Vercel success and Poojaa's Ready/Production/main/source/domain confirmation establish deployment binding. Hosted: 29 passed/one intentional skip; 285 three-engine route-width views clean; actual guest timer/persistence and WebKit link navigation passed. Physical Windows/Chrome Incognito checks passed according to Poojaa. Local: 217 passed/one intentional skip, 18 unit contracts and static/build checks. Counts are separate scopes.

Technical guest demonstration is ready with declared limits: physical mobile/actual Safari and full screen-reader/field performance are unverified. Fresh interactive LCP median 624 ms and constrained sample 2,516 ms do not erase earlier slow-DNS measurements; complete conditions/limits are in the deployment report. Public auth/recovery/prototype submissions remain unavailable; private local integration is preserved. No official admission, opportunity availability, delivery or qualification is promised.

Final Word, final video, submission folder, permission/organizer-rule completion, sharing and organizer submission still require subsequent approval/work. No final materials were prepared by Phase 10B and repository visibility remains private. Use Poojaa for all attribution and distinguish implemented public guest behavior from privately tested account functionality.


## Phase 11B actual video deliverable — 6 December 2026

Poojaa authorized complete automated video production. The actual captioned MP4 and four requested sidecars now exist locally in ignored `tmp/competition-submission/`; see [full verification](PHASE_11B_VIDEO_VERIFICATION.md) for exact duration, size, codecs, hash, tools and limits. It is a genuine 6:45 public-guest/private-backend/mobile-emulation presentation, not the old test rehearsal. Capture, neural narration and editing were automated; do not describe it as manually recorded or narrated by Poojaa. Technical safeguards and private repository visibility are preserved.

- [x] Final local video, SRT, genuine thumbnail, actual narration TXT and production report prepared and verified.
- [ ] Poojaa's final visual/audio review and official competition duration/size/AI-narration/asset rules confirmed.
- [ ] Upload/sharing and organizer submission remain unperformed; do not publish `intermediate/` or private environment files.
- [ ] Final consolidated Word document remains uncreated and requires separate authorization.

The Phase 11A/earlier prohibitions on creating a video are historical and superseded only for this explicitly approved Phase 11B local production. They do not authorize Word creation, repository publication or external submission.

## Phase 11B.1 cinematic refinement

The newer local review candidate is `tmp/competition-submission/InteractUp_Universe_Walkthrough_Poojaa_Final.mp4` (6:12, 1080p, constant 30 FPS, H.264/AAC). The original 6:45 video and its four sidecars remain byte-identical. See [refinement verification and comparison](PHASE_11B_1_VIDEO_REFINEMENT.md) for all five new artifact names, exact final hash, actual checks and limitations.

- [x] Separate refined video and matching Final SRT, thumbnail, narration and refinement report produced and technically checked; only documentation is committed.
- [x] Synthetic Neerja narration, public guest/private recorded backend separation and browser-emulated mobile disclosure preserved. No public account/official registration or skill-evaluation claim.
- [ ] Poojaa's final audiovisual review and official competition/AI/asset requirements still need confirmation before any submission.
- [ ] No media upload, external sharing, repository publication, final Word or organizer submission performed.

## Phase 11C professional documentation

Poojaa authorized and received two separate actual Word documents, locally prepared and verified in ignored `tmp/competition-submission/`. See [document production verification](PHASE_11C_DOCUMENTATION_VERIFICATION.md) for exact names, 18/6 page counts, sizes/hashes, sections, real screenshots/diagrams, tools and checks. The owner confirms visual approval of the refined film; its final audio review remains pending. Earlier prohibitions on these two documents are historical; they do not authorize a consolidated submission or external upload.

- [x] Project documentation DOCX: complete research/design/features/architecture/four-table security/methodology/testing/performance/deployment/limits, with honest public/private boundaries.
- [x] Technologies, Development Tools & AI Usage Disclosure DOCX: actual tools and contributions, synthetic narration, deterministic Navigator and owner verification separated.
- [x] Both opened in Word 16; all 24 rendered pages inspected after fixes; hyperlinks, headings, tables, margins, images, page numbers, Poojaa metadata and credential screening passed.
- [x] Original/refined videos and all prior sidecars remain byte-identical; no generated binary is committed. Local report included.
- [ ] Owner final audio approval, organizer/file/AI policies and content permissions remain before submission.
- [ ] Final consolidated competition document, Drive/video sharing, access decisions and organizer submission remain separate, unperformed work. No links are fabricated.

## Phase 11D — complete local package, external links pending

On 6 December 2026, Poojaa authorized final local packaging, sanitized source delivery, an actual consolidated Word document and the three-document verification push. This supersedes earlier historical prohibitions on creating these materials; it does not authorize portal submission or repository publication.

The actual 25-file folder is `tmp/competition-submission/final-release/InteractUp_Universe_Poojaa_Round_1/`. The complete inventory, hashes, newly executed checks, historical evidence scope and remaining gates are in [Phase 11D verification](PHASE_11D_FINAL_SUBMISSION_VERIFICATION.md). Owner-only bulk-upload instructions are beside that folder at `final-release/UPLOAD_INSTRUCTIONS_Poojaa.md`.

- [x] Actual seven-page `01_Final_Submission_Poojaa.docx`, rendered in Word and visually reviewed; live URL and private repository reference clickable.
- [x] Approved 6:12 refined movie, 18-page project report and six-page tools/AI report copied byte-identically to numbered delivery names. Original 6:45 backup remains outside the package. All 13 prior root artifacts unchanged.
- [x] Actual 437,515-byte source ZIP from reviewed allowlist; no sensitive screening findings; CRC and extracted hashes passed.
- [x] Fresh extracted source passed npm ci, ESLint, TypeScript, guest production build, 18 unit contracts and five-route browser smoke. Zero reported install vulnerabilities; existing ESLint deprecation warning retained.
- [x] Two-page testing DOCX, eight labeled genuine screenshots, four diagrams, subtitles, thumbnail, narration disclosure, source quick start/security summary and integrity manifest included.
- [x] Live HTTPS origin opens without Vercel login; copied film fully decoded and played in Chrome at beginning/middle/end. Automated playback is not owner audio approval.
- [x] Poojaa attribution, public/private distinction, synthetic narration and actual testing limitations preserved; private repository verified through GitHub CLI.
- [ ] Five actual Drive links: folder, source ZIP, video, project DOCX and tools/AI DOCX. Connected profile did not match owner details; destination remains unconfirmed. No uploads or sharing performed.
- [ ] Least-permissive organizer-appropriate Viewer access and child-file playback/downloads verified.
- [ ] Insert real links into actual main Word file, rerender/review, refresh integrity manifest and replace uploaded document. **Current document has five explicit pending fields and is not submission-ready.**
- [ ] Owner final headphone approval and official duration/synthetic-narration/AI/file/sharing requirements. No official rules found locally; compliance is not invented.
- [ ] Outstanding content permissions/current programme availability and physical mobile/actual Safari/full screen-reader/field-performance limitations remain disclosed.
- [ ] Separate explicit authorization for any organizer portal submission.

Stop at the external-account/link boundary after the verified documentation push. No public signup, application, deployment setting, Supabase security, paid service, history rewrite or visibility change is part of this phase.

### Phase 11D real-link follow-up — 7 December 2026

Poojaa supplied all five links. This supersedes the missing-link gate above; remaining permissions/approval gates stay open. See the current revision at the top of [Phase 11D verification](PHASE_11D_FINAL_SUBMISSION_VERIFICATION.md).

- [x] Five actual artifact/folder links identified and inserted into the seven-page main DOCX as real clickable hyperlinks; zero missing-link fields.
- [x] Fresh signed-out downloads of source ZIP, film and both approved reports succeeded and matched approved SHA-256 values. Folder/ZIP/video landing pages opened without a login gate. Docs editor rendering timed out and is not marked passed.
- [x] Submission folder and its supporting tree inspected; eight screenshots and four diagrams present. No unrelated Drive access or sharing change.
- [x] Revised main/summary rendered in Word, all nine pages visually inspected; source/media/original reports preserved, and local integrity manifest refreshed.
- [ ] Replace the older uploaded main DOCX, supporting testing summary and manifest with these local revisions using Manage versions; preserve existing links.
- [ ] Confirm Viewer-only role and final preview/playback access; metadata does not expose role information.
- [ ] Final owner headphone approval, official duration/narration/AI/file/sharing requirements and outstanding content permissions/availability.
- [ ] Separate authorization for any organizer portal submission. Physical-device/accessibility/field-performance limits remain disclosed.

### Latest remote verification — two upload mismatches

The owner reported version replacement; independent downloads found two incorrectly versioned targets. This remote checkpoint supersedes any assumption that the correct local link-complete document is already uploaded.

- [x] All 26 visible files downloaded signed-out with HTTP 200; website and main folder opened without login.
- [x] Revised supporting summary and manifest match latest local files; source ZIP/video/tools report and remaining supporting materials match approved bytes.
- [x] Remote DOCX hyperlinks and Poojaa author inspected directly. Local main document remains correct and unchanged.
- [ ] Remote main DOCX: still the old 378,988-byte version, missing all five actual Drive links. Upload the correct local 379,183-byte main DOCX to the existing **01** file.
- [ ] Remote project DOCX: contains the main submission content. Restore the correct local 1,391,566-byte, 18-page report to the existing **03** file.
- [ ] Reverify after these two replacements: current manifest result is 22/24 matching entries, with exactly those two failures. Keep existing links; no local regeneration or new summary/manifest upload is needed.
- [ ] Viewer-only role confirmation, owner headphone approval and applicable organizer/content gates remain. Extra older root testing summary is distinct from the correct supporting copy. No automatic submission.

### Corrected-folder final integrity check

- [x] Current folder reidentified after uploads created new main/report IDs. All 24 manifest entries match both remote manifest and approved local files; the manifest itself also matches (25 intended files total).
- [x] Current main/report contents are correct seven/18-page approved versions; Poojaa author preserved. All 26 visible files downloaded successfully without login.
- [x] Uploaded main has all five Drive links and the live website URL, with no pending-link fields.
- [ ] One hyperlink destination remains stale: the embedded project-report link targets old ID `1E25CX2nwRHSFqyAeUrupMleRkhuwKZI5`, still containing the main submission. The correct new report is ID `11UDKh64ofe3vVf9A2JxHYSxEYy_LxvDe`.
- [ ] Restore the approved 18-page report at that embedded old target to preserve the current main/manifest hashes, or separately revise/reverify/reupload main and manifest for the new target. No edit made by this verification-only check.
- [ ] Viewer-only confirmation, headphone approval and applicable organizer/content requirements remain. Integrity passes; full submission readiness awaits the remaining destination/approval gates.

### Replacement project URL — local correction complete

- [x] Owner supplied report ID `1cnkmvrs0EiYu9jjgSqrznL89rpK1yr0s`; unsigned download matches the approved 18-page report.
- [x] Replaced only the main DOCX's project hyperlink attribute; all other parts/links/content/formatting/Poojaa metadata preserved. Seven-page Word rendering and all seven page pixels unchanged.
- [x] Refreshed main-document hash/size in manifest; 24/24 local entries pass and other 23 shipping files are unchanged. All five Drive targets and live URL verified signed-out.
- [ ] Owner to replace only main DOCX (379,228 bytes) and supporting manifest (5,501 bytes) through Manage versions, preserving current IDs; verify remote hashes afterward. Testing summary and project report need no further replacement.
- [ ] Final Viewer-only, headphone and applicable organizer/content approvals remain. No application or automatic submission action.
