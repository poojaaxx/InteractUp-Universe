# Phase 4B — complete homepage verification

Name correction: the owner is **Poojaa**. Historical Git identity/configuration excerpts retain their original spelling as evidence; they are not current instructions. See [correction record](AUTHOR_NAME_CORRECTION.md).

Date: 3 December 2026, Asia/Kolkata. Starting point: clean main at `b0958ce1e37d090c372ff55c11c86e8e2db0f2ca`, after Poojaa's explicit visual approval of Phases 4A/4A.1. Scope is the complete homepage with functional local interactions. No dedicated discovery/audience pages, production accounts, backend, registration/enquiry delivery, AI API or deployment.

## Implemented journey and art direction

The approved Confluence geometry, scene/materials/camera, fonts, colors, goal perspectives, renderer lifecycle, DPR and fallback behavior are preserved. Hero integration changes its working CTA/short availability note, placement inside the page-wide main landmark and a three-line support-copy space reservation to prevent font-loading reflow, without changing the final composition. Skip-link opacity is now explicitly zero outside keyboard focus; the original offscreen positioning is retained. This prevents offscreen paint appearing in tall section screenshot clips. Native keyboard activation still reveals the link and focuses main.

The homepage continues through these distinct compositions:

1. Audience discovery: six optional editorial rows and an updating violet panel. Everyone can browse without onboarding.
2. Ecosystem: a dark HTML/SVG network with five named source references, direct shared-goal connections and a contextual panel. Mobile uses equivalent labeled tiles rather than a cramped network.
3. Opportunities: an asymmetric illustrated journal; a large featured reference and compact ruled entries, working goal/audience filters, native details, official source links and a truthful schedule note.
4. Practice: deep-violet typographic prompt, actual 30-second timer, pause/resume/reset, original prompt selection, untimed reflection and clear completion.
5. Passport: a paper-like illustrative preview with three selectable explanatory steps, selected-goal context and one genuine local timer-completion demonstration milestone.
6. Human context: original coral conversation artwork and an editorial invitation about listening/sharing, rather than an invented person or testimonial.
7. Collaboration: separate institutional and company/brand articles, published programme information and verified external contact actions.
8. Closing and footer: lime typography, lightweight path continuity, useful anchor navigation, official links, Poojaa's project attribution and local-data/accessibility information.

Audience and ecosystem were separated from the early merged H02 sketch to keep six audience choices and a labeled network readable. The user-approved Phase 4B brief explicitly requests both. The original wireframes remain historical design references, not screenshots of the implemented page. No filler social-proof, counters, photos or testimonials were added.

## Content provenance and rights

- [Official homepage](https://www.interactup.in/), rechecked 3 December 2026: published references to fluency chapters, Connect Circle, Mind Nutrients and Startup Launchpad. Summaries are brief editorial paraphrases; source/review/caveat fields travel with each reference. A published name is not proof of current operation or availability.
- Connect Circle is labeled as an archive reference from a May 2026 announcement. No dated announcement is represented as a future event. The schedule note explicitly states that a current event schedule has not been verified; no fake event fixtures are shown.
- [Official University Immersion page](https://www.interactup.in/immersion.html), rechecked the same day: general New Delhi experiential programme, teamwork/leadership/activity themes. Prices, dates, terms, partnerships and outcome guarantees are not reproduced as current facts.
- The official homepage's partnership contact resolves to `https://wa.me/918383848516`. That exact published link is used in the company pathway/footer. The source link was inspected; no WhatsApp message was sent, enquiry delivered or response verified. No email/social account was invented.
- No official/stock/member photograph, logo asset or testimonial was acquired/reused. Original inline SVG speaking/table/fold/idea/window artwork and the coral invitation supply visual warmth without depicting fictitious members. Existing local fonts/OFL licenses remain unchanged. No image/video generation service was used; the WebM is an actual browser recording, not website media.

`src/features/discovery/content.ts` separates source-linked Initiative records, proposed audience/tag curation, original practice prompts and illustrative Passport steps through distinct exports/types and explicit source/discovery fields. Actual local timer activity lives separately in `features/passport/local-activity.ts`. Editorial tags are suggestions, not official eligibility rules, partnerships or a personal network.

## State, interaction and accessibility

- Existing `useGoal` now delegates to the common preference store; `useAudience` uses the same subscription/write/validation logic. Valid `goal`/`audience` URL parameters take priority, then validated browser preferences, then confidence/all defaults. URL writes preserve other parameters, hash and Next history state. No duplicate goal provider or inferred personal profile.
- Preferences use `interactup.preferences.v1`. A clear action removes the stored preferences and URL selections. Invalid/malformed values are ignored; storage-write failure keeps a session fallback and displays a truthful note. No authentication or server request.
- Audience changes update the editorial panel and matching discovery references. All paths are initially available; the chosen goal ranks them first. Explicit goal filters narrow the list and update the shared goal. Audience filtering can produce an honest empty state (for example companies), with reset/collaboration actions. Counts reflect the actual loaded reference array, not community membership.
- Ecosystem nodes are native buttons with pressed/focus states. Edges mean shared editorial goal tags only; no personal relationships or popularity. The same content is reachable on keyboard/touch/mobile, with contextual related buttons. It is a preview, not a dedicated Constellation feature; there is no second canvas.
- Timer uses a monotonic deadline and a cleaned-up 200 ms interval while running, not a drift-prone decrement counter. Pause preserves the remainder; prompt changes/reset start from 30 seconds. A hidden tab pauses it. No microphone, media recording, speech recognition, scoring, AI or measured skill claims. Timer seconds are not live-announced; state changes/completion use a polite status. Untimed reflection is available, and notes are neither stored nor sent.
- Finishing the countdown sets `interactup.practice-demo.v1` to a local completion marker. It can survive reload or be explicitly cleared. Clicking illustrative Passport steps does not earn activity. The milestone describes a finished timer only, never official credits/certification or verified speech.
- Available navigation now reaches real homepage anchors; mobile dialog Escape/Tab containment and trigger focus restoration remain. Explicit navigation closes the dialog, then moves focus to the section after cleanup. Main/contentinfo landmarks, heading hierarchy, native details/selects/radios/buttons, visible focus and noncolor selection states are retained. External links identify new-tab behavior.

## Animation and loading ownership

CSS retains ordinary hover/focus feedback and the approved hero entrance. Fiber alone owns the sculpture. Motion mini owns the small audience/ecosystem/Passport panel translations; it imports near each panel, keeps the HTML tree stable and uses native animation controls that cancel on replacement/cleanup. Reduced motion imports/runs no panel animation. This also avoids the initial React Motion setup's reduced-motion hydration mismatch. Controls are never hidden waiting for an animation.

GSAP/ScrollTrigger imports only when the below-hero narrative enters view on a non-reduced-motion desktop-sized viewport. It coordinates short, readable editorial translations and two decorative connecting-path draws, with no pinning, snapping, wheel interception or smooth-scroll dependency. A resize observer refreshes trigger geometry when content expands; context/observer cleanup reverts everything, including a preference change to reduced motion. Mobile omits this scroll sequence. No property is animated by both GSAP and Motion.

The practice controls are a dynamic client module loaded within 450 px of approach, with a reserved panel and an explicit load action fallback. There are no photo/video/model downloads or image-layout shifts to conceal. Original inline SVG is code-native artwork. The only WebGL canvas remains the lazy hero, disposed when offscreen/hidden; the rest of the homepage works without it.

## Executed checks

- `npm.cmd run lint`: passed with zero warnings.
- `npm.cmd run typecheck`: passed generated route types and strict TypeScript.
- `npm.cmd run build`: passed; root/framework not-found prerendered without service credentials.
- `npm.cmd run test:e2e`: **39 passed, 1 intentional mobile skip in 41.7 seconds**, final optimized source, two workers. The skip remains the live desktop-WebGL lifecycle case in the intentionally static mobile project.
- Preserved hero/URL/native keyboard goal/scene perspective/rest/context-loss coverage; replaced superseded future-dialog expectations with working-anchor/focus checks. Added all six audiences, URL versus local priority, storage failure, valid resets, keyboard network/related context, filters/details/empty/reset/schedule honesty, timer pause/reset/prompt/completion, local demo persistence/clear, illustrative-step integrity, full-page reduced motion/errors/local requests and GSAP preference-change cleanup.
- Final development-browser helper: all seven widths 320/375/390/768/1024/1440/1920 had document scroll width equal to viewport width after approaching/loading the practice. Footer observations had zero active canvases; returning to eligible desktop hero restored the single interactive scene. Zero page/error-console messages across full-page, interaction and reduced/failure captures. Actual recording waited through the timer; virtual clocks were used separately in automated timer tests.
- Original Confluence scene/geometry/poster/form and package/lockfile/Supabase code have no diff. No dependency installation or live-service test was performed or needed.
- Opaque color checks: ivory/violet 8.02:1, practice muted/violet 6.37:1, network text/background 10.02:1, company text/background 10.47:1 and muted/ivory 6.23:1. These solid text pairs exceed normal-text contrast requirements; this is not full WCAG certification. Relative Markdown links resolve across 17 documents.
- Visual defects resolved: stale dev stylesheet resolution by importing through the root layout; reduced-motion attribute mismatch by stable progressive enhancement; offscreen skip-link paint in section captures by keyboard-only opacity. Initial new tests had overly exact native-summary text and a desktop-only About locator; corrected to actual controls on both layouts, without forced clicks or skipped assertions.

## Actual performance comparison

Method: same production helper as Phase 4A.1, three cold HTTP-cache loads per mode, local Chromium/SwiftShader at 1440×900, device scale 2 capped by the app to approximately 1.5, no network/CPU throttle. Initial static/reduced baseline is compared with interactive first view. Wait for finite transitions to stop before 500 ms idle samples. Phase 4A.1 numbers are historical observations, not a new old-checkout benchmark. DOM LCP differs from scene readiness and neither establishes physical-device/field performance.

| Observation | Phase 4A.1 | Final Phase 4B | Interpretation |
| --- | --- | --- | --- |
| Initial JS encoded bodies | 159,878 B | 167,338 B | +7,460 B / 4.7% for the complete homepage; below the 200 KB guide |
| Deferred 3D encoded bodies | 246,062 B | 246,062 B | Unchanged; below the 1.5 MB scene budget |
| Fonts | 53,404 B | 53,404 B | Unchanged local WOFF2 |
| Baseline resource bodies, excludes HTML | 221,589 B | 236,697 B | +15,108 B for initial JS/CSS; below the 600 KB non-scene guide |
| Interactive first-view resource bodies, excludes HTML | 467,651 B | 482,759 B | +15,108 B / 3.2%; no new model/texture/image/video request |
| Encoded HTML | 10,258 B | 18,003 B | +7,745 B; the complete source-rendered homepage, inline art and data |
| Text/DOM LCP | median 144 ms | 260 / 252 / 248 ms; median 252 ms | +108 ms local median; more complete first response/styles, not a causal field estimate |
| Observed CLS | 0 | 0.00367 in each run | A small regression remains below the 0.1 guide; not falsely reported as zero |
| Scene-ready DOM marker | median 1,589 ms | 1,566 / 1,518 / 1,524 ms; median 1,524 ms | Navigation to scene commit/two-frame marker; not a claim of faster hardware/field startup |
| Geometry / rendering | 14,484 unique; 28,968 reported triangles / 6 calls including shadow | Same | Demand/DPR/shadow/geometry budgets preserved |
| At-rest renderer | Stable | Stable in all three samples | No continuous idle rendering |

An initial React Motion approach measured 214,166 B of first-view JS. Deferring the mini entry point reduced that by 46,828 B, retaining actual panel feedback. It follows the installed package's supported export and [Motion's animate documentation](https://motion.dev/docs/animate). No new dependency was installed. Earlier larger/unstable measurements were exploratory and are not the final results above.

Layout-shift attribution identified a one-line change in the hero paragraph during the local font swap, moving its actions/goal fieldset. Reserving the existing three-line space reduced CLS from approximately 0.01335 to 0.00367 without changing the settled composition. The remaining trace identifies short text/header/art-caption bounds rather than the displaced fieldset, consistent with small font-metric changes (an inference). The residual and +108 ms local LCP are documented regressions; no field-vitals pass, Lighthouse score, battery/FPS or physical-device guarantee is claimed.

A separate cold-cache full production traversal loaded **49,969 B** in four additional chunks for GSAP/ScrollTrigger, Motion mini and practice, reaching **532,728 B** of resource bodies excluding HTML. The practice was loaded, scroll narrative active, footer canvas count zero and errors empty. This is an additional single traversal observation, not part of the first-view vitals median. Raw paths/sizes are in `tmp/phase-4b/performance/traversal.json`; the three-load vitals/resource/shift records are in `performance.json` beside it. No external media or service request occurred in the tested browsing flows.

Known warnings: the unchanged Fiber/Three Clock deprecation, and SwiftShader ReadPixels stalls during browser capture. Final optimized dev review no longer emits the earlier React Motion reduced-motion warning. Zero console errors does not mean zero dependency/capture warnings.

## Browser evidence

Run `node scripts/review-homepage.mjs` with the development server on port 3000. Evidence stays ignored in `tmp/phase-4b/`:

- Full pages: `homepage-1440.png`, `homepage-390.png`; also all other required widths 320, 375, 768, 1024, 1920.
- Every major section: `section-hero.png`, `section-audience.png`, `section-ecosystem.png`, `section-opportunities.png`, `section-practice.png`, `section-passport.png`, `section-about.png`, `section-collaborate.png`, `section-closing.png`, `section-footer.png`; equivalent `mobile-section-*` files at 390.
- Six selected audiences: `audience-students.png`, `audience-young-professionals.png`, `audience-colleges-institutions.png`, `audience-companies-brands.png`, `audience-community-participants.png`, `audience-aspiring-entrepreneurs.png`.
- Five ecosystem states: `ecosystem-fluency-chapters.png`, `ecosystem-connect-circle.png`, `ecosystem-mind-nutrients.png`, `ecosystem-startup-launchpad.png`, `ecosystem-university-immersion.png`.
- Filters/details: `opportunity-filter-ideas.png`, `opportunity-empty.png`, `opportunity-details.png`.
- Practice: `practice-ready.png`, `practice-countdown.png`, `practice-paused.png`, `practice-complete.png`. The walkthrough actually waited for the countdown; it did not fake a completion label.
- Passport/navigation: `passport-local-milestone.png`, `navigation-about.png`, `mobile-navigation.png`.
- Full static/reduced-motion/failure: `homepage-reduced-motion.png`, `homepage-webgl-unavailable.png`.
- Walkthrough: `homepage-walkthrough.webm`, covering scrolling, six audiences, ecosystem selections, filtering/details, actual practice pause/resume/completion, Passport and navigation.
- Actual layouts/errors/warnings: `visual-review.json`; production measurements: `performance/performance.json`.

The helper visually exercises controls and records page/console errors. Screenshots and recordings are not committed. Full-page captures were inspected alongside readable individual desktop/mobile sections and selected interaction states, not judged only from build output.

## Limits and stop

No independently audited programme operations, confirmed schedule, media permissions, event registrations, real enquiries or full Passport exists. Content-owner roster/recommendation review and official media rights remain future requirements before public production use. SVG illustrations are original abstractions, not photographs. LocalStorage can be cleared/blocked and the demo has no cross-device account or trusted achievement enforcement. Preference changes are explicit, not profiling.

Current verification uses desktop/mobile Chromium emulation and SwiftShader software WebGL; physical devices, Safari, full screen-reader/WCAG audit and field Core Web Vitals remain unverified. Known dependency/capture warnings are documented with the measurements; zero errors is not a claim of zero warnings. No deployment, new dependency, lockfile or Supabase service change. Git author/committer must remain Pooja; final commit/push/hash/clean-tree checks are reported after the exact authorized commit. Leave `http://127.0.0.1:3000` running and stop after Phase 4B for Poojaa's visual and functional review.
