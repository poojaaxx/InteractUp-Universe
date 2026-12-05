# Phase 4A.1 — Living Weave refinement

Date: 3 December 2026, Asia/Kolkata. Starting commit: `cb13114eceeba4bf666e4e773d1b19204328e3af`, clean main tracking origin/main. Scope is the existing H01 hero only. No backend, additional sections, dependencies, deployment or fabricated content.

## Rendering investigation and original limitation

Before edits, Chromium was run both with default launch settings and with explicit `--enable-unsafe-swiftshader`. Both produced a live canvas, `data-scene-state="interactive"`, 28,968 reported triangles and settled frame counters, with reduced motion false. The GPU reported ANGLE/Vulkan SwiftShader: working software WebGL, not verified hardware acceleration. The reproduced original desktop screenshots are actual WebGL. The user's separately mentioned recording/screenshot files were not attached to this request, so their exact browser state cannot independently be identified from pixels alone.

The original geometry had nearly closed, similarly scaled, near-planar paths, uniform widths and a shallow orthographic projection. The fallback deliberately echoed that ring silhouette. Changing color and lifting a mesh slightly did not give distinct perspectives. A six-column copy/art split reinforced an illustration-column impression. These were design limitations, not proof that the renderer had failed.

Before investigation recorded no page errors. Warnings included the Fiber/Three Clock deprecation, obsolete PCFSoftShadowMap substitution, and software GPU ReadPixels stalls during screenshot capture. The scene now explicitly requests PCFShadowMap, removing the shadow-map substitution. The dependency-level Clock warning remains; no dependency patch/upgrade or warning suppression was introduced. Software-GPU capture timings are not physical-device performance.

The skip link's top was approximately -69.6 px before keyboard focus, with no focused skip link or obscured brand during ordinary browsing. Regression coverage checks hidden → Tab-visible → Enter-hidden, focus moving to main.

## Three rendered geometry studies

Run `node scripts/prototype-weave.mjs` for an isolated local Three.js comparison. The helper serves only the required modules on loopback port 3201, renders once per study, closes its browser/server, and creates no public application route.

| Study | Actual prototype and evaluation |
| --- | --- |
| 01 Confluence, selected | Open rising path, crossing descending connection and an outward idea path. Asymmetric counterforms, distinct entrances/exits and a central meeting point make the relationships legible without closed rings. |
| 02 Folded dialogue | Three alternating horizontal folds. Clean depth and economical shape, but too close to a waveform/symbol and less varied in silhouette. |
| 03 Open assembly | Broad asymmetric hooked paths. More enveloping, but visually returned toward the overlapping-ring family being corrected. |

The selected form is an interpretive metaphor for ambitions meeting, exchanging perspective and continuing independently; it is not a map of real people or partnerships. Prototype screenshots are in `tmp/phase-4a1/prototypes/` and remain ignored. No generated raster, stock model, particles, torus knot, image texture or external environment map is used.

## Implemented visual and interaction refinement

- `weave-form.ts` supplies pure Catmull–Rom path sampling, variable widths, controlled twist, goal perspectives and projection. Open paths have tapered ends, 0.1-unit thickness and 0.022-unit bevel radii. The mesh retains 150 samples/16 section points per path, 14,484 unique triangles; no geometry cost increase.
- Satin/matte roughness 0.56, metalness 0.06, warm hemisphere/key light and restrained violet fill give readable surfaces/edges. Analytic lighting and a 1024 shadow map replace any need for postprocessing/AO assets. Neutral inactive paths remain visible; one lime path carries selection.
- The headline retains its words but uses a larger staggered second line. The sculpture shares the editorial stage instead of occupying a grid column. Space was checked across all goal perspectives; the art and its legend are offset to preserve headline and label clearance. The composition remains content-driven and scrolls naturally.
- Supporting copy: “Discover communities, build your skills and connect with people who turn ambition into action.” This is an editorial paraphrase of the [official homepage](https://www.interactup.in/), rechecked 3 December 2026: its community/peer network, fluency/soft skills, Mind Nutrients and Startup Launchpad descriptions support these general topics. No numerical, funding, availability, certification or outcome guarantees were migrated.
- Each goal now changes orientation, small positional emphasis, path color/lift and context. Confidence presents the rising path; connections opens the central meeting; ideas reveals the outward path. URL validation/persistence and future-dialog goal context remain. An interruptible exponential interpolation has one scene owner, no accumulated timelines and no idle rotation. A constant initial group rotation avoids React props snapping directly to the newly selected pose; sub-threshold values snap exactly only at rest.
- The readable headline has a 420–450 ms translation-only entrance; the optional renderer coordinates a 420 ms opacity/scale settle when ready. No hidden text, loading gate or delayed CTA. Existing CSS button/arrow feedback remains. Pointer motion stays bounded and decorative. No Motion/GSAP import is needed for the same properties.
- The SVG fallback samples and projects the same open sculptural definition and goal perspectives without importing Three. Depth-sorted faces, correct winding, continuous shared gradients and narrow edges replace the old hand-drawn rings. Mobile/reduced motion/failure preserve complete HTML interaction. Reduced motion disables CSS animation/transitions and does not initialize the scene.
- Mobile artwork is 130–154 px high. Three adjacent labeled radio tiles replace the tall vertical list; all labels remain complete, with associated accessible descriptions and the selected description displayed below. Larger metadata, full-row/tile touch targets, visible checkmarks and focus rings retain noncolor selection feedback. The current context is announced politely. Navigation/dialog contracts remain unchanged.

Visual review opened the actual before/after desktop and mobile captures, all three live poses and representative static/failure/menu states. The final goal controls end at approximately 750 px on 390-wide mobile and 738 px on 320-wide mobile; the regression tests use an 844 px viewport. At 1440 they end near 840 px; at 1920 near 938 px. Headline/CTA/selection remain readable without animation. The SVG deliberately simplifies surface lighting and uses fewer cross-sections than the mesh; it is an equivalent shape/interaction view, not a photoreal render.

Opaque text contrast was recalculated against obsidian: ivory 17.37:1, muted 9.40:1, context 12.89:1, goal metadata 8.88:1 and lime 15.57:1 (also the ink/lime CTA pairing). These exceed normal-text contrast requirements for these solid pairs; they do not establish full WCAG conformance. No text is placed on the moving sculpture. All local Markdown links resolved across 16 documents.

## Executed checks and performance

Final command results and production comparison are recorded below after execution. Phase 4A reference values are historical measurements from [PHASE_4A_VERIFICATION.md](PHASE_4A_VERIFICATION.md), not a fresh benchmark of the old checkout. The same production measurement helper uses three cold-cache 1440×900 Chromium loads, DPR 2 capped to approximately 1.5, unthrottled local HTTP and SwiftShader. Timing differences include run-to-run machine/software-GPU variation. DOM LCP is separate from canvas readiness.

ESLint, strict TypeScript and the production build passed. Final Playwright run: **21 passed, 1 intentionally skipped in 24.3 s**, desktop/mobile Chromium with two workers. The skip is the live desktop-WebGL lifecycle case in the deliberately static mobile project. All other mobile checks executed. Existing navigation/keyboard/URL/reduced-motion/unavailable-and-throwing-WebGL/context-loss/error tests passed. Added hidden/focused/restored skip-link checks, compact mobile control position and accessible-description assertions, rapid selections and sampled intermediate orientations (more than two distinct poses), followed by exact final pose and idle checks. Initial new tests mistakenly clicked the visually hidden input instead of its visible label; corrected the test action without forcing clicks or bypassing accessibility behavior. Visual review additionally corrected back-face winding in the poster and art/headline/legend clearance across poses.

| Production observation | Phase 4A | Phase 4A.1 | Interpretation |
| --- | --- | --- | --- |
| Critical JS encoded bodies | 158,816 B | 159,878 B | +1,062 B / 0.67%; shared form/projection and richer poster, below 200 KB guide |
| Deferred scene encoded bodies | 246,160 B | 246,062 B | -98 B; below 1.5 MB budget, no new asset requests |
| Local fonts | 53,404 B | 53,404 B | Unchanged |
| Baseline JS/CSS/font resource bodies | 220,378 B | 221,589 B | +1,211 B; excludes document/headers |
| Interactive resource bodies | 466,538 B | 467,651 B | +1,113 B / 0.24%; excludes document/headers |
| Observed text/DOM LCP | median 160 ms | 112 / 144 / 144 ms; median 144 ms | Local sample, not field improvement proof |
| CLS | 0 | 0 in all three loads | Loading observation, not full interaction/field guarantee |
| Scene-ready marker | median 1,721 ms | 1,892 / 1,589 / 1,588 ms; median 1,589 ms | Navigation to commit/two-frame marker, not completion of finite entrance |
| Unique geometry | 14,484 triangles | 14,484 triangles | Same cost, more intentional shape |
| Renderer including shadow pass | 28,968 triangles / 6 calls | 28,968 triangles / 6 calls | Below 30k / 20-call guide |
| Effective DPR | ~1.499 | ~1.499 | Cap retained |
| Idle after finite transitions | Stable | Stable in all three subsequent 500 ms samples | No continuous rotation/render loop |
| Current encoded HTML document | Not recorded | 10,258 B | Added explicit document measurement; includes compressed inline poster/RSC data |
| Current static SVG markup | Not recorded | 48,190 B uncompressed | Under 100 KB poster guide; contained in HTML, not an additional image transfer |

Payload growth is small and attributable to shared procedural projection and accessible mobile description/visual refinements. There is no measured regression in triangle count, draw calls or the at-rest renderer. Timing differences cannot be attributed solely to code changes in this small local sample. Demand rendering, lazy loading, capability/visibility checks and DPR limits are preserved.

## Evidence and reproduction

Ignored local evidence is under `tmp/phase-4a1/`, which survives Playwright's cleanup of `test-results/`:

| Evidence | Relative paths |
| --- | --- |
| Before, actual reproduced WebGL/static by width | `before/hero-1440.png`, `before/hero-1920.png`, `before/hero-1024.png`, `before/hero-390.png`, `before/hero-320.png` |
| Before goal perspectives / capabilities | `before/goal-confidence.png`, `before/goal-connections.png`, `before/goal-ideas.png`, `before/rendering.json` |
| Three actual studies | `prototypes/01-confluence.png`, `prototypes/02-folded-dialogue.png`, `prototypes/03-open-assembly.png` |
| After all widths | `after/hero-320.png`, `hero-375.png`, `hero-390.png`, `hero-768.png`, `hero-1024.png`, `hero-1440.png`, `hero-1920.png` |
| After all live goal states | `after/webgl-confidence.png`, `after/webgl-connections.png`, `after/webgl-ideas.png` |
| Static/reduced motion, every goal | `after/reduced-motion-confidence.png`, `after/reduced-motion-connections.png`, `after/reduced-motion-ideas.png` |
| Unavailable WebGL, every goal | `after/webgl-unavailable-confidence.png`, `after/webgl-unavailable-connections.png`, `after/webgl-unavailable-ideas.png` |
| Navigation, warnings, layout / poses | `after/mobile-navigation.png`, `after/review.json` |
| Short actual interaction capture | `after/interaction.webm` — entrance, pointer response and three selections |
| Raw production resource/timing observations | `performance/performance.json` |

Run development on port 3000, then `node scripts/review-refinement.mjs` for fresh after screenshots/recording. For performance, build, start a separate production server on port 3100, set `$env:REVIEW_OUTPUT='tmp/phase-4a1/performance'`, then run `node scripts/review-hero.mjs`. Stop the manual production server before `npm.cmd run test:e2e`, which owns port 3100. The before captures were made before source edits; repeating the after helper does not overwrite them. The original capability helper was a temporary QA script, not product source.

## Remaining limits and phase stop

Physical-device/Safari/hardware GPU and full assistive-technology audits remain unverified. No field Core Web Vitals, FPS/battery, Lighthouse score, conversion result or competition award quality is claimed. Reduced motion/mobile intentionally use static artwork; 1024 also follows the existing static-under-1100 policy. Future navigation remains explicit availability dialogs. Original font licenses/provenance are retained. No secrets, screenshot/video artifacts, dependencies or lockfile edits belong in this commit. No live Supabase, actual registration or other homepage section was implemented. Leave the development server available at `http://127.0.0.1:3000` and stop for Poojaa's Phase 4A.1 visual review.

## Subsequent Phase 4B implementation

Poojaa explicitly approved this visual experience and authorized the full homepage. This report remains the historical Phase 4A.1 baseline. The hero renderer/geometry are preserved, with CTA/navigation integrated into working homepage sections. Current interaction, visual and performance evidence is in [PHASE_4B_VERIFICATION.md](PHASE_4B_VERIFICATION.md); earlier future-only homepage statements no longer describe the current checkout.
