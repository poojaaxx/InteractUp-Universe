# Signature interactions, navigation and audience journeys

Current status: Phase 4B implements shared local audience/goal state, source-reference filtering/details, the HTML/SVG ecosystem preview, actual optional speaking timer, illustrative/local-demo Passport and working homepage anchors. The original broad journey specifications below remain future contracts for dedicated product pages and authenticated participation. [Current evidence and limits](PHASE_4B_VERIFICATION.md); [homepage reconciliation](HOMEPAGE_BLUEPRINT.md); [system](DESIGN_SYSTEM.md).

## One connected interaction language

The Living Weave hero is a goal-level metaphor, not a representation of real personal relationships. H02 offers a small HTML/2D discovery preview. The full Community Constellation is a separate `/explore` view backed by the same catalogue as its accessible list. Begin with the hero signature experience, then build the full map only when its filtering/comparison value warrants it; additional meaningful interactions are allowed. Never run hero and discovery canvases simultaneously.

Three proposed broad goals: **Confidence and expression**, **Peer connection**, **Ideas and practical growth**. These are new navigation taxonomy, not claimed existing programme categories. Assign specific goal tags only after content-owner review; do not force an initiative into a category just to populate a diagram.

## Hero storyboard

| Beat | Visitor sees / does | Meaningful response | Alternative / stop condition |
| --- | --- | --- | --- |
| 0. First render | Promise, support, CTA, static path composition, optional audience choices | Can follow a useful route immediately | Do not wait for JavaScript or a loader to show text |
| 1. Optional enhancement | Desktop scene becomes ready | Same labeled paths gain restrained depth; ≤450 ms settling | Poster persists if unavailable; no blank canvas |
| 2. Inspect a goal | Pointer hover or keyboard focus on a labeled goal control | Corresponding path and one-line explanation are emphasized | Focus ring and words remain complete without geometry |
| 3. Select | Click, tap, Enter or Space | One goal becomes selected over ~300 ms; explanation and action context update; choice is reversible | No automatic navigation, saved record or personal score |
| 4. Explore | Activate primary CTA | `/explore?goal=...` with the selected optional audience filter | A normal route works independently of the scene |
| 5. Leave view | Scroll beyond hero or change route | Stop rendering/dispose as appropriate | Do not keep an invisible animation loop or auto-reset the chosen filter |

Pointer response is decorative orientation only (≤±3°, about 6 px projection); goal selection and its explanation are functional. Camera travel, animated particle fields and ribbon movement without a purpose are omitted.

## Community Constellation: scene and entity grammar

| Category | Visual representation | Information contract |
| --- | --- | --- |
| Goal group | Three fixed typographic anchors on the map perimeter | Proposed taxonomy; never “online people” or a claimed initiative count |
| Community / initiative | Small beveled tile with a DOM name label and format glyph | One published community ID/slug; equal scale unless a clearly explained non-popularity metric exists |
| Event / challenge | A labeled event row in selected community's DOM information panel; optional simple connector mark | Actual event record/status; not another swarm of unlabeled spheres |
| Institutional programme | Programme link within an appropriate detail panel/audience path | Only if approved; no invented partner or price |
| Person / attendee | Not a map node in Round 1 | No real personal network, avatar cloud, live-presence or density implication |

Edges mean **shared approved goal tags** only. Explain that sentence beside the legend. Display selected community's direct relationships; do not imply collaborations, referrals, membership overlap or commercial partnerships. Do not size nodes by unverified popularity. Default ordering and tie-break use stable content order/name, not animation randomness.

Desktop map begins with at most 12 visible community tiles plus the three fixed goal anchors; use groups/filters rather than claiming all records fit at once. Related event details stay in the panel. An exact result count may be shown only from a real completed query; never put a plausible count into wireframes as evidence.

## Camera, selection and layout

- Desktop reference: `/explore`, 1280 px content at 1440 viewport. Search/filters span the top; map/list region about 840 px wide and a 416 px detail column separated by 24 px. Map viewport roughly 520 px high with a reserved loading footprint. See WF03.
- Fixed shallow orthographic view, no free-fly camera or scroll zoom. Provide labeled zoom-in/out and reset-view controls only if testing shows zoom is useful. Zoom is discrete/capped; selected labels must remain readable. Never intercept the document wheel to control a camera.
- Selection changes tile outline, DOM selected state and the information panel. Hover/focus previews the same name and relationship; it does not replace committed selection or open a new page.
- Panel fields: approved name, concise purpose, audience/eligibility, format/location, commitment/cost note, availability/review status, why related to selected goal, related published events and normal detail link. Unknown values read “Details awaiting confirmation” rather than invented facts; hide real participation action until critical details are confirmed.
- The scene is supplemental and hidden from assistive technology when duplicated by the semantic list. The keyboard interface is the list and real control elements, not an improvised ARIA graph widget. Share selected/filter state across map/list.
- Selecting a list item keeps focus on its control and updates a concise polite status message once. The detail panel has a heading and ordinary links reachable next in the tab order. Do not repeatedly announce geometry movement. Route navigation later manages page-title/heading focus normally.

## Discovery state storyboard

| State / trigger | Visible response | Recovery / accessibility |
| --- | --- | --- |
| D0: direct `/explore` visit | Heading, search label, goal/audience/format filters, semantic results and view controls | Browse without onboarding or sign-in; default list always usable |
| D1: choose map | Keep list alternative; load heavy client module inside reserved area; label “Loading interactive view” | Loading does not cover filters or prevent list/detail actions |
| D2: map ready | Labeled communities under three goal anchors; short legend and reset controls | Equivalent names/actions exist in list; no surprise focus change |
| D3: hover/focus | Name/outline and eligible direct connections emphasized | Same information on focus/touch selection; no hover-only content |
| D4: commit selection | Tile/check state and adjacent panel update over 220–300 ms | Keep current focus, announce selected name once; change selection without route jump |
| D5: filter/search | Only matching approved records remain; stable order and clear active filters | Keep query in URL, retain search focus and provide clear/reset; no camera sweep |
| D6: switch map/list | Same records/filter/selection persist | View toggle is explicit; screen reader sees one canonical list, not duplicate controls |
| D7: no matching results | Plain explanation, current filters, clear-all and broader browse | No simulated result or false empty/live counter |
| D8: catalogue load/error | Separate real data loading/error from scene loading/error | Preserve query, offer retry and navigation; never replace a fetch failure with “no communities exist” |
| D9: WebGL unavailable/context lost | Static relationship diagram plus complete list/panel | Explain optional view unavailable; no reload loop; retry only by explicit action |
| D10: reduced motion | Static diagram/list, immediate selection and no pointer/camera motion | All essential functions retained; preference respected before enhancement |
| D11: mobile | List first; goal/audience filters in normal flow or clearly labeled disclosure; inline detail | No required pan/pinch, tiny canvas labels or bottom-sheet focus complexity |
| D12: open community | Normal `/communities/[slug]` route with context | Browser back returns query/selection; shareable detail URL works without map |
| D13: save/join/register later | Explicit action on detail page, after eligibility/status explanation | Saving is not joining; sign-in only if a durable personal action requires it |

Search matches approved name, short description and goal tags. Proposed URL keys: `q`, `goal`, `audience`, `format`, `view` and selected `community` slug. Only allow known values; invalid values fall back with no destructive action. Debounce text query around 250 ms if network-backed, but update input immediately. Announce result summary after settled query, not on every keystroke. Keep browser back/forward meaningful; do not flood history for each letter or pointer move.

Default mobile list is a full alternative, not a reduced catalogue. If a later opt-in map is offered, tapping a named item updates the same inline panel; use explicit view/detail controls rather than requiring precision dragging. More filters can be a native disclosure; essential search remains visible. Page scrolling must work normally over the visual.

## Discovery to participation: honest status contract

1. Explore → community detail explains purpose/commitment → approved event detail explains eligibility, cost, time/timezone, format and availability.
2. If participation uses an external approved application, label the destination before leaving. Returning from WhatsApp/Google Forms does **not** create a confirmed in-app registration. The UI can say the external application was opened, not accepted.
3. If an owner-authorized internal flow is later implemented, authenticate only at a durable-write boundary; preserve the intended event. Server/database persistence precedes any “received” state. Pending application and confirmed seat have different labels and rules.
4. Passport displays only the current user's actual stored states. Saved means saved intent; submitted means recorded application; confirmed requires authorized confirmation. Attendance and certificates require separate verified evidence and are outside Round 1 core.
5. In demonstration mode all relevant list/detail/action/status surfaces say demo; persistence of a demo record does not confirm an actual InteractUp registration. No fabricated welcome or attendance message.

These are design contracts for future implementation, not working workflows.

## Navigation specification

| Context | Design / active behavior | Keyboard and touch contract |
| --- | --- | --- |
| Desktop header | Logo, Explore, Events, For you, About; right side Find my path and Passport/sign-in when available | Ordinary links. “For you” is a labeled disclosure button, not a custom menubar; Enter/Space toggles, Escape closes and restores trigger focus |
| Active route | Underline plus `aria-current="page"`; detail routes keep parent category context without marking multiple pages current | State not conveyed by accent color alone |
| For you / audience | Six clearly named links with short intent descriptions; optional audience selector on hero | No required profile quiz or sign-in; selecting a homepage radio changes context only; explicit subsequent action navigates |
| Mobile header | 64 px high; logo and labeled Menu button; primary CTA remains in hero | Menu dialog has heading, close button, focus management, Escape, background inertness while open and focus return. No swipe-only close |
| Immersive sections | Conventional header remains accessible; map controls stay inside their region; no global orbit-navigation replacement | Skip link bypasses header; focus ring always visible; sticky header never obscures target headings/focus |
| Secondary footer | Audience paths, About/Contact, privacy/terms/accessibility and truthful competition-entry disclosure | Named link groups, no inaccessible icon-only or accordion-only policy links |
| Deep links | `/communities/[slug]`, `/events/[slug]`, optional immersion programme, future Passport | Never require returning to an animation/start screen to open a shared link |

At narrow desktop widths, collapse navigation before labels collide. Use stable opaque header surfaces with correct contrast across dark/light sections, not a blend-mode logo that disappears. Proposed scroll offset for anchored headings: header height plus 16 px; test actual zoom/focus occlusion later. Avoid hide-on-scroll navigation in the first implementation.

Primary routes remain those in [PROJECT_BLUEPRINT.md](PROJECT_BLUEPRINT.md): `/explore`, `/events`, `/navigator`, audience routes and `/about`. Secondary routes include `/contact`, policies, community/event details, `/passport`, sign-in/callback and optional story/resource routes. No new product route is required by this design package.

## Six audience journeys

| Audience | Entry → recommended content / interaction | Final action and truthful state |
| --- | --- | --- |
| Students | Hero Student choice or `/for/students` → goal/format/commitment → community → appropriate event | Save or apply/register once implemented; no mandatory onboarding; confirmed status only with actual authority |
| Young professionals | Hero professional choice or `/for/students?audience=young-professional` → availability/format, concise commitment comparison and explained matches | Save an option or follow a real event/application link; route reuses the approved early-career landing, no new page required |
| Colleges | Header/hero Institutions → `/for/institutions` → approved programme/outcomes/process → optional immersion detail | Tailored enquiry with cohort needs; future reference after persistence; no unverified quote or guaranteed outcome |
| Companies / brands | `/for/companies` → approved collaboration objectives and relevant formats → contact requirements | Partnership enquiry; no logo wall, recruitment claim or implied existing relationship |
| Community participants | Shared event URL or `/events` → date/timezone/location/eligibility/status → community context if needed | Application/registration or external handoff; accessible return/status; no false confirmation for opening a link |
| Aspiring entrepreneurs | Founder choice or `/for/founders` → “Ideas and practical growth” → approved initiative/event details | Save or apply to a real offer; no promise of funding, co-founder matches or investor access |

Audience choices are suggestions, not exclusion rules. A founder can still browse a speaking activity; an institution can inspect public communities. Validate query state and offer “All audiences”/reset. No automatic demographic inference or sensitive wellbeing profiling.

## Evaluation tasks for the next approved phase

Prototype a first-time student finding an eligible activity, a professional comparing time commitments, a coordinator finding an enquiry route, and keyboard/mobile users doing the same without canvas. Observe comprehension within the first few seconds and whether map selection helps rather than delays decision-making. Test data-error versus empty-state comprehension and demo-versus-real status. No user-testing results are claimed by this storyboard.

## Phase 4A.1 hero behavior amendment

Selecting a goal now changes the sculpture's orientation and slight offset as well as path emphasis/context. This supersedes the earlier prohibition on purposeful goal perspective changes; the camera stays fixed, pointer travel stays restrained and no idle rotation is introduced. One Fiber interpolation retargets from the current pose when interrupted. URL state and semantic radios remain the source of truth. Static SVG projects the same geometry/perspective immediately. On mobile three adjacent labeled goal tiles display the selected description beneath, with associated accessible descriptions for every radio. Headline/CTA remain readable during the short entrance. See [verification](PHASE_4A1_VERIFICATION.md).

## Phase 4B functional homepage amendment

Optional audience choice updates a panel and source-reference discovery; validated goal/audience URLs override stored preferences, with explicit clear/reset. Goal buttons continue to control the approved hero perspectives. SVG/HTML network selection exposes context and shared editorial tags rather than a fabricated real network. Initiative filters/details and external official links work; current schedules remain unverified. Available navigation goes to real homepage anchors with focus after mobile-dialog cleanup.

The practice is now a real optional 30-second countdown with original selectable prompts, pause/resume/reset and untimed reflection, with no audio capture, scoring or AI. A finished timer can unlock one labeled local demonstration marker; clicking illustrative Passport steps never earns activity or official credit. Reflection notes are not stored. Full map, dedicated product routes and authenticated participation remain future work. Motion and GSAP have separate targets, cleanup and reduced-motion behavior. [Current test/evidence record](PHASE_4B_VERIFICATION.md).

## Phase 4B.2 implemented interaction amendment

Journey URLs now carry goal, audience, explicit filter and selected initiative. A shared URL is a complete snapshot; absent/invalid fields default, while a visit without journey URL fields resumes local state. Explicit filters win over recommendation ranking. Selecting an ecosystem initiative preserves that entity at discovery without overwriting goal/audience/filter; an out-of-filter selection is labeled separately. Related-item activation moves focus to its stable map/list node. Browser Back/Forward, reload, clear selection and broaden discovery are covered by regression tests.

Practice suggestions follow goal semantics while retaining manual choice. Actual timer completion carries local context into the Passport; existing Motion mini completion feedback and a finite lime thread reinforce the change. Inline wayfinding and context-sensitive closing actions link the existing modules. These are deterministic homepage behaviors, not the future Navigator or authenticated Passport. GSAP continues to own desktop scroll reveals/path drawing; no additional canvas, pinning or scroll hijacking. See [Phase 4B.2 evidence](PHASE_4B2_VERIFICATION.md).

## Phase 5 Constellation interaction contract

The dedicated route is `/constellation`. Explore navigation, Your thread discovery and Open in Constellation carry current preferences/selection; existing homepage opportunity handoffs still work. The new route adds name/keyword search, explicit goal/audience/programme-type filters, a selected direction used for explained ranking, clear controls, selected detail and related-goal navigation. Immersive and directory views retain the same result IDs, filters and selection. Pinned out-of-filter selection is disclosed and excluded from matching counts.

Desktop node selection keeps the control accessible; related selection moves focus to the stable detail heading. Mobile explicitly selected initiatives move to the inline detail, with Back to exploration. Disappearing active-filter chips return focus to their input/select. Global navigation manages hash focus across routes after rendering. Search updates replace history; discrete selections/filter/view changes create entries. Back/Forward/reload and malformed/duplicate URL values are covered by browser tests. A no-JavaScript directory keeps official source links readable.

The selected Woven landscape uses actual shared editorial goal tags, never personal or partnership relationships. Seven deterministic paths exist across the five references. Hover/focus clarifies those paths; Focus related paths de-emphasizes unrelated references while maintaining readable text. Reset view clears this temporary emphasis without clearing visitor filters or selected detail. Zoom was omitted because the bounded named overview fits all records; browser zoom and the directory remain available. Actual original practice/local progress is reused; no marker is earned by clicking a node. [Full evidence](PHASE_5_VERIFICATION.md).

## Phase 6 audience interaction contract

Students choose a development direction and move through Discover/Try/Reflect/Return; practice and local Passport remain the existing implementations. Professionals select a speaking/exchange/idea objective, explicitly updating the shared goal. Institutions inspect the source-described four-part learning cycle and follow official programme information. Companies select a visitor interest to reveal preparation questions and the published contact; no offered package or successful enquiry is implied. Community interests map to shared development goals and verified references; no members/social edges are generated. Founders inspect an editorial idea roadmap and may write an optional page-memory reflection, never saved or transmitted.

Guide entry is not an audience preference mutation. Page and saved audience are labeled separately. Applying page context and labeled audience discovery links explicitly change the discovery audience; generic cross-links preserve saved context. Hard filters are retained and honest empty states broaden them only by explicit action. URL stage changes support history; planner/interest selection follows shared goal so controls do not disagree after returning. Focus stays on stable stage buttons, while existing route/anchor focus handles practice/Passport. Native disclosure reveals secondary references and preference controls. Reduced motion retains every decision and disables panel transforms. No exploration achievement, new timer or new progress store.

## Phase 7 connected local journeys

Choose a direction explicitly -> open Navigator with existing context -> generate a short editorial plan -> explicitly save or replace it -> explore the selected source reference -> optionally save it and mark information reviewed yourself -> complete the original timer -> open Passport -> save an optional reflection only after the local-storage notice/acknowledgement -> report or reverse a next-step decision. Passport evaluates the next unfinished step without requiring regeneration. Page impressions and node selection earn nothing. Organizational plans instead use information/preparation/next-decision self-reports and verified external pathways.

Saved plans retain their original audience/goal/filters/selection/interests despite browsing changes. Public URLs carry only public discovery preferences. Reflection content, activity history and plan IDs never enter links. Founder/untimed practice drafts remain unsaved; the dedicated reflection editor requires an informed explicit save and supports edit/delete. A two-step inline confirmation clears local development records and the earlier timer marker while keeping shared browsing preferences. Single review/self-report reversals and reflection deletions recompute current requirements honestly. Native journal disclosures, section anchors, stable control focus and reduced-motion panel behavior preserve task access. [Exact rules and evidence](PHASE_7_VERIFICATION.md).
