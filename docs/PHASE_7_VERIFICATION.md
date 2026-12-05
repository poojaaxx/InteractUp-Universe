# Phase 7 - Browser-local Passport, Navigator and connected development journeys

Name correction: the owner is **Poojaa**. Historical Git identity/configuration excerpts retain their original spelling as evidence; they are not current instructions. See [correction record](AUTHOR_NAME_CORRECTION.md).

Date: 5 December 2026, Asia/Kolkata. Starting point: clean `main` at `e13141db70a3432fed4d434251ce6e433d615f3e`. Poojaa approved Phases 1-6 and authorized this phase's two local product routes, integration, verification and normal private Git push. Stop for review before Phase 8.

## Delivered product and composition

`/passport` is a complete browser-local development journal: shared context, next action, saved plan with real requirement state, local milestone definitions/dates, saved catalogue references, explicit local reflection save/edit/delete, actual-action timeline and deliberate reset. A new visitor starts empty; opening pages or selecting nodes does not fabricate progress. `/navigator` is an explainable editorial planner, not chat or AI: it reuses known audience/goal/filter/selection context, offers optional interests/activity type, explains recommendations and generates a separately saved plan.

Three lightweight original HTML compositions were rendered and inspected: [open folio](../tmp/phase-7/studies/study-1.png), [horizontal ledger](../tmp/phase-7/studies/study-2.png), [continuous thread](../tmp/phase-7/studies/study-3.png). The open folio provides the asymmetric cover/journal direction; the continuous thread informs the activity timeline. The horizontal module board was rejected as generic and disconnected. These are layout studies, not three fully implemented product prototypes. Final screens use existing typography/tokens, an original vector cover, readable timeline stops and honest requirement markers, without charts, XP, fictional metrics or another canvas.

The approved homepage/hero/Confluence, Constellation and six audience compositions remain. Integration adds thin save/review controls, Navigator/Passport menu links, audience product entrances, a full-local-Passport entrance from the existing homepage preview, actual timer bridging and accurate local-data wording. Existing quick navigation, timer controls, illustrative preview steps, source catalogue, public URLs and regression assertions remain. Organization guides primarily lead to Navigator guidance; their existing official pathways remain. Founder and untimed-practice drafts are still unsaved.

## Local architecture and stable schema

`features/growth/` separates record types/validation, local persistence/actions, matching/journey evaluation, milestones and route UI. Writes are centralized behind `mutateGrowth`/`write`; browser subscriptions use one growth event plus storage events. Both explicit preference update entry points call the same preference-tracking function. Hydration/restoration call only persistence, not activity tracking. Passport renders a public empty shell and reads personal data only in the browser. Navigator server HTML uses validated public query preferences. No personal record is server-rendered or put into public metadata.

Key: `interactup.growth.v1`. Version 1 stores:

| Field | Contract |
| --- | --- |
| `version`, `legacyImported` | Known version and whether earlier timer data has been reconciled |
| `events` | Up to 500 typed actions; bounded stable IDs, kind, ISO date (legacy exception below), optional validated goal/audience/initiative/reference; no reflection text |
| `saved` | Unique known initiative IDs and actual local save dates; unknown catalogue IDs are ignored safely |
| `reflections` | Up to 20 records: UUID, text <=1,000 characters, creation/update dates and goal/audience context |
| `plan` | One UUID, save date, original goal/audience/filter/initiative/search/type/view/interests snapshot, chosen reference and whitelisted self-report dates |

Milestones are derived from stable definition IDs and requirements rather than a competing persistence ledger. Validation accepts only known kinds/identifiers/dates, deduplicates events/saved IDs, bounds arrays/text and drops invalid known-schema entries. Missing data starts empty. Malformed JSON does not create activity; visible recovery/storage notices accompany unavailable reads. Unsupported full-record versions are retained without overwriting and growth writes are blocked until deliberate reset/recovery. No undocumented older full-product schema is guessed; the actual earlier two-key timer format is supported. Raw invalid/unknown data is not transmitted anywhere.

Successful actions persist locally; write failure retains the current record in tab memory and discloses that reload may lose changes. Save feedback distinguishes persisted, tab-only and blocked writes. Cross-tab changes re-read the origin's current storage. This is practical last-write-wins local storage, not transactional cross-tab merging or an encrypted account. History capacity blocks additional growth-record changes rather than silently discarding valid retained actions; reflections have an explicit capacity notice. These local limits are not a long-term backend retention policy.

## Event definitions and deduplication

| Event | ID and behavior |
| --- | --- |
| Direction / audience | `direction:<goal>`, `audience:<audience>`; first explicit choice per valid value, excluding Everyone audience; repeated choices do not inflate history |
| Information reviewed | `review:<initiative>`; only an explicit acknowledgement after reading, labeled self-reported; undo removes the current acknowledgement |
| Practice | `practice:<session UUID>`; actual timer reaches zero; pause/resume retains ID, fresh/repeated sessions get a new ID; repeated completion callbacks cannot duplicate a session |
| Earlier practice | `practice:legacy`; retained earlier marker, never a fabricated historical timestamp; only one reconciliation |
| Saved opportunity | `save:<initiative>`; first explicit save is retained as historical intent; removing/resaving changes the current saved list without inflating this event |
| Reflection | `reflection:<note UUID>`; creation event contains only metadata/reference; editing keeps the event, deletion removes its related event/text |
| Plan step | `report:<plan UUID>:<step>`; explicit self-report with date; reverse removes that current report; page visits do not complete steps |

No passive analytics, online-user claims, inferred profiles, recording, speech evaluation or external activity collection. ISO dates come from the browser clock, not an independent authority. The activity timeline is newest first, with unknown legacy dates last; it reveals twelve rows at a time. It does not expose note contents or private plan IDs in links.

## Milestone requirements

| Stable ID / name | Requirement and date |
| --- | --- |
| `direction` / First Direction | First explicit goal-selection event and its date |
| `discovery` / First Discovery | Current explicit information-review acknowledgement; self-reported understanding, not attendance |
| `voice` / First Voice | First actual completed timer session, or preserved earlier marker with date unavailable |
| `reflection` / Thoughtful Step | A retained explicitly saved reflection and its creation event; deleting all notes locks it again |
| `chapter` / Next Chapter | All requirements of the active saved editorial plan are met; date is the latest contributing known date |

Each definition appears once; repeated practice sessions remain history without duplicate First Voice markers. These are current local requirement markers, not permanent official awards: undoing a report/review, deleting notes, replacing a plan or explicitly clearing relevant data can change requirement state. The UI describes reversible/self-reported conditions. There are no points, certificates, verified skill gains or enrollment confirmations.

## Timer preservation and migration

The existing monotonic 30-second timer, prompts, pause/resume/reset/hidden-tab behavior and original marker keys remain. Starting a new session allocates a UUID; only reaching zero records a completion. Interrupted, reset or abandoned sessions earn nothing. The old homepage marker and full Passport use the same actual completion bridge; repeated sessions are recorded without duplicating the milestone. Clearing the original demo marker also clears local timer-session history, now explained beside that control; other notes/saved items/plans remain.

The earlier `interactup.practice-demo.v1` value `timer-complete` and validated optional context are reconciled once. Original completion time was never stored, so migration uses `at:null` and displays “Earlier completion; date not recorded.” A new timer completion records its real timestamp before setting the legacy marker, preventing it from being imported again as a second session. Unknown legacy context does not become invented context. Full deliberate reset clears both formats and the current editor draft, retaining shared browsing preferences.

## Navigator rules and all six audiences

The existing Constellation matcher applies hard audience, search, programme-type and explicit-goal filters first. Optional interests require any shared editorial goal. Primary selected-goal priority remains; within relevant ordering, interest overlap, existing saved intent and prior review explain ties. Stable catalogue order resolves equal scores. No current availability is assumed. A manually selected initiative remains selected, with an outside-filter explanation if necessary, rather than being silently replaced by a recommendation. An honest no-match state offers explicit broadening. Company context offers verified organizational information/preparation alternatives, not fabricated programme matches.

Students, professionals, community participants and founders receive Understand a possibility -> Try an explanation -> Keep a useful thought -> Choose what comes next. Links reuse source detail, the existing timer, informed local reflection and public discovery. A matching selected-reference review, timer for the plan's goal, retained note for that goal and reversible next-decision report determine completion. Completed activity informs the next unfinished step rather than an AI score. Founder guidance can continue to `/for/founders`; no investor/mentor/co-founder matching is implied.

Institutions and companies receive Understand the context -> Prepare a useful question -> Choose your next conversation. These are explicitly self-reported information/preparation decisions. They link to existing audience guides and the official programme/contact routes; no personal timer milestone is required and no external enquiry delivery is verified.

Generating a draft earns nothing and does not save. Saving snapshots context; saving the same draft again is disabled/idempotent. A saved draft is labeled saved rather than still “not saved.” Preference changes leave the saved plan/history intact and Passport explains the difference. Loading saved context and replacing a plan are explicit actions; replacement keeps activity, saved items and reflections while resetting the new plan's reports. Passport evaluates current next actions from that saved snapshot; after completion it can continue the existing direction without regeneration.

## Reflections, privacy and deletion

Reflection is optional. Before saving text, the dedicated editor states that it is plaintext local device storage without encryption, confidentiality, account sync or backup; the visitor must acknowledge this and explicitly save. General next-step notes and reflection without saving are offered alternatives. Text never enters public URLs, timeline payload text, analytics, APIs or third-party requests. Edit/delete are functional; editing requires acknowledgement again. Founder and original untimed-practice drafts remain memory-only unless a visitor separately chooses the dedicated editor.

The deliberate inline reset has separate Keep my data and Yes, clear actions. It removes local activity, saved references, reflections, plan and both practice-demo keys, resets the editor and returns focus to its stable trigger. Shared goal/audience/filter preferences remain. Deleting one reflection or reversing a self-report recomputes requirements; there is no claim to erase third-party/browser backups or protect a compromised/shared device. Local records remain user-editable and are not tamper-proof evidence.

## Mobile, accessibility and motion

Both routes retain semantic headings/landmarks, native labels/controls, pressed-state text, visible focus, explicit requirements, status messages and noncolor completion cues. Generated-plan focus moves to a stable heading. Reflection edit/delete and saved-item removal move focus to stable controls/headings. Confirmation cancellation/reset restores its trigger. Journal section links reveal the relevant native disclosure, including cross-route reflection links. Empty states are intentional and no onboarding/sign-in is required.

Mobile removes the decorative cover, prioritizes context/next action, compacts roadmap stops and uses section links plus native disclosure for optional milestones/reflections/history. Empty and fully expanded journals differ substantially in height; keeping all completed notes/requirements open is naturally longer. The timeline paginates rather than rendering all 500 actions at once. Existing Motion mini owns finite generated-plan/reset transitions; no continuous loop, new WebGL or heavy chart library. Reduced motion keeps all content and disables transforms.

All seven viewport widths passed overflow assertions on both routes (document width equals viewport width); neither route contains a canvas. Captured default document heights in pixels:

| Width | Passport | Navigator |
| --- | --- | --- |
| 320 | 3,078 | 4,028 |
| 375 | 2,958 | 3,801 |
| 390 | 2,862 | 3,440 |
| 768 | 2,617 | 2,793 |
| 1,024 | 2,578 | 2,725 |
| 1,440 | 2,590 | 2,550 |
| 1,920 | 2,598 | 2,507 |

Representative desktop, narrow/mobile, populated journal, generated/completed plan, organization, timeline and editor captures were visually inspected. The fully expanded populated mobile journal is approximately 6,369 px tall at 390 px; disclosures, section anchors and twelve-row history pagination help, but this is still a long personal record. No claim of physical-device validation.

## Executed checks

- Final exact application source: `npm run lint`, `npm run typecheck` and credential-free `npm run build` passed. Final review helper changes were linted again successfully.
- Full production Playwright suite: **155 passed, one intentional mobile hero WebGL skip, 156 cases in 4.0 minutes**. All original 114 cases/assertions remain; 21 new growth scenarios execute in both desktop Chromium and mobile reduced-motion Chromium (42 cases). An earlier complete 156-case run also passed 155/one skip before the final no-script and unavailable-reference safeguards.
- Growth coverage includes empty states, explicit/deduplicated dated actions, earlier-marker migration with unknown date, abandoned/reset/repeated timers, synchronized saves/removal, reversible information review, informed reflection save/edit/delete and private URLs, confirmed/cancelled reset, malformed/unsupported/blocked storage, cross-tab updates, all six audiences and three goals, hard filters/interests/manual selection, no-match/history, explicit plan replacement, actual journey completion/reversal, keyboard/reduced-motion/seven widths, errors/network boundaries and delayed hydration.
- Existing homepage, hero, source-linked catalogue, Constellation/directory/filter/history, six audience routes and original practice/preview regressions passed unchanged. The five previous test files are unchanged.
- Actual visual capture pass recorded **zero browser errors**; the independent **50.48-second** walkthrough also recorded zero page errors and used a real 30-second timer without seeded activity or clock acceleration. Representative corrected recording frames were inspected. Recording is separate from screenshots because full-page capture resized the initial recording's frames; the final video avoids that capture distortion.
- Additional final production no-JavaScript check passed: both notices are visible and Navigator source descriptions/links remain readable. Local planning/progress deliberately needs JavaScript.
- New routes produced no external-service or private-URL requests in the browser tests. This is scoped browser evidence, not an exhaustive security/accessibility audit.

The initial suite caught missing explicit direction events from the Constellation preference update path. Both update entry points now delegate to one tracking function; no previous assertions were weakened. Review also clarified saved/tab-only/failed feedback, stopped repeat saving of one draft, made linked disclosures reveal their editor, explained original-marker clearing and preserved focus after removal/reset. A delayed-script regression also verifies that native planning/filter controls remain disabled until React owns their events; this fixes a timing-dependent pre-hydration filter loss without changing any prior test. No-JavaScript notices describe the local feature boundary. These are implementation corrections, not claims that compilation alone establishes usability.

## Actual production measurements

Measured against the clean Phase 6 build before edits, then the final production build on localhost:3100. Three cold HTTP-cache loads per route, Chromium 1440x900, DPR 2, unthrottled Windows host; hero uses SwiftShader software GPU and its existing DPR cap. Sizes are encoded response bodies, not full HTTP transfer; timings are local lab observations, not field/mobile guarantees. The homepage/Constellation helpers separately measure initial baseline loading and interactive loading. The table uses initial JavaScript and interactive LCP/readiness; new growth routes measure empty-record initial loading.

| Measurement | Phase 6 before | Phase 7 after |
| --- | --- | --- |
| Homepage initial JavaScript | 170,850 B | 174,190 B (+3,340 B, 1.95%) |
| Homepage deferred 3D | 246,062 B | 246,062 B (unchanged) |
| Homepage median text LCP | 420 ms (352-460) | 560 ms (544-568) |
| Homepage median scene readiness | 1.900 s (1.759-2.035) | 2.175 s (2.171-2.326) |
| Homepage observed CLS | 0 | 0 |
| Constellation initial JavaScript | 166,404 B | 169,602 B (+3,198 B, 1.92%) |
| Constellation optional Motion mini | 3,171 B | 3,171 B |
| Constellation median interactive LCP | 364 ms (288-508) | 256 ms (184-260) |
| Constellation median interactive readiness | 680 ms (453-898) | 372 ms (277-386) |
| Constellation interactive CLS | 0 | 0 |
| Passport initial JavaScript | Not implemented | 169,282 B |
| Passport median LCP / readiness | Not implemented | 156 ms / 266 ms |
| Navigator initial JavaScript | Not implemented | 167,788 B |
| Navigator median LCP / readiness | Not implemented | 192 ms / 283 ms |

Passport LCP samples: 156/164/140 ms, readiness 254/298/266 ms. Navigator LCP: 256/164/192 ms, readiness 346/256/283 ms. Both have observed CLS 0 in all three runs. Each defers 3,171 B of Motion mini until generate/reset disclosure; both settle to zero animation-frame requests over the measured idle second, zero running animations and zero canvases. Constellation likewise has zero idle frame requests/animations/canvases. One separate post-change Constellation baseline (before its measured interaction) observed CLS 0.00169; do not generalize interactive zero to every load.

The shared local store/actions and integration controls incur the measured initial payload increase. Dedicated Passport/Navigator interface markers were absent from all nine homepage initial JS chunks; this checks route UI separation, not absence of intentionally shared storage logic. No dependencies were added. The hero's renderer/geometry remain unchanged: 28,968 triangles and six draw calls including shadow passes, DPR 1.4987, stable frame count at rest in every pre/post run. The homepage remains the only WebGL canvas.

Homepage LCP/readiness increased by 140/275 ms at the median in this run; Constellation timings decreased. These samples are too small and host-dependent to assign the timing difference solely to the added 3.3 KB, claim an optimization, or guarantee a budget on physical devices. The payload delta is reproducible within these builds, while real-device/network profiling remains outstanding. All performance helpers recorded zero browser errors. Raw JSON contains all samples and conditions.

## Browser artifacts and recording

Generated evidence is ignored under `tmp/phase-7/` and not committed. Links are local and do not resolve in a fresh clone without supplying artifacts. Screenshots, interaction assertions and representative recording frames were reviewed; this is not a real-device motion audit.

- [Passport desktop](../tmp/phase-7/review/passport-1440.png), [mobile](../tmp/phase-7/review/passport-390.png), [narrow mobile](../tmp/phase-7/review/passport-320.png).
- [Navigator desktop](../tmp/phase-7/review/navigator-1440.png), [mobile](../tmp/phase-7/review/navigator-390.png), [narrow mobile](../tmp/phase-7/review/navigator-320.png).
- [Generated journey](../tmp/phase-7/review/generated-journey.png), [saved completed journey](../tmp/phase-7/review/saved-complete-journey.png), [active journal](../tmp/phase-7/review/passport-active-1440.png), [active mobile](../tmp/phase-7/review/passport-active-390.png), [persisted state](../tmp/phase-7/review/passport-persisted.png).
- [Milestones](../tmp/phase-7/review/completed-milestones.png), [timeline](../tmp/phase-7/review/activity-timeline.png), [saved opportunities](../tmp/phase-7/review/saved-opportunities.png), [explicit reflection editor](../tmp/phase-7/review/reflection-editor.png), [saved detail](../tmp/phase-7/review/saved-initiative-detail.png), [no match](../tmp/phase-7/review/no-match.png), [reduced motion](../tmp/phase-7/review/navigator-reduced-motion.png).
- Three `goal-*.png` and six `audience-*.png` journey captures, all seven viewport pairs and [layout/error observations](../tmp/phase-7/review/visual-review.json).
- [Actual full walkthrough](../tmp/phase-7/review/growth-walkthrough.webm): explicit goal -> Navigator -> generate/save -> selected initiative -> save/review -> real 30-second completion -> Passport -> actual milestone/next action -> explicit example-note save/self-report -> reload persistence. No clock acceleration or seeded achievement is used in this recording; its reflection is clearly walkthrough example text.

Reproduce captures with `scripts/review-growth.mjs` (screenshots) and `scripts/review-growth-walkthrough.mjs` (independent real-time video) on localhost:3000, production metrics with `scripts/review-growth-performance.mjs` and the existing hero/Constellation helpers on localhost:3100. Raw pre/post baselines remain under ignored `tmp/phase-7/`.

## Required Phase 8 work and remaining limits

Before any backend connection: design owner-scoped schema/RLS and server input validation; implement verified authentication/session refresh and private-cache behavior; preserve client event IDs for idempotency; define explicit consented local-import preview and conflict/deduplication rules; preserve unknown legacy dates/provenance; define note retention/deletion, export/backups, storage limits and multi-device conflict resolution; test anonymous/other-account access and duplicate/concurrent writes. Private reflections must never be automatically uploaded. Local completion cannot be upgraded to an official qualification, independently verified skill or registration without legitimate evidence and authorization. None of this server work is implemented.

The five-reference catalogue and unknown schedules/terms/availability remain. Current source/media/brand approvals, physical devices, Safari/Firefox, full screen-reader behavior, actual-browser zoom, field performance, long-term multi-tab concurrency, backend/service security and deployment remain unverified. No external AI, audio capture/evaluation, payment, social messaging, certificate or live participation delivery. Browser storage can be cleared, edited or denied; no confidential-account or lifetime-proof claim is made. Fully expanded personal journals remain long, with disclosures/anchors to make tasks reachable.

Repository-local author/committer: Pooja `<poojaavijayakumar@gmail.com>`, intended private `origin/main`, authorized message `Build Growth Passport and personalized development navigator`. Review full staged contents for secrets/artifacts, push normally and verify matching local/remote hashes and a clean tree at handoff. No global Git change, AI trailer, force push, history rewrite or deployment.

Local URLs: http://127.0.0.1:3000/passport and http://127.0.0.1:3000/navigator; existing homepage, Constellation and audience routes remain. Leave development preview running. **Stop after Phase 7 for Poojaa's visual and functional review. Do not start Phase 8 without approval.**
