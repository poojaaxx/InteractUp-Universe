# Phase 5 — Community Constellation verification

Name correction: the owner is **Poojaa**. Historical Git identity/configuration excerpts retain their original spelling as evidence; they are not current instructions. See [correction record](AUTHOR_NAME_CORRECTION.md).

Date: 5 December 2026, Asia/Kolkata. Starting point: clean `main` at `5dee37affb9163a67566a9963c3b3178dda942c9`, with Phases 1–4B.2 explicitly approved. This phase implements dedicated public discovery; it does not authorize Phase 6 or deployment.

## Delivered experience

`/constellation` is the canonical dedicated route, replacing the earlier proposed `/explore` pathname for this feature. It has its own metadata, compact field-guide introduction, named immersive landscape, search/filters, selected visitor context, initiative detail, related paths, official sources, available next actions and a fully styled directory.

The approved homepage hero/headline, Confluence geometry/materials/camera/renderer, fonts/tokens/palette, practice and local Passport are preserved. Homepage integration is limited to context links: global Explore, Your thread → Discover and a separate Open in Constellation ecosystem action. Existing local ecosystem/opportunity handoff remains available. Global links also return to homepage anchors with deliberate focus after route rendering and mobile-dialog cleanup.

No dependencies, package/lockfile changes, extra WebGL centerpiece, authentication, live Supabase, actual application/enquiry delivery, messaging, AI Navigator or deployment. Clicking a node earns no achievement. The optional timer and local demonstration marker remain the existing implementations.

## Composition alternatives and chosen direction

Three original, lightweight HTML/SVG studies were rendered in Chromium before choosing the composition. They are layout studies, not three finished renderer prototypes.

| Study | Explored | Decision |
| --- | --- | --- |
| [Woven landscape](../tmp/phase-5/studies/study-1.png) | Distributed reading islands, layered connections, useful negative space | Selected: separates labels and supports comparing shared interests without implying a galaxy |
| [Converging fan](../tmp/phase-5/studies/study-2.png) | One origin with sweeping paths into a right-side fan | Rejected: crowded edge and a misleading sense of a mandatory starting point |
| [Editorial terraces](../tmp/phase-5/studies/study-3.png) | Ordered horizontal layers with bridging connections | Rejected: readable but too close to a conventional process diagram |

The final Woven landscape uses deterministic positions, layered ribbon faces/seams/shadows, original initiative illustrations and varied restrained reading-island forms. Goal color changes the path treatment; selected/hovered/focused nodes clarify their actual relationships. Shapes distinguish speaking, peer exchange, idea development and institutional context, not popularity or membership size.

The first browser review prompted a shorter entrance, removal of orbital background rings and clearer node forms. Recording review separated the two homepage ecosystem actions onto distinct lines. Company empty-result wording now directs visitors to the actual collaboration alternative and preparation guidance, not an instruction to choose a nonexistent company node.

## Rendering decision

The implementation uses **SVG + HTML**, not a new React Three Fiber scene. With five bounded references, this retained readable labels, immediate semantic controls and material depth without another 246 KB-class scene runtime, camera states or GPU failure modes. The existing homepage provides the approved real WebGL sculpture; the dedicated route adds no canvas. Depth here is layered vector/CSS artwork, not claimed real-time 3D.

All nodes are ordinary buttons; paths are supplemental and hidden from assistive technology. There is no force simulation, random layout, star field, particle system, free camera, drag-only action or wheel interception. Zoom was deliberately omitted: named controls fit the bounded overview, and Focus related paths is more useful at this catalogue size. Reset view clears temporary neighborhood emphasis; it does not clear filters or selection. A single-result view uses a woven illustration around its one reference, without adding phantom entities or relationships.

Motion mini loads near visible panels/landscape and owns only finite entrance/panel transforms. CSS owns node/relationship emphasis and goal color. The existing homepage GSAP/Fiber ownership remains unchanged. Reduced motion disables entrance/transitions while preserving content and state. No ongoing animation is required at rest.

## Catalogue coverage and provenance

The single shared typed catalogue is `src/features/discovery/content.ts`. Both routes use its same five references: **Fluency chapters, Connect Circle, Mind Nutrients, Startup Launchpad and University Immersion**. Added fields cover editorial programme type/search keywords, participation context, published/archive verification status and explicit unknown current availability. The [catalogue provenance record](INITIATIVE_CATALOGUE.md) separates observed information from project curation.

The [official homepage](https://www.interactup.in/) and [immersion page](https://www.interactup.in/immersion.html) were rechecked on 5 December 2026. These establish public descriptions and links, not independently verified operations or availability. Connect Circle remains an archive reference. No programme name, live event, registration status, member count, partnership, statistic or outcome was invented. This is not a complete initiative census. No participant data, photos, quotes or rights-dependent media were migrated.

Company visitors have no verified company-specific catalogue record. They receive a clear explanation, existing company pathway and the published partnership-query contact instead of fabricated opportunities. Institutional visitors can inspect the published immersion reference and education pathway. External sources and contact links are available, but opening one is never presented as a submitted or confirmed enquiry/application.

## Relationship and recommendation rules

- An edge exists exactly when two different initiatives share at least one editorial development-goal tag. The complete overview has **seven** undirected relationships. A related-initiative control names the actual shared tags. Positions, path bends and stable ordering are deterministic.
- No edge means actual members know each other, programmes partner, audiences overlap operationally or an organizer endorses the curation. The legend states that boundary directly.
- Search and explicit filters determine matching records. A selected direction ranks goal matches first with stable catalogue-order ties. Recommendation text explains whether an initiative shares the selected direction/audience or offers a different direction.
- Explicit choices are not replaced by recommendations. A deliberately selected reference outside filters is separately pinned and labeled; it is excluded from the matching result count. Graph and directory use the same matching/selected record set.

## Search, state and deep linking

Example: `/constellation?goal=ideas&audience=founders&filter=ideas&initiative=launchpad&q=MVP&type=enterprise&view=directory`.

The Phase 4B.2 shared goal/audience/filter/initiative contract remains. Constellation adds `q`, `type` and `view`. Search is case-insensitive, bounded to 80 characters, and requires all whitespace-separated words to occur across names, descriptions/categories or editorial keywords. Results update as the input changes. Search replaces the current history entry; discrete filter, selection, direction and view changes add entries. Search/filter values remain in reloadable/shareable URLs.

If any supported query field is present, the URL is a complete shared snapshot. Missing, malformed, duplicate or unsupported values use defaults, not another visitor's local choices. Without supported URL fields, validated local discovery choices resume. Storage failure preserves URL-based operation and visit memory. The initial hydration effect reads the actual browser snapshot before persisting, avoiding overwriting saved choices with server defaults. Only shared fields enter the shared preference record; route-specific choices have their own local record.

View switching preserves selection/filter context. Clear all filters resets search, explicit filters and selection while retaining the chosen recommendation direction/view. Active chips can clear individual filters and restore focus to the stable input/select. Clear selected path returns focus to search. Related navigation focuses the stable detail heading; mobile selection also moves into the readable inline detail. There is no added dialog or focus trap.

Context links preserve supported query state between homepage and Constellation and disable route prefetch to avoid loading the visualization merely because a homepage link is visible. Normal browser Back/Forward and invalid/deep-link cases are regression-covered. Existing practice actions carry goal/audience/initiative into the original prompt/timer/local Passport; organization audiences receive organization actions.

## Detail and directory

Desktop uses an intentional side panel with original artwork, verified description, relevant audiences/goals, participation context, match explanation, source/review caveat, unknown availability, next action and related initiatives. Mobile places it inline; explicit selection navigates to its heading and Back to exploration is available.

The directory has the same search/filter/selection/related/next-action behavior, readable editorial rows, original art and direct official source links. It is the default below 900 px; desktop defaults to immersive. An explicit mobile immersive choice uses a taller stepped node arrangement and corresponding SVG endpoints, not shrunken desktop coordinates. The directory is also rendered without JavaScript; a notice explains that interactive filters require JavaScript, while source links remain readable.

## Responsive and actual visual review

Full-page screenshots, readable landscape/detail captures and browser probes were inspected at all requested widths. Both default and explicitly immersive mobile states were captured. Native node bounds were checked for overlap and for leaving the visualization; document width was checked separately.

| Width | Default document height | Document width | Canvas count |
| --- | ---: | ---: | ---: |
| 320 | 3804 | 320 | 0 |
| 375 | 3513 | 375 | 0 |
| 390 | 3472 | 390 | 0 |
| 768 | 2892 | 768 | 0 |
| 1024 | 1951 | 1024 | 0 |
| 1440 | 1897 | 1440 | 0 |
| 1920 | 1967 | 1920 | 0 |

These are default-state capture measurements, not every personalized/expanded layout. All widths passed overflow and immersive-label bounds/overlap assertions. All three goal treatments, six audience results, detail, search/type/combined filtering, empty and pinned states, directory, reduced motion and unavailable-WebGL states were captured. The catalogue remains small enough to compare without pan/zoom; mobile does not require operating a spatial graph.

The actual WebM includes homepage Ideas selection → selected Startup entrance → node/related exploration → founder/Ideas filtering → directory/immersive switching → official/contextual detail → existing practice → real 30-second completion → local Passport. Representative frames and the completion capture were visually inspected alongside step assertions. Frame sampling is not a physical-device animation/FPS audit.

## Verification results

Final ESLint, strict TypeScript and production build passed. The full production Playwright suite passed **89 tests with one intentional mobile WebGL skip** (90 cases; final duration 2.3 minutes). Existing Phase 4B.2 test files/assertions were preserved; eighteen new behavioral cases run in desktop/mobile projects.

New coverage includes route metadata, homepage handoff, deep links/reload, graph selection/relationships, name/keyword search, combined goal/audience/type filters, honest empty/clear recovery, selected-outside-filter state, view synchronization, keyboard/related focus, history, invalid/duplicate/partial URLs, all 18 audience/direction combinations, all seven widths, reduced motion/unavailable WebGL, hero cleanup during routing, existing practice integration, cross-route mobile navigation, no errors/external requests, no-JavaScript source directory, blocked storage and local resume.

The first suite exposed missing cross-route anchor focus; the provider now waits for destination DOM and dialog cleanup. Review also corrected active-chip focus, a hydration-persistence race risk, and insufficient focused-mode text contrast. Sampled unrelated-node body/metadata contrast improved from approximately **3.95:1 / 2.85:1** at opacity .45 to **8.23:1 / 5.38:1** at .72. A browser-computed composited-color regression enforces 4.5:1 for those samples; this is not whole-page WCAG certification.

Final capture logs recorded zero browser errors. Known Three Clock/SwiftShader ReadPixels warnings arise from the unchanged homepage hero used in the walkthrough; the dedicated route uses no WebGL. One final-suite launch timed out in automatic permission review before execution; the permitted retry launched successfully. This was not an application test failure.

## Actual production performance

Three cold-HTTP-cache local production runs per state, unthrottled Chromium at 1440×900/DPR2. Homepage tests use the same app-capped approximately 1.5 DPR SwiftShader scene; Constellation is SVG/HTML and has no GPU scene runtime. Encoded response-body totals are not complete transfer size. LCP is text/DOM paint; interaction readiness is a separate effect marker. Host/run variance prevents causal real-device speed claims.

| Measurement | Homepage before Phase 5 | Homepage after Phase 5 | Constellation |
| --- | ---: | ---: | ---: |
| Initial JavaScript response bodies | 169,572 B | 170,375 B | 165,671 B |
| Deferred visualization / optional animation code | 246,062 B scene | 246,062 B scene | 3,171 B Motion; no scene runtime |
| Median interactive text LCP | 332 ms | 380 ms | 192 ms |
| Observed CLS range | 0?0.0037625 | 0?0.0037625 | 0 |
| Median scene / interaction readiness | 1,622.8 ms scene | 2,117.9 ms scene | 255.8 ms interaction |
| Rendering at rest | Stable render count | Stable render count | 0 requested frames / 0 running animations |
| Route canvases | 1 eligible hero | 1 eligible hero | 0 |

Homepage initial JavaScript grew by **803 B (0.47%)** for the shared navigation/catalogue integration. The deferred scene payload, renderer source, geometry (28,968 counted triangles including shadows), six render calls and capped DPR remain unchanged. Observed homepage median LCP increased **48 ms** and scene readiness increased **495.1 ms**. This is a measured timing regression in this local sample, not evidence of unchanged timing or a proven cause. The unchanged hero still waits 350 ms before its capability probe; hydration, scheduling and software-GPU/host variability can affect readiness, but this experiment does not isolate their contributions. No timing optimization or hero redesign was added to hide the result.

Constellation interactive runs measured LCP 192/192/144 ms and readiness 255.8/274.4/222.9 ms. Its initial resource bodies total 235,780 B, plus an 8,739 B HTML response; optional Motion adds 3,171 B, bringing resource bodies to 238,951 B. These totals include fonts/styles/scripts and exclude full HTTP overhead. SVG geometry and semantic controls ship with the route, rather than being falsely counted as entirely deferred. There are seven logical connections, each with three layered paths in desktop/mobile SVG coordinate groups (42 supplemental path elements). A one-second settled sample recorded zero requested animation frames, zero running animations and zero canvases in every run. A separate twelve-wheel native-scroll probe recorded no tasks over 50 ms, no overflow and no canvas; it is a short desktop observation, not a sustained smoothness guarantee.

Raw observations: `tmp/phase-5/performance-before/`, `performance-home-after/`, `performance-constellation/`. Reproduce with the existing hero performance helper and `scripts/review-constellation-performance.mjs` against a local production server. No heavy map runtime is prefetched into the homepage. No continuous Constellation render loop, GPU resource or route canvas exists to dispose; the hero canvas is removed when leaving home and regression tests cover the transition.

## Review artifacts

All generated studies, screenshots, recordings and raw JSON remain ignored under `tmp/phase-5/` and are not committed. Source helpers remain for reproduction. Local artifact links will not resolve in a new clone without separately supplied files.

- [1440 desktop](../tmp/phase-5/review/constellation-1440.png), [1920 desktop](../tmp/phase-5/review/constellation-1920.png), [1024 laptop](../tmp/phase-5/review/constellation-1024.png), [768 tablet](../tmp/phase-5/review/constellation-768.png), [390 mobile](../tmp/phase-5/review/constellation-390.png), [320 narrow mobile](../tmp/phase-5/review/constellation-320.png).
- [Selected detail](../tmp/phase-5/review/selected-1440.png), [mobile detail](../tmp/phase-5/review/detail-390.png), [homepage entrance](../tmp/phase-5/review/homepage-entry.png), [focused relationships](../tmp/phase-5/review/focused-relationships.png).
- [Directory](../tmp/phase-5/review/directory.png), [search](../tmp/phase-5/review/search.png), [combined filters](../tmp/phase-5/review/combined.png), [empty](../tmp/phase-5/review/empty.png), [outside filters](../tmp/phase-5/review/outside-filters.png), [company alternative](../tmp/phase-5/review/audience-companies.png).
- Three `goal-*.png` treatments, six `audience-*.png` results, all-width `landscape-*.png`/`detail-*.png`, [reduced motion](../tmp/phase-5/review/reduced-motion.png), [WebGL unavailable](../tmp/phase-5/review/webgl-unavailable.png).
- [Actual walkthrough](../tmp/phase-5/review/constellation-walkthrough.webm), [continued local milestone](../tmp/phase-5/review/journey-local-milestone.png), [layout/errors JSON](../tmp/phase-5/review/visual-review.json).

## Limits, Git and review boundary

This is a curated public discovery experience over five source references, not a complete active roster or real social graph. Editorial recommendations do not establish eligibility. Current availability/terms, ownership approval and media rights remain unverified. Companies have a contact alternative rather than an invented programme. The spatial effect is vector/CSS depth, not a real-time 3D world. Some ornamental metadata remains small. Long mobile lists and detailed source context still require scrolling, with direct selection/return links to help.

Physical devices, Safari/Firefox, actual-browser zoom, full screen-reader announcements, field vitals, sustained hardware-GPU/battery behavior and production service/security audits were not performed. No score, competition outcome, complete accessibility compliance or live delivery guarantee is claimed.

Repository-local author/committer is verified before committing as Pooja `<poojaavijayakumar@gmail.com>`, on `main` with the configured private `poojaaxx/InteractUp-Universe` origin. Authorized message: `Build interactive Community Constellation and personalized discovery`. Final normal push/hash equality and working-tree status are verified after commit and reported in the handoff. No global configuration, co-author trailer, history rewrite, secret or generated artifact is included.

Development URLs: http://127.0.0.1:3000/ and http://127.0.0.1:3000/constellation. Leave the development server running. **Stop after Phase 5 for Poojaa's visual and functional review; do not proceed to Phase 6 without approval.**
