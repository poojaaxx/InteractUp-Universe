# Phase 4A — visual foundation and Living Weave hero

Name correction: the owner is **Poojaa**. Historical Git identity/configuration excerpts retain their original spelling as evidence; they are not current instructions. See [correction record](AUTHOR_NAME_CORRECTION.md).

Date: 3 December 2026, Asia/Kolkata. Scope: approved design system/root layout, responsive navigation, H01 signature hero and three goal choices only. No additional homepage sections, product workflows, live Supabase or deployment.

## Starting state and authorization

Clean `main` at `c392a6cff03a5d6902fd9c6a1702c6deb515e36f`, matching private `origin/main`. Effective author and committer were `Pooja <poojaavijayakumar@gmail.com>`. GitHub CLI confirmed the private repository and Phase 3 quality workflow success before work. Read the Phase 4A brief, AGENTS and relevant design/architecture/asset documents. No global Git settings or dependencies were changed.

## Implemented components and decisions

| Component / boundary | Actual behavior |
| --- | --- |
| Root layout + global CSS | Approved semantic palette, spacing, container/grid/type conventions, focus and button states; local font variables; noindex metadata retained for preview |
| SiteHeader | Original project-name treatment and connection mark; opaque dark header; normal home Link; desktop audience disclosure and mobile dialog navigation; no invented official logo asset |
| Button / Modal | Reusable visual variants, native dialog semantics, explicit Tab/Shift+Tab containment, Escape/backdrop/close, scroll locking and focus restoration; independently scrolling body keeps close control available |
| ExperienceProvider | Future sitemap destinations open truthful availability dialogs; no broken links, functional catalogue, booking/registration promise or fake partnership |
| Hero / goal data | Editorial headline, support, prominent action, three HTML radio choices, selected checkmark and live context; no filler sections or false statistics |
| URL-backed goal hook | Validated `confidence`, `connections`, `ideas`; explicit selection updates `?goal=` without route reload; refresh restores selection. Confidence is preview default, not inferred personalization |
| LivingWeave wrapper | Static SVG in server-rendered markup; eligible desktop enhancement deferred; honors viewport/pointer/reduced-motion/save-data capability, visibility and intersection |
| Lazy scene / original geometry | Three bespoke Catmull–Rom centerlines, beveled rectangular swept cross-sections, controlled twist, capped ends; no spheres, torus knots, downloaded model or textures |
| WeavePoster | Original lightweight inline SVG counterpart; selected path updates with the same HTML controls in mobile/reduced-motion/unsupported contexts |
| Renderer lifecycle | Demand rendering; explicit invalidation on goal/pointer changes; transitions converge and stop; hidden/offscreen views unmount the scene; resources disposed and context-loss returns to static artwork |
| Fonts | Manrope/Source Sans 3 variable Latin WOFF2, local files and OFL licenses, combined 53,404 bytes; no runtime external font calls |

Art-direction refinements preserve the approved metaphor: matte bands, ivory/violet neutrals with the active path in lime, soft upper-left lighting, orthographic depth and minimal pointer travel. Display weight 600, optical spacing and responsive sizes were tuned in screenshots. Header/hero height is content-driven rather than forced into the Phase 3 estimated pixel envelope; at 1920 the container grows to 1600 px. Mobile artwork is about 235–260 px rather than the earlier 180 px sketch, retaining room for legible shape/controls. Below 1100 px or on coarse-pointer/reduced-motion/save-data devices, do not load the renderer; no mobile opt-in was added in this phase.

CSS owns simple feedback/modal transitions. Fiber owns object/material/camera behavior; a selective Drei orthographic-camera helper avoids imperative React-hook mutation. Motion and GSAP remain installed but are not imported by this hero merely to animate simple properties. No scroll storytelling, custom cursor, intro gate, idle particle loop or large media asset.

## Executed quality checks

| Check | Actual result |
| --- | --- |
| `npm.cmd run lint` | Passed, including the final reproducible review helper |
| `npm.cmd run typecheck` | Passed Next route type generation and strict TypeScript |
| `npm.cmd run build` | Passed; homepage and framework not-found route prerendered; no service credentials needed |
| `npm.cmd run test:e2e` | **19 passed, 1 intentionally skipped** in final 34.8 s run; desktop/mobile Chromium, two workers |
| Goal interaction | All choices, live context, URL update/reload persistence and native arrow-key operation passed |
| Navigation / keyboard | Skip link, truthful future dialogs, mobile focus containment/Escape/handoff/return and desktop disclosure focus restoration passed |
| Responsive | No horizontal page overflow at 320, 375, 390, 768, 1024, 1440 and 1920 px |
| Reduced motion / failure | No canvas with reduced motion or simulated unavailable WebGL or initialization exception; controls/navigation remain functional |
| Renderer | Goal change triggers new render frames, then rests; manual static switch removes canvas; actual `WEBGL_lose_context` loss recovers to static with no error-console/page errors |
| Locality / errors | Production smoke test requested no external resources; final review helper collected zero page/error-console messages across captures |
| Visual review | Opened desktop 1440/1920, mobile 320/375/390, tablet 768/1024, mobile menu, all goal states and fallback screenshots |

The mobile project's desktop-only live-WebGL lifecycle test is intentionally skipped because that project uses a coarse pointer/reduced motion and should not load WebGL. This is not a hidden failed check. All other mobile interaction and fallback checks ran.

Issues discovered and resolved before completion: native radio re-click did not persist the default goal; added an explicit checked-choice action. Added explicit dialog Tab wrapping and a visible fallback focus target after disclosures close. Corrected the 768 px art-container outset instead of masking overflow. Added explicit Fiber invalidation for material-only goal changes. Reduced path sampling to account for shadow-pass triangles. Initial static checking also caught invalid home anchors and imperative camera mutation; replaced them with Next Link and a declarative camera helper. No failing required check remains.

## Actual production measurements

Reproduction: build first, run production on port 3100 and development on port 3000, then `node scripts/review-hero.mjs`. Output: ignored `test-results/phase-4a/performance.json` and screenshots. Measurement environment: Windows, Node 24.14.0, unthrottled local HTTP, Chromium with ANGLE/SwiftShader software GPU, viewport 1440×900, device scale 2 capped by app to about 1.50. Three cold HTTP-cache loads per mode; static/reduced-motion baseline compared with interactive view. Wait for finite scene transitions to settle before idle sampling.

| Metric | Measured result | Scope / interpretation |
| --- | --- | --- |
| Critical JS encoded body | 158,816 bytes each run | Static baseline script bodies; below 200,000-byte initial target |
| Deferred scene encoded bodies | 246,160 bytes each run | Two additional production JS chunks, including scene/Three/Fiber/camera/geometry code; below 1,500,000-byte first-scene budget |
| Local fonts | 53,404 bytes | Both WOFF2 files, already compressed; below 120,000-byte font budget |
| Baseline resource encoded bodies | 220,378 bytes | JS/CSS/fonts, excludes document HTML/headers; below 600,000-byte non-scene guide |
| Interactive resource encoded bodies | 466,538 bytes | Baseline plus deferred scene, excludes HTML/headers; no model/texture/video request |
| Observed LCP | 164 / 160 / 148 ms; median **160 ms** | Local lab text/DOM candidate; canvas readiness measured separately, not a claim of field LCP or real-device speed |
| CLS | **0** in all three runs | Observed page loading before user interaction; not a universal field guarantee |
| Interactive-scene ready marker | 1770 / 1721 / 1655 ms; median **1721 ms** | From navigation to ready DOM marker after scene commit/two frames, includes local software-GPU startup; not time to first readable content |
| Geometry | 14,484 unique triangles | Three 150-step/16-point cross-section strips including caps |
| Renderer report | **28,968 triangles / 6 draw calls** | Main render plus shadow pass in observed renderer info; within initial 30k/20-call guide |
| Effective DPR | ~1.499 | CSS/backing-store rounding under the requested 1.5 cap |
| At-rest frames | Stable in all three final runs | No new frames during subsequent 500 ms idle sample after transitions settled; also covered by regression test |

A preliminary helper sampled one run while transitions were still settling; corrected the measurement procedure to wait for renderer quiescence before collecting idle evidence. This did not require weakening the renderer test or changing the application to hide continuous rendering. Raw script measurements list exact chunk names and resource sizes. DOM LCP can be fast while WebGL starts later; both are reported. No Lighthouse score, field INP, physical-device FPS, battery or full WCAG certification is claimed.

## Screenshot paths and visual findings

All paths are local and ignored by Git. Relative to repository root:

| Capture | Path |
| --- | --- |
| Desktop hero | `test-results/phase-4a/hero-1440.png`, `hero-1920.png` |
| Mobile hero | `test-results/phase-4a/hero-390.png`, `hero-320.png`, `hero-375.png` |
| Tablet | `test-results/phase-4a/hero-768.png`, `hero-1024.png` |
| Open mobile navigation | `test-results/phase-4a/mobile-navigation.png` |
| Each goal | `test-results/phase-4a/goal-confidence.png`, `goal-connections.png`, `goal-ideas.png` |
| Reduced motion | `test-results/phase-4a/reduced-motion.png` |
| Unavailable WebGL | `test-results/phase-4a/webgl-unavailable.png` |

Reviewed actual images for typography, word separation, clipping, gaps, alignment, path distinction and visible selected states. The endpoint seam, tablet overflow and tiny overlapping mobile art caption were corrected. The final captures show a readable two-line heading, three distinct broad paths, a clear single action and vertically arranged mobile goal controls. The mobile menu is an opaque panel with a separate backdrop, not a glass navigation layer. Subjective competition quality remains for Poojaa's review; no awards or conversion validation is implied.

## Limits and handoff

- Only H01 is built. All future feature/audience destinations are honest dialogs; no actual discovery/catalogue, bookings, accounts, institutional/company page or AI service exists.
- Original typographic brand/connection mark identifies this redesign concept; the official raster logo was not copied or recolored. No permission-dependent photos, partner marks, stories or achievements are used.
- Current testing is Chromium/software GPU with emulated mobile sizes, not physical iOS/Android/Safari testing or a full screen-reader audit. A static fallback is intentional for mobile and conservative capability checks.
- No additional dependencies, live credentials, package/lockfile edits, backend integration, website deployment or extra homepage sections. Screenshot/report artifacts remain ignored; font assets/licenses and the reproducible helper are legitimate source deliverables.
- Development URL: `http://127.0.0.1:3000`. Leave the development server running; the production measurement server may be stopped after review. New Playwright runs clear generated `test-results`; rerun the helper if screenshots need regenerating.
- The requested commit message is `Build visual foundation and Living Weave hero`. Final author/commit/push/hash equality and clean-tree state are verified after committing and reported separately. Stop for visual approval before any additional homepage implementation.

## Subsequent visual refinement

This report preserves the Phase 4A baseline and its measured results. Poojaa approved the technical foundation and requested visual refinement after manual review; it did not constitute final visual approval. Phase 4A.1 replaces the ring-like geometry and refines composition, interaction and mobile density. See [PHASE_4A1_VERIFICATION.md](PHASE_4A1_VERIFICATION.md) for current evidence, comparisons and remaining limits.
