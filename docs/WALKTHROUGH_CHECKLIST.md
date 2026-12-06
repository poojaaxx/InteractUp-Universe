# Walkthrough checklist — Phase 11A preparation / Phase 11B produced

Current status: the separate Phase 11B.1 refined video is produced and technically verified; see [cinematic refinement verification](PHASE_11B_1_VIDEO_REFINEMENT.md). The original Phase 11B video and [original verification](PHASE_11B_VIDEO_VERIFICATION.md) are preserved. Poojaa does not need to manually capture, narrate or edit it. Earlier unchecked preparation steps below remain the historical Phase 11A manual plan, not new owner tasks.

Owner/presenter: **Poojaa**. Prepared 6 December 2026. Proposed film: **6:45**. Complete script: [narration](WALKTHROUGH_NARRATION.md). Exact routes, shots, clicks and captions: [recording plan](WALKTHROUGH_RECORDING_PLAN.md). These checkboxes are future owner actions, not claims that a final recording exists.

## Approval and rules before recording

- [ ] Obtain the official duration/file-size/format rules, deadline/timezone, permitted editing, AI disclosure, judging criteria and repository-access requirements. This 5–7-minute proposal is provisional; no organizer rulebook was supplied.
- [ ] Approve the narration and the PUBLIC / PRIVATE / EMULATION distinctions, including whether private authenticated footage is permitted by the competition.
- [ ] Explicitly approve final recording before starting it. Phase 11A authorizes documentation preparation only, not capture of the final video, Word creation, submission folder, sharing or organizer submission.
- [ ] Confirm the public guest origin remains https://interact-up-universe.vercel.app and note the source used for the eventual recording. The verified technical baseline is `691c8fe5187741c5dcd88c4d436e77da831b85bb`. This presentation commit does not change application source.

## Free tools and recording settings

Recommended: **OBS Studio** for capture and **Shotcut** for editing, both available without a paid plan. Use official downloads only. OBS supports window capture, audio sources and scene previews; its guide recommends setup and test recordings. Shotcut offers a free editor and H.264 export presets. These are recommendations, not installed or tested tools on this laptop. No software is installed in Phase 11A.

Sources reviewed 6 December 2026: [OBS official site](https://obsproject.com/), [OBS quick start](https://obsproject.com/kb/quick-start-guide/), [Shotcut official site](https://www.shotcut.org/), [Shotcut export FAQ](https://www.shotcut.org/FAQ/). The settings below are a practical proposal, not competition requirements or vendor guarantees.

- [ ] Use the available Windows laptop/Google Chrome. Connect power, close unnecessary workloads and leave hardware acceleration at its normal supported setting. If 3D is unavailable, use its genuine static fallback; do not enable unsafe graphics flags for the owner's recording.
- [ ] Target **1920 × 1080, 16:9, 30 fps**, with Chrome at **100% page zoom** (`Ctrl+0`). Use a native 1080p display if available. If the laptop is lower resolution, capture its actual sharp native frame and fit it on a 1080p canvas with clean margins, or use a readable native 720p export if allowed. Do not stretch text or claim upscaling adds detail.
- [ ] In OBS, use Tools → Auto-Configuration Wizard for recording, then inspect Settings → Video. Set canvas/output to the chosen resolution and 30 fps; use a supported hardware encoder if available, otherwise the wizard's stable choice. This recording task does not require streaming.
- [ ] Add a **Window Capture** source for the clean Chrome window. Use a dedicated private scene with a tighter crop; never use whole-display capture for credential entry. Preview the exact frame before each take. Use a capture hotkey that does not conflict with the website.
- [ ] For public desktop footage show the real HTTPS origin briefly, then frame the product. Hide bookmarks, irrelevant tabs, profile/avatar details, desktop taskbar and browser notifications. Keep the cursor visible and movements deliberate. Do not show Chrome's password manager or autofill suggestions.
- [ ] Turn Windows Do Not Disturb on; close chat/email/calendar/password-manager windows. Disable notification previews for the recording session. Do not change security software or the application's CSP/authentication controls.
- [ ] Record locally, preferably to MKV where supported; remux in OBS afterward if the editor needs MP4. Store raw files in an owner-controlled local location, outside Git and outside automatic sharing/sync. Do not create a final submission folder in this phase.

## Audio and narration

- [ ] Choose a quiet room and a headset/USB microphone if already available. Position it about 15–20 cm away and slightly off-axis. No purchase is required.
- [ ] Select the actual microphone in OBS audio settings. Disable desktop audio if it captures unrelated apps or creates echo; the website needs no audio track. Use headphones while reviewing.
- [ ] With later recording approval, make a 20-second scratch microphone/capture test, play it back and check clear speech, no clipping/echo and readable UI. Aim for speech peaks roughly **−12 to −6 dBFS**, safely below 0 dBFS. If text/GPU capture stutters, lower the capture load rather than speeding up the website.
- [ ] Rehearse the narration at around 125–135 words/minute, allowing the full real timer and visual holds. Read each numbered paragraph against its matching segment. Adjust narration/optional B-roll to the actual pace; do not speed the timer or rush the technical names.
- [ ] Prefer Poojaa's own voice. Record paragraph by paragraph if easier; keep natural breaths. A separate voiceover can be synchronized with genuine actions, with no fabricated state or promise of assessment by the website. Background music is optional and unnecessary; check rights if later used.

## Prepare the connected public state

- [ ] Open a fresh PUBLIC Incognito window with no prior saved data. Keep it alive until every public shot is complete. Do not clear/restart it between Navigator, practice and Passport.
- [ ] Start `/`, select confidence and Students, open Constellation and Fluency. Save/review once. Record the true visible action/result; if already saved, do not toggle it off accidentally.
- [ ] Keep the main tab for the continuous journey. Use a second public tab for audience/institution/company B-roll, then restore the explicit confidence/Students/Fluency URL in the main tab if preferences changed.
- [ ] Generate and deliberately save the Navigator journey. Generation alone is not persistence. Keep any pending/error states honest.
- [ ] Load practice controls before its take if deferred. Keep the actual 30-second completion unaccelerated. Do not use test clock installation, DevTools storage edits or seeded milestone data.
- [ ] Open Passport, show only legitimately earned state, reload and verify the plan/reference/practice remain. Keep reflection panels closed. Do not claim this storage survives Incognito closure or synchronizes across devices.
- [ ] Show public signup restriction in a brief optional cutaway: Account → **Create account**, showing “Public signup is temporarily unavailable.” Do not try to register or sign in publicly. If added, substitute this for optional B-roll to retain the duration.

## Prepare the private backend safely

Do this preparation off camera. Existing private credentials remain in ignored local files; never paste them into this checklist, a terminal transcript, recording overlay or chat.

1. Use the existing separate configured local application. If it is already running at `http://127.0.0.1:3000`, reuse it; do not kill unrelated processes or start another server on the same port. If it is not running, open PowerShell at the project root and run:

   ```powershell
   npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
   ```

   Dependencies are already installed. No install, migration, global setting, provider signup or deployment change is needed. Keep this terminal outside capture; logs may contain sensitive URLs. Do not display `.env.local` or `.env.test.local`.

2. In a separate private browser profile/window, sign in through local `/sign-in` using the existing dedicated synthetic account. Keep all sign-in, email/password/autofill and token-bearing redirects outside capture. Do not use Poojaa's personal account. Do not create more users, disable confirmation, lower password rules or enable public signup.
3. Wait for ACCOUNT MODE and successful account loading. Check the selected account's synthetic records off camera. Avoid any existing private reflections. Use only the planned synthetic reference/plan and `Walkthrough Demo` request. Do not clear unrelated records to make the scene look empty.
4. Configure the private capture crop and persistent “PRIVATE LOCAL · Live Supabase · Synthetic data” label. Avoid `/account`'s authenticated-email paragraph. If any sensitive field could enter the frame on scroll, keep it excluded with a fixed crop/opaque mask and preview that entire movement. Prefer not recording secrets at all to masking afterward.
5. Capture actual save → confirmed state → Passport reload. For a request, use `walkthrough@example.com` as reserved illustrative contact data, **not** an account credential; leave optional message blank. No external delivery happens. Submit only once, respecting existing hourly limits. Do not use a screenshot as proof of a new database write.
6. If private authentication/persistence is unavailable, stop that segment and resolve it privately. Keep the failure honest or defer the take; do not change a label on guest footage to make it look authenticated. Do not claim a newly recorded backend success from historical verification alone.
7. After a later approved take, withdraw/delete only its newly created synthetic request and sign out through Account → **Sign out** off camera. Never wipe another account, clear quota counters or delete the identity. Public guest originals remain separate.

## Mobile emulation and architecture

- [ ] In the same public guest session, use Chrome DevTools device toolbar at **390 × 844 CSS pixels**, viewport scale 100%. Capture only the page area with a visible “Chrome mobile emulation” caption; no console/storage/Network panels. Rehearse homepage → navigation → Explore → Directory → selected reference → local Passport.
- [ ] State that physical Windows/Chrome checks passed, while physical phones and actual Safari remain untested. Playwright WebKit is not actual Safari. Resizing the current session does not demonstrate cross-device synchronization.
- [ ] Prepare the two-row PUBLIC / PRIVATE architecture treatment from the recording plan in the editor after approval. Use actual technology names; do not show a live provider dashboard, invented metrics, unused Lenis/LLM services or a fictitious cloud-sync path for the public release.
- [ ] Use the existing approved screenshots/artwork listed in the recording plan; inspect each before reusing it. A still must remain a still, not fake interactive footage. Do not create AI-generated website screenshots or use old private rehearsal video without full sanitization.

## Editing, privacy review and export — after recording approval

- [ ] Assemble the 15 segments against the 6:45 timeline. Use direct cuts and at most brief dissolves, small section labels and consistent Living Weave typography/colours. Keep the hero/interaction the focus, not decorative intro graphics.
- [ ] Shorten navigation waits only; preserve the real speaking timer and the order of actual private saves/confirmations. Label shortened private navigation as planned. Do not misrepresent instantaneous performance or merge guest storage into a cloud-persistence claim.
- [ ] Add accurate readable captions, proofread names/technical terms and keep 10% safe margins. Title/closing credits use **Poojaa**. Include the independent competition-prototype and public/private distinctions. Match any required AI assistance declaration to `AI_USAGE_LOG.md`; do not imply no assistance or a runtime AI feature.
- [ ] Review every private frame, including the first/last frames, transitions, tooltips, loading, autofill, scrolls, browser chrome and thumbnails. Use opaque masking rather than weak blur for any retained identifying region. Listen for spoken emails/passwords and inspect captions, filenames, metadata and chapter labels. Exclude raw account IDs, login email, session state, API keys, auth links, provider logs and private notes from both raw capture and export whenever possible.
- [ ] Export from Shotcut's video export panel using an H.264 high-profile **MP4**, AAC audio (48 kHz, 160–192 kbps), 30 fps, chosen 16:9 resolution. A starting bitrate of **8–12 Mbps** at 1080p is reasonable; verify UI readability and adapt to the official size cap. At 6:45 this is roughly 415–618 MB including 192 kbps audio, before small container overhead. Do not confuse the editor project file with the exported video.
- [ ] Watch the complete exported file locally with headphones, confirm 5–7-minute duration subject to official rules, clear audio/text/captions, genuine interactions, no exposure and the correct live URL. Test playback in a second local player if available. No automatic upload, public video hosting, submission folder or sharing is authorized here.

## Remaining owner actions

Confirm organizer rules and narration/timing, then approve recording separately. Verify OBS/Shotcut availability and laptop capture performance, prepare safe synthetic account access off camera, perform the future rehearsal/capture, inspect all sensitive regions, approve the edited export and later authorize submission materials/access/sharing. No final video, title media, architecture image, Word document or consolidated submission package has been created by this preparation.


## Phase 11B automated production outcome

- [x] Actual captioned 6:45 MP4, H.264/AAC, 1920 × 1080 and constant 30 FPS produced under ignored `tmp/competition-submission/`.
- [x] Genuine public 3D/static, personalized discovery, six audiences, Constellation, Navigator, complete real timer and Passport/reload footage.
- [x] Real separate private authenticated save/plan/reload/prototype storage; off-camera sign-in; explicit private label; only the newly created synthetic request deleted afterward.
- [x] Clearly labeled mobile browser emulation; no physical-mobile/Safari claim.
- [x] Segmented Neerja neural narration, burned captions plus SRT, genuine thumbnail, final narration TXT and production report.
- [x] Actual stream/full-decode, audio-level, subtitle and representative-frame verification; exact results/hash in the Phase 11B report. No media committed to Git.
- [ ] Owner reviews/approves the playable export, synthetic voice and organizer rules before upload. No manual recording/narration/editing is requested.
- [ ] External upload/submission/access decision and final Word submission remain separately authorized future actions.

## Phase 11B.1 cinematic refinement

- [x] Separate `_Final.mp4`, updated Final SRT/thumbnail/narration and refinement report exist in ignored `tmp/competition-submission/`.
- [x] Twelve-second launch montage; Constellation at 0:35; six audience purpose captions timed to narration; larger desktop/mobile presentation and 38 px captions.
- [x] Genuine full speaking timer and Passport before/after, save and reload retained; private recorded workflow and mobile-emulation boundaries remain explicit.
- [x] Required media streams, uniform frame intervals, full decode, audio alignment/levels, subtitle timing, representative visual review and actual Chrome playback checked; exact hash/results in the new report.
- [x] Original five deliverable hashes unchanged; media remains untracked; no application/deployment/database changes or external media upload.
- [ ] Owner headphone/visual approval and organizer size/duration/AI-narration/asset rules remain before submission. Automated ASR is not human listening certification.
- [ ] Final Word, sharing and organizer submission remain separate, unperformed work.
