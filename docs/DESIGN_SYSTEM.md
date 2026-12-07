# Design system

Living Weave is the approved redesign system used by the completed application. Source CSS and implemented components are authoritative; reference sizes/budgets below are design guidance, not independent measurement or field guarantees. See [product behavior](PROJECT_BLUEPRINT.md), [sources](ASSETS_AND_SOURCES.md) and [verification](TESTING_AND_VERIFICATION.md).

## Color roles and section rhythm

| Token | Value | Role / usage rule |
| --- | --- | --- |
| Obsidian | `#0B0D10` | Hero/discovery/final-action surfaces; primary text on light surfaces |
| Warm Ivory | `#F4F2EB` | Main editorial surfaces and primary text on dark |
| Brand Violet | `#5B21B6` | Observed light-theme brand anchor; accessible light-surface links and primary buttons |
| Electric Lime | `#C4F82A` | New discovery/selection accent on dark; ink text on lime actions |
| Digital Violet | `#7957FF` | New relationship lines, selected outlines and nontext composition; not normal-size text on ivory/obsidian |
| Coral | `#FF7857` | Human/story annotation, restrained diagram emphasis; ink text on coral, or coral text on obsidian |
| Light muted text | `#525A65` | Supporting text on ivory |
| Dark muted text | `#ADB5C0` | Supporting text on obsidian |
| Light control border | `#737B85` | Essential field/control boundaries on ivory |
| Dark control border | `#7F8996` | Essential field/control boundaries on obsidian |

Do not use all accents in every section. Allocate roughly 80% neutral surface/text, 15% brand violet or functional emphasis and up to 5% secondary accent as an art-direction guide, not a measured implementation ratio. H01 dark → H02 ivory → H03 ivory → H04 dark inset if present → H05 ivory → H06 ivory with coral annotation if supported → H07 ivory with strong dividing rule → H08 dark. Avoid alternating themes just to add effects.

Lime, digital violet and coral are approved redesign accents, not verified original-brand colors. The logo retains its approved original colors and proportions. On dark, use an approved reverse asset or a quiet light plaque until one is available; never auto-invert the raster logo. Do not introduce a theme toggle unless a later requirement warrants it; light/dark here describe deliberate section treatments.

## Contrast evaluation

Calculated from opaque sRGB hex values using relative luminance; rounded to two decimals. These are numeric design checks, not full accessibility certification. Gradients, transparency, photos and rendered 3D require new sampling.

| Foreground / background | Ratio | Permitted treatment |
| --- | --- | --- |
| Obsidian / Ivory | 17.37:1 | Primary reading text |
| Obsidian / Lime | 15.57:1 | Dark text in dark-section primary action |
| Ivory / Brand Violet | 8.02:1 | Normal text/button labels |
| Ivory / Digital Violet | 4.06:1 | Fails 4.5:1 normal text; do not use for regular button labels |
| Obsidian / Digital Violet | 4.28:1 | Also fails normal text; reserve violet fill for nontext marks |
| Ivory / Coral | 2.32:1 | Fails text and essential-control contrast; prohibited pairing |
| Obsidian / Coral | 7.48:1 | Readable annotation/label pairing |
| Lime / Ivory | 1.12:1 | No text or unbordered essential controls |
| Light muted / Ivory | 6.23:1 | Supporting reading text |
| Dark muted / Obsidian | 9.40:1 | Supporting reading text |
| Light border / Ivory | 3.83:1 | Essential control boundary |
| Dark border / Obsidian | 5.49:1 | Essential control boundary |

For WCAG 2.2 AA, target at least 4.5:1 normal text and 3:1 large text, and 3:1 essential control/state boundaries where applicable. Prefer large margins over barely passing combinations. A link also uses an underline or other noncolor cue. Status adds explicit words/icons. Focus on ivory uses brand violet; focus on dark uses lime, with a 3 px ring and 3 px gap. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Typography and hierarchy

Use **Manrope** for display/headings and **Source Sans 3** for body, controls and dense details. This intentionally evolves the observed Montserrat/Inter pairing; do not describe it as existing InteractUp typography. Use only two families and a minimal normal/semibold/bold range. Preserve spelling and meaning when headings wrap; no motion-dependent lettering or decorative word substitutions.

| Role | 1440 px starting value | 390 px starting value | Rule |
| --- | --- | --- | --- |
| H1 / hero | 88 px / 90 px, Manrope 700 | 48 / 50, 700 | One H1; two intended lines, allow extra reflow with zoom |
| H2 / section | 48 / 53, 650–700 | 32 / 38, 700 | Clear section starts; no giant display label on every block |
| H3 / initiative | 28 / 35, 650–700 | 24 / 31 | Descriptive names, not clipped titles |
| Lead paragraph | 22 / 32, Source Sans 3 400 | 20 / 29 | Up to about 46 characters per line beside hero |
| Body | 18 / 28, 400 | 18 / 27 | Prose up to 65 characters wide |
| Control / navigation | 16 / 24, 600 | 16 / 24 | Always visible label; labels wrap if needed |
| Metadata / caption | 14 / 21, 400–600 | 14 / 21 | Never use for essential action/eligibility text |
| Eyebrow | 13 / 20, 600, modest tracking | 13 / 20 | Short context only; not whole paragraphs in uppercase |

Starting display tracking: about −0.035 em; body tracking normal. Use content-driven interpolation between breakpoints, not a fixed height that clips text. No third mono font for dashboard imitation; use tabular numerals from the body family when needed.

License sources reviewed: [Manrope OFL](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt), [Source Sans 3 OFL](https://github.com/google/fonts/blob/main/ofl/sourcesans3/OFL.txt). The application self-hosts 400–700 Latin variable WOFF2 subsets with license/provenance files in `src/assets/fonts/` (53,404 bytes combined). No runtime external font service is needed.

## Grid, space and shape

- Desktop reference: 1440 px viewport, 80 px outer margins, 1280 px content width, twelve approximately 84.67 px columns with 24 px gutters. Standard reading content is narrower; do not stretch forms across twelve columns.
- Tablet reference: 1024 px, 48 px margins, eight columns/24 px gutters. Collapse the hero before heading width becomes awkward, not at an arbitrary device name.
- Mobile reference: 390 px, 20 px margins, 350 px content width, four conceptual columns/16 px gutters. Main content flows as one column; audience choices can use two columns. At 320 px preserve at least 16 px margins and reflow.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Section padding starts at 96 px desktop/56 px mobile; use 128/72 for major narrative transitions. Specified wireframe heights are estimates, not fixed containers.
- Cards are reserved for self-contained selectable items. Prefer editorial rows, rules, spacious text/image compositions and grouped facts. Default radius 6 px for controls, 8 px for media; larger continuous panels can be square. Pills only for filter chips, not every action/container.
- Divider rules may be subtle when decorative; essential input/selection boundaries use the contrast tokens. Avoid hairline text, broad heavy shadows, frosted panels and excessive outline boxes.

## Iconography, photography and illustration

Use the installed Lucide family, 20/24 px with consistent stroke, paired with labels for meaningful actions. Icons do not substitute for community names. Decorative icons are hidden from screen readers; icon-only controls require accessible names and 44×44 px preferred hit areas.

Photography shows real consented participation: speaking, listening, making and informal collaboration. Prefer eye-level, naturally lit group context with a specific activity, not staged “success” portraits. Use a consistent warm-neutral grade and honest crops; do not fabricate relationships by compositing strangers. Keep faces clear of text/crops. Human story imagery needs a named, permissioned source; generic stock or AI people cannot stand in for InteractUp members.

Illustrations use simple original connection lines and labels, visually related to the weave. No generic stock character sets, unrelated 3D blobs or pretend member avatars. Interim wireframes use labeled grayscale boxes, not fabricated photographic evidence.

## 3D materials and lighting

Broad matte paths with slightly beveled edges, modest roughness (start around 0.65), metalness near zero and no emissive glow. Use obsidian/ivory material variations plus one functional lime highlight and restrained violet edge. A soft upper-left key light and low fill establish depth; avoid mirror chrome, glass refraction, bloom, star particles and dramatic environment maps.

Start with procedural ribbon geometry and analytic lights; bake or approximate shading if that meets the look. No physics simulation is needed. DOM labels carry information, leaving the geometry visually calm. Any additional interaction must earn its own purpose and budget; there is no site-wide one-interaction cap.

## Interactive states

| Component | Default → hover/focus → selected/pressed | Loading, error or unavailable |
| --- | --- | --- |
| Primary action | Lime/ink on dark; violet/ivory on light → underline/edge feedback, 120–160 ms → clear pressed offset at most 1 px | Pending only after action, preserves width; no fake success. Disabled with reason, not opacity alone |
| Secondary/text link | Underlined or explicit arrow label → stronger underline and focus ring | External destination named; broken/unapproved target not presented as available |
| Audience choices | Six visible labeled choices, none required → ring/outline → check plus selected text | Reset/“All audiences” always available; no modal gate |
| Filter chip | Unselected outline → focus/hover → checked label and darker border | Pending counts only for actual catalogue fetch; no invented totals |
| Community/event row | Title and key facts → title underline/edge emphasis → selection marks current detail | Missing content has honest empty/archived state; no fabricated dates |
| Input/search | Persistent label and example → visible focus → typed value retained | Field error plus summary, helpful correction, no color-only error |
| Dialog/mobile menu | Closed → explicit button opens with focus management | Escape and close button; return focus; background inert only while modal is open |
| Save/registration | Explicit action; browse freely → auth only at durable-write boundary | Saved intent differs from pending/confirmed participation. Demo status always labeled |

Use actual buttons for in-place state and links for navigation. Prefer 44×44 CSS px targets and enough space between controls. No essential behavior relies on hover, drag, fine pointer or swiping a carousel.

## Motion ownership and performance budgets

These are design budgets; actual measurements and limitations are reported in the verification guide.

| Concern | Practical initial budget / behavior |
| --- | --- |
| First useful view | Headline, navigation and CTA in server HTML; no intro gate; critical route JS target ≤200 KB gzip excluding deferred scene |
| Initial visible assets | Poster ≤100 KB, fonts total ≤120 KB compressed, non-scene above-fold transfer target ≤600 KB excluding HTML/API; document measurement scope |
| First immersive load | Deferred scene/runtime/assets ≤1.5 MB compressed total; initial custom geometry/model budget ≤200 KB; shared engine cost counted once |
| Geometry / draw cost | Hero ≤30k triangles, roughly ≤20 draw calls; constellation ≤12 visible community nodes, roughly ≤35 calls; prototype/measure before accepting |
| Textures | Prefer none in hero; if required, one 512 px texture ≤80 KB and no additional normal/environment map unless measured need; no 4K textures |
| Images | AVIF/WebP responsive variants; typical editorial image ≤150 KB, largest hero/photo ≤250 KB; reserved aspect ratio and dimensions |
| Video | No autoplay video on first view; later click-to-play clip target ≤15 s and ≤2 MB per chosen rendition; poster, captions/transcript and pause controls |
| Fonts | Two families, limited subsets/weights; preload only critical face(s), swap with metric-adjusted fallbacks to reduce shifts |
| Animation | Feedback 120–180 ms; panels 220–300 ms; reveal ≤450 ms and ≤12 px translation. Text is never initially unreadable waiting for animation |
| Mobile | Static-first hero/list discovery; opt-in scene targets stable ≥30 fps on representative mid-range hardware, DPR cap around 1.5; desktop target 60 fps where practical |
| Rendering lifecycle | Demand-render at rest; pause offscreen/hidden tab; only one active WebGL canvas at a time; dispose resources after route/unmount/context loss |
| Lazy loading | Poster first; defer heavy modules until interaction/near-viewport need and idle time where safe. Avoid loading map code on every page |
| Reduced motion | Immediate state updates; no pointer parallax/camera/scroll scrub; keep controls/content, not a blank static replacement |
| WebGL/context failure | Keep poster and equivalent semantic controls/list; allow retry once with explicit control, no reload loop |
| Layout stability | Reserve scene/image/menu space; font fallbacks tested; no inserted strip displacing a focused control |

Use CSS for hover/focus/color, Motion for component/panel transitions and deferred GSAP/ScrollTrigger for editorial storytelling and React Three Fiber for scene object/camera state. One owner per animated property: do not let GSAP and Motion both transform the same DOM node or let a scene loop fight pointer state. Native scroll remains default; Lenis decision stays deferred. No pinned scroll sequence in the first homepage proposal.

Core Web Vitals targets remain LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at the 75th percentile when field data exists. Lab results and design targets must not be presented as field passes. [Web Vitals reference](https://web.dev/articles/vitals)

## Accessibility review

Review screen hierarchy at 1440/390, test 320 px and 200%/400% zoom, validate actual contrast over all imagery and states, run keyboard/screen-reader tasks, prototype the two immersive contexts against budgets and confirm permissioned content. No numeric budget or wireframe establishes that an unbuilt scene is usable or fast.

## Hero implementation

H01 retains the approved palette/fonts/tokens. Desktop display type now reaches 104 px at 1440 and 128 px at 1920, with a staggered second line. Mobile goal labels are 14 px, metadata generally 11–12 px, selected descriptions 14 px. Static artwork is 130–154 px high; shared geometry/projection gives each goal a distinct perspective without WebGL. Satin roughness 0.56, metalness 0.06, analytic lighting and a 1024 shadow map require no postprocessing. Scene entrance is 420 ms, headline translation 420–450 ms, finite interruptible object easing with no idle loop. Original targets are not achieved performance claims; see [Recorded verification](TESTING_AND_VERIFICATION.md).

## Homepage patterns

The approved palette, Manrope/Source Sans 3 and hero geometry remain. Section headlines interpolate roughly 36–76 px, editorial rows replace repeated card grids, dark network buttons use explicit selected/pressed states, and native controls prefer 44 px targets. Original SVG art uses ink/brand violet on muted ivory/coral/lime fields; it never stands in for participant photography. Compact mobile network tiles and full-width timer/select controls preserve readable task parity. The Passport paper is flat and unrotated on mobile. Native scrolling continues, with short Motion mini panel translations and deferred GSAP decorative path draws only on eligible non-reduced desktop views. [Measured performance and actual responsive evidence](TESTING_AND_VERIFICATION.md) supersede aspirational targets above.

## Responsive refinement

Approved tokens, font files, hero headline/sculpture and palette are unchanged. Tablet hero grid clearance, two-column mobile audience choices, compact network/list treatments and larger 12–14 px discovery metadata improve usability. Related-item targets now have at least 44 px height. Ecosystem introduction and human illustration/text proportions vary the editorial rhythm. Inline journey steps use text plus state borders; finite completion feedback uses existing Motion and CSS while GSAP owns the separate scroll paths. Reduced motion removes transitions and keeps the actual progress/content visible. [Rendered evidence and limitations](TESTING_AND_VERIFICATION.md).

## Constellation visual grammar

The dedicated Constellation extends the palette/fonts with a compact field-guide introduction, a dark woven landscape and an ivory detail panel. Layered ribbon faces/seams/shadows and deterministic positions provide spatial reading without WebGL. Speaking/exchange/idea/institutional reading islands use varied restrained corner/fold/artwork treatments, not popularity-based node sizes. Goal color and highlighted relationships clarify context. Directory-first mobile shares the same data and uses an optional stepped SVG layout rather than compressing desktop coordinates. Labels are HTML; no essential operation needs a canvas, dragging or hover. Focused-mode opacity preserves at least 4.5:1 in the sampled unrelated-node body/metadata pairs. [Actual evidence](TESTING_AND_VERIFICATION.md).

## Audience compositions

Shared tokens/fonts and navigation remain. Students use an expression ribbon and horizontal roadmap; professionals use perspective steps, objective rows and an ink planner; institutions use layered programme sheets and a ruled cycle; companies use an ink/coral opening, shared-table drawing and preparation brief; communities use offset conversational forms and interest rows; founders use an open notebook and page-local reflection. Mobile prioritizes action and compact stage choices, omits large decorative art and progressively discloses secondary references. Long company choices use full-width rows. These are lightweight vector/HTML interactions, with existing finite Motion panel transitions and no new WebGL/scroll engine. [Rendered verification](TESTING_AND_VERIFICATION.md).

## Journal and planner

Lightweight studies compared an open folio, horizontal ledger and continuous thread. The open folio supplies the Passport's asymmetric journal/cover composition; the continuous thread informs its actual activity timeline. A horizontal parallel-module layout was rejected as generic. Navigator uses an ink/lime decision opening and a connected semantic roadmap, not chat bubbles or an analytics dashboard. Stable milestone markers disclose actual requirements/dates without XP, fictional charts or official credentials.

Mobile omits the decorative cover, keeps direct section links, compacts roadmap stops and discloses optional journal sections. Saved plan steps remain readable with explicit local/self-reported wording. Motion mini owns finite generated-plan/reset transitions; no WebGL, chart dependency, continuous rendering or new scroll system. [Rendered evidence](TESTING_AND_VERIFICATION.md).

## Creative direction and selection

The selected Living Weave direction favors editorial hierarchy, human connection, original procedural ribbons and restrained goal-based motion over generic gaming/crypto/space templates. Alternative studies were reviewed before choosing the open Confluence sculpture. The homepage/storyboard contracts are consolidated in [the blueprint](PROJECT_BLUEPRINT.md). No essential interaction depends on WebGL, hover, dragging, sound or animation; performance and accessible parity take precedence over extra effects.
