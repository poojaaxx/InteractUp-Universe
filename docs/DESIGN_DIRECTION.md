# Design direction

Planning refined with Pooja's approved decisions on 3 December 2026. Architecture and core scope are approved; detailed tokens below remain proposed design choices, not measured existing brand tokens. No mockup, page or image asset has been created in this phase.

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
