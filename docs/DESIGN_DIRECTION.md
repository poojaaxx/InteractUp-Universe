# Design direction

## Approved Phase 3 direction — Phase 4A hero implemented

Date: 3 December 2026. **InteractUp Universe — Your potential. Beyond limits.** Combine the Connected Universe's discoverable relationships with the Human Network's warmth and real participation. The recommended expression is **The Living Weave**: distinct paths becoming useful connections, presented through strong editorial typography, human photography and a purposeful sculptural interface. No planets, starfields, fictional members, cryptocurrency motifs or game interface.

Poojaa approved the Living Weave, palette, typography, conditional sections and documented asset strategy for Phase 4A. This supersedes the historical exploration retained later in this file. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) defines the visual system. Phase 4A now implements the root/navigation and signature hero with native goal controls, procedural matte paths, local fonts and static fallbacks; remaining homepage sections and feature pages are not built. Actual optical refinements, screenshots and measurements are recorded in [PHASE_4A_VERIFICATION.md](PHASE_4A_VERIFICATION.md). This is still a redesign concept, not a claim of official brand ownership or verified operational services.

## Research: observed identity versus creative proposal

The [public homepage](https://www.interactup.in/) emphasizes confidence, peer connection and growth. Its hierarchy leads from introduction/discovery into activities and tools, then governance and contact. Existing initiative names and functionality boundaries are recorded in the [audit](WEBSITE_AUDIT.md); a visible interface is not proof of delivery or current availability.

Read the live [index.css](https://www.interactup.in/index.css) and inspected declared/computed styles in Chromium. The fresh session reported `data-theme="light"`. Observed light tokens: white `#FFFFFF`, slate `#F8FAFC`, primary violet `#5B21B6`, emerald `#065F46`, rose `#BE123C`, primary text `#0F172A`. Dark declarations include `#090E17`, violet `#8B5CF6`, emerald `#10B981` and rose `#F43F5E`. Declared families are Montserrat headings and Inter body. These are source observations, not a brand manual or proof of a single sanctioned palette.

The existing raster logo was visible in the intro and contains dark lettering/speech forms on a light square. Its public availability does not grant reuse/redesign permission. Preserve its integrity and request a vector master; do not recolor or recreate it by inference. See asset register A01.

The browser research blocked media, most images and font downloads; only the small logo was allowed. The intro remained visible in the constrained screenshot. Consequently this pass verifies CSS declarations, selected computed styles and the logo, not full motion, typography rendering or all responsive page states. No login, microphone permission, form submission or message was triggered; no final production media was downloaded.

The [institutional programme page](https://www.interactup.in/immersion.html) is a separate source for institutional content. Programme names may anchor the design; operational details, prices, dates and outcomes still need owner confirmation before publication.

**Compatibility decision:** carry the observed deep violet into the proposed light-surface action system; retain contrast and a direct, ambitious tone. Add warm ivory and obsidian for editorial rhythm. Lime is a new discovery accent, not an existing brand claim. Digital violet/coral are restrained supporting accents. This develops the observed identity rather than treating the exploratory palette as established branding. Avoid promising medical/wellbeing outcomes or unverified commercial benefits.

## Reference research and original principles

| Reference reviewed | Available evidence | Principle to explore in our own design | What is not transferred |
| --- | --- | --- | --- |
| [Stripe](https://stripe.com/) | Public product/solution navigation and content retrieved; regional redirect occurred | Clear hierarchy and concrete task paths alongside an ambitious product story | Brand palette, gradients, layouts, illustrations, copy or source code |
| [It's Nice That](https://www.itsnicethat.com/) | Public editorial categories and content index retrieved | Specific editorial titles, human creative work and varied information density | Article/media assets, type system or compositions |
| [Are.na](https://www.are.na/) | Public explanation of organizing and connecting content retrieved | Legible relationships and intentional exploration that keep content identifiable | Private collections, network data or interface assets |
| [Awwwards](https://www.awwwards.com/) / interaction directory | Retrieval unavailable | Award-oriented aspiration: one memorable purposeful interaction, readable narrative and restraint | No claim to have reviewed an award-winning entry, award status or current visual execution |
| [The Dots](https://the-dots.com/) | Retrieval unavailable | Intended community-platform comparison remains an open research item | No claim about its current experience |

Accessible external pages were text/link references, not full visual/motion audits. Principles above are our design inferences, not measured usability conclusions. Do not copy proprietary assets or describe this research as validation by an awards jury.

## Three distinct creative/hero concepts

| Concept | Composition and meaningful interaction | Strength / trade-off | Decision |
| --- | --- | --- | --- |
| A. The Living Weave | Large two-line promise next to three matte, broad ribbon paths. Choosing a goal brings its path forward and reveals matching discovery links. | Human relationship metaphor without depicting fabricated people; procedural geometry can be light. Needs readable labels and restraint to avoid becoming an abstract sculpture. | **Recommend.** Best continuity between hero and community discovery. |
| B. The Open Table | Overhead shared worktable with tactile paper markers for a conversation, an event and an idea. Selecting a marker explains a way to participate. | Welcoming and concrete. Asset/lighting effort is higher; can resemble a board game or lean too heavily on fictional tabletop scenes. | Reserve for a later campaign if real programme context supports it. |
| C. The Growth Atlas | Editorial sheets unfold into layered paths; choosing a destination opens a readable route/commitment comparison. | Strong typography and excellent static fallback; supports institutional clarity. Less immediate human warmth; unfolding can resemble a generic productivity UI. | Reuse its route clarity as a supporting pattern, not the main hero. |

Selection criteria are relevance, distinction, accessibility, content truth, mobile clarity and measured implementation cost. These are reasoned design judgments, not tested conversion results. No final models or renderings were generated.

## Selected hero: exact art direction

- At a 1440 px viewport, use 80 px outer margins, a 1280 px content width and twelve columns. Reserve six columns for typography and six for a roughly 628×460 px centerpiece; preserve a minimum 24 px optical gap. Header is 72 px high; the first composition targets about 760 px total including audience choices, without forcing a viewport lock.
- Heading uses the retained tagline as two editorial lines: “Your potential.” / “Beyond limits.” Proposed Manrope 700 at 88/90 px. Keep an intact readable text layer; no individually scattered letters or moving line breaks. Supporting draft: “Find people, communities and experiences that help you take your next step.” It is proposed copy, not a measured outcome claim.
- Primary action **Explore opportunities** → `/explore`; secondary text link **Find my path** → `/navigator`. With an explicit audience/goal, carry only validated filter context to those routes. Navigation and CTA render in HTML before any scene.
- Three broad, non-emissive paths represent proposed goal groups: confidence, connection and ideas. They intersect without merging into a single undifferentiated knot. No spheres, orbiting avatars, glowing particles or network-density claims. Small DOM labels identify goals; actual community names appear only from approved records in discovery.
- Camera uses a shallow fixed orthographic three-quarter view. Pointer movement changes the sculpture by at most ±3° and approximately 6 px projected travel, eased over 180–220 ms. It never moves the text or viewport. Rest is still; no idle loop. Selecting a goal lifts/highlights one path over 300 ms and updates an adjacent text explanation. Click/tap does not auto-navigate or register.
- Each goal has a normal HTML button; hover/focus previews match, and Enter/Space selects. Keyboard users never enter a canvas focus trap. Keep canvas redundant/hidden to assistive technology while DOM controls and result text convey all information.
- Initial reveal may settle within 450 ms after assets are ready. Headline/CTA remain visible from the first render; do not run an intro screen or wait for GPU initialization. Retain native scrolling; no hero pin or camera flight.
- At 390 px, show text and CTA first, then a 180 px static line/path composition and six audience choices in two columns. Prefer the static alternative by default; explicit “Enable interactive view” may load a compact scene if capability/performance permits. No hover instructions on touch.
- Reduced motion, save-data preference where detectable, context loss or WebGL failure use the same static composition and goal buttons with immediate selection feedback. A loading/error in the optional view never obscures text or disables discovery.

## Homepage and journeys

Use eight purposeful sections: H01 hero/audience → H02 ecosystem/constellation preview → H03 initiatives/upcoming events → H04 optional challenge → H05 Passport explanation → H06 conditional human story → H07 institutions/companies → H08 final action/footer. Merge duplicated discovery sections, bring upcoming events forward and omit unsupported story/challenge modules. Exact layouts, copy, states, timings and transitions are in [HOMEPAGE_BLUEPRINT.md](HOMEPAGE_BLUEPRINT.md).

Students and young professionals need relevance/commitment; institutions need a programme and enquiry path; companies need a credible collaboration scope; participants need event status and access instructions; founders need a next practical opportunity without a funding promise. Six audience choices are optional, explicit and reversible. All content remains reachable without choosing or signing in. Journey/navigation contracts and the full Community Constellation storyboard are in [INTERACTION_STORYBOARD.md](INTERACTION_STORYBOARD.md).

## Current implementation review gate

The Living Weave, identity extension, font pairing, conditional content approach and asset strategy are approved. Review the implemented Phase 4A visual experience before authorizing additional homepage sections. Mobile currently uses static artwork without an opt-in renderer, preserving all goal functions. Future real media still needs actual source/rights clearance; strategy approval does not validate programme facts, partnerships or registrations.

Wireframes: [WIREFRAMES.md](WIREFRAMES.md). Asset/content ownership and fallbacks: [CONTENT_ASSET_PLAN.md](CONTENT_ASSET_PLAN.md). Performance/accessibility and component states: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Archived Phase 1/2 exploration — superseded, retained for provenance

The following text is the earlier exploratory proposal, preserved rather than erased. Its paper/ink/coral/sage tokens and future-deliverable statements are historical. Use the Phase 3 recommendation and linked design system for the current proposal; do not combine the old/new palettes.

Planning refined with Poojaa's approved decisions on 3 December 2026. Architecture and core scope are approved; detailed tokens below remain proposed design choices, not measured existing brand tokens. No mockup, page or image asset has been created in this phase.

## Creative thesis: connected people, visible possibilities

Treat Universe as an editorial map of growth. Pair expressive typography and purposeful connections with photographs of people participating. The identity should feel like an ambitious community publication with an interactive discovery layer. Premium, original, competition-quality visual execution and functional usability are joint requirements. Avoid generic gaming, cryptocurrency and space-themed templates.

Proposed visual direction: warm paper surfaces, deep ink typography, a purposeful coral accent, and a dark signature discovery experience. Begin with this signature experience and add further meaningful 3D interactions where they improve discovery, storytelling or usability; there is no website-wide one-interaction limit. Retain recognizable owner-approved logo assets. Confirm whether this palette is acceptable before treating it as the brand system.

## Proposed tokens

| Element | Starting direction | Constraint |
| --- | --- | --- |
| Canvas | Paper `#F5F2EB` | Warm, uncluttered reading surfaces |
| Primary text | Ink `#191D24` | Strong text/background contrast |
| Accent | Coral `#C43C2B` | Calls to action and selected relationships; verify each actual pairing |
| Discovery surface | Midnight `#141C2B` | Contained, purposeful immersive areas; no neon glow dependency |
| Secondary color | Sage `#DCE5DB` | Supporting surfaces, not low-contrast text |
| Typography | Manrope display; Source Sans 3 body | Proposed licensed webfonts; verify distribution licenses and self-host subsets |
| Type scale | Body 16–18 px; fluid display roughly 42–96 px | Readable wrapping, no fixed-height text clipping |
| Spacing | 4/8 px rhythm with larger editorial intervals | Responsive content rhythm, not arbitrary gaps |
| Shape | Mostly square / 4–12 px radii | Pills only for tags, not every content block |
| Layout | Wide editorial grid; readable prose around 65 characters | Single-column reading on narrow screens |

Tokens are starting values, not an accessibility certification. Test actual type sizes, focus states, disabled states and surface combinations before finalizing.

## Homepage narrative

1. Immediate promise, visible navigation, one primary discovery action and a small audience switcher. Render text and actions before 3D loads.
2. Human introduction: one permissioned image and a short explanation of what participation means. If assets are unavailable, use honest typography and abstract connections rather than fabricated member portraits.
3. Goal-based exploration: a contained constellation linked to a readable list. Select a goal, inspect a community, open its details.
4. One featured verified opportunity and an editorial events list; display sample labels prominently when applicable.
5. A practical “how to get started” sequence and concise institution/company pathways.
6. Trust and contact: actual reviewed information, process explanation and policy links. Omit testimonial/stat panels unless evidenced.

Do not put a full-screen intro, forced quiz or sign-in wall before useful content. Avoid sticky scenes that trap scrolling.

## Signature constellation interaction

- Use at most about 12 visible nodes per view as an initial complexity budget; cluster larger datasets and provide filtering/search.
- A node represents a real published community, not a decorative planet. Edges represent shared goals only; explain that relationship in text.
- Pointer/touch selection updates a nearby DOM detail panel. Keyboard users use the equivalent list controls; keep selection synchronized.
- Keep labels in HTML where practical. Do not make a canvas the only source of a name, description or action.
- Provide “List view” persistently. The list renders first and is the default on small screens, reduced-motion/data preferences, unavailable WebGL or load failure. Allow opt-in 3D when appropriate.
- Use explicit zoom/reset controls if navigation requires them. Dragging cannot be the only way to reach an item. Do not capture ordinary page scrolling.
- Mark the redundant canvas appropriately for assistive technology; announce selected details through a concise status region without noisy continuous updates.
- Selected nodes do not register users automatically. The next meaningful action opens a conventional detail page.

## Audience adaptation

Use visible choices such as student/early career, institution, company and founder. Adapt the featured content and main action; preserve the same navigation and full catalogue. Explain that the choice changes suggestions. Keep it reversible and persist only when useful. Do not infer occupation, age, emotional state or protected attributes.

## Additional immersive interactions

After establishing the signature constellation, consider an interactive growth-path visualization or programme-story sequence if it helps visitors understand a real choice. These are candidate directions, not promised deliverables or permission to invent programme facts. Each interaction needs a defined visitor purpose, semantic alternative, mobile treatment, reduced-motion behavior and measured loading/rendering cost. Reuse scene infrastructure where useful, mount only what is needed and avoid simultaneous rendering loops. Do not impose a fixed site-wide interaction count.

## Motion rules

Use brief 150–300 ms interaction feedback and restrained section transitions. Motion should show selection, continuity or hierarchy. Do not animate long paragraphs into readability, run constant background loops, auto-play sound, or use flashing effects.

Native scrolling and CSS are initial defaults. Motion handles micro-interactions and component transitions. Retain GSAP and ScrollTrigger as planned options for cinematic scroll storytelling; determine their use from the approved animation storyboard. Defer the Lenis decision to animation implementation, based on demonstrated need and input/accessibility testing. Assign a single animation owner to each element/property so Motion, GSAP and 3D loops do not compete. Honor reduced motion from the first render; remove parallax, camera travel and scroll scrubbing. Pause rendering offscreen and on hidden tabs, and expose a pause control for any ongoing animation.

## Responsive and accessible requirements

- Design at 360, 390, 768, 1024 and 1440 px; test 320 px reflow and 200%/400% zoom. Breakpoints follow content rather than device labels.
- Mobile gets the complete journey, touch-sized actions and clear navigation. No tiny constellation labels or horizontal page overflow.
- Target WCAG 2.2 AA: semantic landmarks, meaningful headings, labels, focus visibility, sufficient contrast and accessible error messages. Minimum target size follows the standard; prefer 44×44 CSS px for main controls.
- Text contrast target: 4.5:1 for normal text and 3:1 for large text; essential control/state contrast at least 3:1 where required. Never use color alone for state.
- Dialogs must manage focus, close with Escape and restore focus to their trigger. Menus and forms work with keyboard and screen readers. Give errors beside fields and in a linked summary.
- No hover-only instructions. Captions/transcripts accompany meaningful video; images have contextual alt text or are explicitly decorative.

Reference: [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Manual evaluation remains necessary; automated checks alone do not establish conformance.

## Design review artifacts for future phases

Produce an approved moodboard, desktop/mobile key screens, component states, interaction storyboard and content inventory before polishing 3D. Review home, explore, event detail, registration, Passport and institutional enquiry as a connected flow. Save permitted asset sources and licenses with the project. These are future deliverables, not existing artifacts.

## Phase 4A.1 refinement

The implemented H01 now uses an open Confluence sculpture selected after three rendered studies. Variable-width twisted paths replace the ring-like silhouette; a staggered headline shares the editorial stage. Goal changes reveal distinct object perspectives, not camera travel or continuous rotation. Mobile uses compact adjacent controls and a smaller sculpture derived from the same geometry. The practical supporting copy describes communities, skills and peer connection. Earlier six-column/ring-like implementation descriptions above are historical design starting points. See [PHASE_4A1_VERIFICATION.md](PHASE_4A1_VERIFICATION.md) for evidence and limits. Stop for visual approval before additional sections.

## Phase 4B completed homepage direction

The approved Confluence hero is preserved. Below it, an ivory audience index opens into a violet panel, a deep-dark labeled network explains editorial connections, a varied illustrated journal supports actual discovery, a violet practice stage invites participation, and a paper-like Passport distinguishes illustration from local activity. Original coral conversation artwork supplies warmth without fictitious members; a split organisational invitation and oversized lime ending complete the journey. All original source illustrations are code-native SVG; no new photography rights are assumed. Motion mini owns panel transforms; GSAP owns only separate editorial/connecting-path scroll targets. The resulting experience awaits Phase 4B visual/functional review. [Evidence](PHASE_4B_VERIFICATION.md).
