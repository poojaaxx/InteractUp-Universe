# Homepage experience blueprint

Current status: the Phase 4B homepage is implemented after approval of Phases 4A/4A.1. The specification below retains the original proposal; the Phase 4B reconciliation at the end and [PHASE_4B_VERIFICATION.md](PHASE_4B_VERIFICATION.md) describe current compositions, functional anchors, source references, local practice/Passport demo and limits. Planned dedicated product routes are still deferred. [Shared system](DESIGN_SYSTEM.md), [interaction contract](INTERACTION_STORYBOARD.md), [assets](CONTENT_ASSET_PLAN.md) and [historical wireframes](WIREFRAMES.md).

## Refined sequence and content gates

| Requested exploration | Proposed destination | Reason |
| --- | --- | --- |
| Hero + audience selection | H01: one integrated first view | Explain the promise and optional relevance choice together |
| Ecosystem + constellation preview | H02: one discovery module | Avoid two explanations of the same catalogue |
| Featured initiatives + upcoming events | H03: an editorial offer-and-schedule section | Surface practical participation early rather than near the footer |
| Interactive challenge | H04: compact optional practice | Include only with an approved prompt and implemented honest behavior |
| Passport introduction | H05: save-and-resume explanation | Explain return value after visitors understand the opportunities |
| Human stories + verified impact | H06: conditional permissioned story | No manufactured evidence strip; omit without real approved material |
| Institutional opportunities + companies/brands | H07: two distinct paths in one section | Serve both audiences without repeating the mission |
| Final conversion + footer | H08: clear next step and full navigation | Close without another feature grid or forced lead form |

Eight sections maximum in the initial composition; six if H04/H06 lack support. Do not fill absent sections with fabricated figures, testimonials or fake event cards. “Maximum” here is editorial scope for this proposal, not a permanent product limitation. Avoid a tall landing page simply to house all ten proposed innovations.

Shared scroll rule: native document flow, no full-page snapping or pinned hero. Navigation remains available. Hover is optional enhancement; controls/content remain complete with keyboard, touch and reduced motion. Shared reveal ceiling is 450 ms, with content visible first. Named timings are proposed, not measurements.

## H01 — Potential becomes a direction

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Establish InteractUp Universe's promise, memorable identity and a direct next step for all six audiences |
| Headline / supporting copy | H1 “Your potential. Beyond limits.”; draft support “Find people, communities and experiences that help you take your next step.” |
| Desktop layout | 1440 viewport; 1280 content/12 columns. Six-column text left, six-column Living Weave right. Header 72 px; audience strip below both. About 760 px total, content-driven |
| Mobile layout | 390 viewport/20 px margins. Header, heading, support, actions, 180 px static weave, then six choices in two columns; primary CTA appears before the visual |
| Visual composition | Obsidian field, ivory text, one lime action/path; matte intersecting paths and readable DOM goal labels. No planets or member-count badges |
| Interactive behavior | Goal buttons preview/select a meaningful path; audience choice adjusts a nearby relevance line and destination filters, never hides navigation. No automatic navigation on selection |
| Scroll behavior | Ordinary scroll; no parallax text or pinned camera. Scene pauses when leaving view |
| Timing / animation owner | CSS 140 ms button feedback; R3F goal selection 300 ms and ≤450 ms settling reveal. Pointer response 180–220 ms; no idle loop |
| Required assets | A01 approved logo, A02 fonts, A03 original procedural weave/A04 static fallback; no people/media required to render the first view |
| User actions | “Explore opportunities” → `/explore`; “Find my path” → `/navigator`; goal/audience choice adds explicit filter context |
| Accessible fallback | Full heading/CTAs/buttons in HTML; redundant canvas hidden from assistive tech. Static illustration for reduced motion/mobile/failure; keyboard selection gives same result text |
| Performance | Server-render first; ≤100 KB poster, deferred scene budget ≤1.5 MB including runtime; demand-render and one active canvas |
| Transition to H02 | A single path visually meets the next section's divider/goal index. It is a section-boundary motif, not a scroll-following tunnel |

## H02 — Find a place to begin

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Explain the ecosystem through visitor goals; students, professionals, participants and founders can discover relevant communities; institutional/company paths remain visible |
| Headline / supporting copy | “Different goals. Connected possibilities.” / “Explore by what you want to work on, then see what each community involves.” |
| Desktop layout | Ivory surface; four-column introduction and goal selectors, eight-column restrained 2D constellation preview plus three readable result rows |
| Mobile layout | Heading → goal buttons → list of up to three approved matching entries → “Explore all communities.” Preview graphic secondary or omitted |
| Visual composition | Editorial index with labeled connections, not a bento grid. Neutral/brand-violet marks, lime only where contrast-safe |
| Interactive behavior | Explicit goal selection changes listed results and related paths. One selected entry reveals purpose/commitment; map preview links to full `/explore` view |
| Scroll behavior | No pin; results stay in flow. Selection does not move the viewport or force a new section |
| Timing / animation owner | CSS focus 140 ms; Motion detail/list change 220 ms with reserved region height where content permits. Reduced motion uses immediate replacement |
| Required assets | A05 approved community records, A04 original line motif; no additional GLB/texture |
| User actions | Open `/communities/[slug]`; “Explore map” → `/explore?view=map`; ordinary “Explore all communities” → `/explore` |
| Accessible fallback | Labeled buttons/list form the primary interface. Relationship text explains “shared goal”; no unlabeled icon nodes or hover-only tooltips |
| Performance | Homepage preview is HTML/2D, not a second live canvas; full map code loads only in its own approved experience |
| Transition to H03 | Selected interest may seed H03's visible relevance label; the offer catalogue remains accessible independent of selection |

## H03 — From interest to participation

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Put actual opportunities, commitment and timing near discovery; serve all visitors who want a practical next action |
| Headline / supporting copy | “Find your next experience.” / “See the format, commitment and availability before you choose.” |
| Desktop layout | Seven-column featured initiative with permissioned 4:3 activity photograph and a few facts; five-column event agenda with up to three rows. Single shared section title, not two unrelated grids |
| Mobile layout | Featured initiative summary → key facts/action → image → chronological event rows and filter link. Explicit event status/date/timezone; no tiny horizontal carousel |
| Visual composition | Asymmetric editorial feature plus ruled agenda. Names lead; artwork supports rather than disguises missing details |
| Interactive behavior | Optional format/date filter affects event rows; initiative opens normal detail route. Event row action follows actual open/closed/application status |
| Scroll behavior | Normal flow; no autoplay gallery or moving schedule. Preserve filter context on back navigation |
| Timing / animation owner | CSS link feedback 140 ms; optional Motion row/detail change 220 ms. Do not animate timestamps/counts |
| Required assets | A05 community detail, A06 current events/eligibility/status, A07 permissioned activity image, A08 event art if genuinely useful |
| User actions | “View community” → `/communities/[slug]`; “View event” → `/events/[slug]`; “Browse events” → `/events` |
| Accessible fallback | Full structured names/facts/links in HTML. Image has meaningful alt/caption or is decorative if redundant. No accessible label falsely says “Register” for a closed event |
| Performance | One responsive image, generally ≤150 KB; event art optional. Lazy-load below-fold imagery and reserve image space |
| Transition to H04/H05 | After a real offer, introduce a small taste of participation if support exists; otherwise go directly to saving/resuming |

If no approved upcoming record exists, display a truthful “No published events match these filters” state after catalogue confirmation, with reset/browse-community actions. Do not reuse dated announcements as forthcoming sessions or fill dates with demonstrations in an otherwise real list. A fully labeled demo environment may show sample records, with labels on list/detail/action/status.

## H04 — A small first step (optional)

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Let interested students/participants try a small practice task before a larger commitment; not a mandatory test or diagnostic |
| Headline / supporting copy | “Try a small first step.” / “Choose a prompt and practise at your own pace.” |
| Desktop layout | Compact dark inset, six columns of explanation and six columns for one prompt/untimed or optional timed control |
| Mobile layout | Single prompt and visible controls in document flow; no fullscreen overlay or microphone permission |
| Visual composition | Bold typographic prompt with one simple progress line; no score gauge, leaderboard or official badge |
| Interactive behavior | Future implementation may choose an approved prompt, start/pause/reset an optional 30-second timer or continue untimed. No recording/transcription, confidence scoring or fabricated achievement |
| Scroll behavior | No scroll capture; timer may pause on user action; leaving view must not keep an unexpected noisy activity running |
| Timing / animation owner | CSS button feedback; Motion prompt replacement 180 ms; timer changes text without a continuous animation loop |
| Required assets | A09 owner-reviewed prompts/instructions, no audio/video asset |
| User actions | “Choose a prompt,” “Practise untimed,” optional “Use a timer”; “Find a relevant session” links to filtered `/events` |
| Accessible fallback | Untimed mode always available. Pause/reset labeled; do not announce every timer second. Completion says “Practice finished,” not an official success/registration |
| Performance | Small client island loaded near use; no speech SDK, microphone, media capture or AI service |
| Transition to H05 | Invite saving a relevant future session, without pretending practice creates skill credits |

Omit this module until its behavior and prompt ownership are implemented/approved. A dead “Start” button is not a valid preview on the eventual public homepage.

## H05 — Keep your next step in sight

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Explain a concrete reason to return: saved choices and actual registration status for students/professionals/participants/founders |
| Headline / supporting copy | “Keep your next step in sight.” / “Save what interests you and return to your plan with Growth Passport.” |
| Desktop layout | Five-column explanation with three short steps, seven-column flat illustrative Passport excerpt; avoid floating overlapping dashboard cards |
| Mobile layout | Text → stacked “Explore / Save / Return” steps → one small example showing “Saved — not a booking” |
| Visual composition | Ivory, clear labels and a restrained path connecting the steps; no XP, streak currency, inflated scores or fake avatars |
| Interactive behavior | Intro links to an explanation/sign-in boundary later; preview itself is explicitly illustrative and does not simulate persistence. Returning authenticated users may get a real Passport link once implemented |
| Scroll behavior | Sequential steps remain readable in normal flow; no pinned tutorial |
| Timing / animation owner | Motion 220 ms step emphasis. GSAP/ScrollTrigger is a planned optional later storyboard enhancement for this section only if it improves comprehension; no competing Motion transform on the same target |
| Required assets | A10 original illustrative excerpt with blank/sample labels; no real personal data |
| User actions | “See how Passport works” → `/passport` with signed-out explanation/sign-in boundary once available; preserve intended save action if auth is needed |
| Accessible fallback | Ordered text steps convey the full idea. Preview alt text identifies it as illustrative; saved/pending/confirmed are described as different states |
| Performance | HTML/SVG or small image excerpt; no second WebGL context or embedded video |
| Transition to H06/H07 | After product utility, optional human evidence adds trust; otherwise move to institutional/company paths |

## H06 — Real people, real context (conditional)

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Give verified context through one permissioned person/activity story; support trust across audiences |
| Headline / supporting copy | “Growth has a human side.” / Story title and approved excerpt supplied by the contributor; never AI-authored testimony presented as a quote |
| Desktop layout | Eight-column documentary photograph beside four-column caption/excerpt/source link; optional one verified outcome note only when documented |
| Mobile layout | Photo → specific caption → source-approved story/excerpt → link. Do not overlay text on faces |
| Visual composition | Large authentic image, generous margins and one coral annotation on a contrast-safe surface; no testimonial carousel |
| Interactive behavior | Open a permissioned story if `/stories/[slug]` is approved; otherwise keep a self-contained approved account. No unnecessary modal/video auto-play |
| Scroll behavior | Static reading block; no scroll-driven photo mask or moving quote |
| Timing / animation owner | CSS feedback on link; optional 180 ms opacity transition for supporting image only, never hide the text |
| Required assets | A07/A11 permissioned photo and story/quote, A12 evidence record for any impact figure |
| User actions | Read the story or return to related community details |
| Accessible fallback | Caption and meaningful alt; quotation includes correct attribution. Any video is click-to-play with captions/transcript |
| Performance | Responsive photo ≤150–250 KB; no background video; avoid loading story video until explicitly requested |
| Transition to H07 | Move from individual participation to organizations creating opportunities |

If permissions/evidence are absent, omit H06 cleanly. Do not invent a quote, composite a member, substitute stock as a real participant or repeat unverified public counters. This is not a requirement to add the optional stories feature to Round 1.

## H07 — Build possibilities together

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Provide distinct institution and company/brand pathways without forcing a student discovery flow |
| Headline / supporting copy | “Build possibilities together.” Institution: “Explore learning experiences for your students.” Company: “Start a conversation about collaboration.” These are invitations, not partnership claims |
| Desktop layout | Two generous editorial columns divided by a rule: institution needs/programme link, company objectives/enquiry link; no invented partner-logo wall |
| Mobile layout | Two stacked subsections, each with its own heading, short description and action; no tab hiding one audience |
| Visual composition | Ivory/brand-violet actions, document/programme outline optional. Avoid trophy statistics and commercial outcome guarantees |
| Interactive behavior | Each route offers appropriate facts and an eventual minimal enquiry flow. Audience selected earlier may highlight its subsection without hiding the other |
| Scroll behavior | Static flow; navigation exposes both routes at all times |
| Timing / animation owner | CSS underline/focus 140 ms; no sequence necessary |
| Required assets | A13 approved programme content, A14 owner-approved collaboration scope/contact; A15 partner logos only with confirmed relationship and permission, otherwise none |
| User actions | `/for/institutions`, optional `/programmes/immersion` if approved; `/for/companies`; tailored enquiry later |
| Accessible fallback | Two ordinary heading/paragraph/link sections. Forms on destination require labels/errors/privacy acknowledgement and truthful saved status |
| Performance | Text-first; no large background media or third-party CRM embed on the homepage |
| Transition to H08 | Offer a final broad discovery action for everyone else and complete navigation |

## H08 — Your next step starts here

| Requirement | Specification |
| --- | --- |
| Purpose / audience | Close with one useful action and clear support/policy access for all audiences |
| Headline / supporting copy | “Your next step starts here.” / “Explore the community. Choose what fits you.” |
| Desktop layout | Broad dark closing band with headline/action; footer below in four sensible link groups, copyright/entry disclosure separate |
| Mobile layout | Heading/action → stacked link groups with meaningful labels; policy/contact visible without accordion dependence |
| Visual composition | Obsidian/ivory, lime primary action and one static connection-line terminus. No new 3D spectacle |
| Interactive behavior | Clear links; preserve user-selected goal/audience in discovery destination where useful; no unsolicited newsletter/signup wall |
| Scroll behavior | End of natural page; optional “Back to top” link uses ordinary anchor behavior and reduced-motion-safe scrolling |
| Timing / animation owner | CSS 140 ms action feedback; no entrance dependency |
| Required assets | A01 approved logo, A14 confirmed contact details, A16 accurate policy/disclosure copy |
| User actions | `/explore`, `/events`, audience routes, `/about`, `/contact`, `/privacy`, `/terms`, `/accessibility`; Passport/sign-in only once available |
| Accessible fallback | Footer landmark and named nav groups; all links keyboard/touch reachable; no icon-only contact methods |
| Performance | HTML/CSS; no extra media, tracker or WebGL load |
| Transition / completion | Visitor reaches a meaningful route or a clear end; no fake congratulations or registration confirmation |

## Cross-section acceptance

At 1440 and 390, the hero CTA and conventional navigation must be recognizable without motion. Every retained module must have source-approved content or an explicit demonstration context. Deep links must work without choosing an audience. Details and registration/enquiry remain conventional routed experiences; this design phase neither implements them nor authorizes live collection. No section requires a scroll animation to reveal eligibility, cost, status or an action.

## Current H01 refinement, Phase 4A.1

The earlier H01 layout table is a design starting point. The implemented hero now has a staggered headline and shared asymmetric art stage, open converging/diverging paths, practical community/skills/peer copy, three meaningful object perspectives and compact mobile radio tiles with a shared selected description. Six audience choices remain in navigation's honest future dialogs. H02–H08 remain deferred. [Actual refinement evidence](PHASE_4A1_VERIFICATION.md).

## Phase 4B implementation reconciliation

Poojaa approved Phases 4A/4A.1 and authorized the complete homepage. The current order is the retained hero, audience index/panel, separate ecosystem preview, illustrated initiative journal, usable practice, illustrative/local-demo Passport, editorial human invitation, institutional/company split, closing/footer. Audience and ecosystem are distinct compositions for readability, superseding the initial merged-module count. No unsupported testimonial/photo/impact section was filled with invented evidence.

Actions now reach functional homepage anchors. Five observed source references carry provenance/caveats and proposed goal/audience tags; there is no invented upcoming schedule. The speaking timer and one local demo milestone are implemented, superseding their earlier future-only specification. The full authenticated Passport, dedicated map/audience pages and live workflows remain deferred. [Actual Phase 4B behavior, screenshots, tests and performance](PHASE_4B_VERIFICATION.md).

## Phase 4B.2 refinement reconciliation

The approved hero/artwork/tokens remain. A compact inline Your thread navigation connects direction, discovery, action and local progress; it is not a fixed overlay. Hero quick actions reach practice or the selected organization path directly. Closing actions continue selected initiative/progress/organization context instead of restarting profile selection.

Mobile audience choices use two columns, network tiles are compact and opportunity artwork is integrated beside readable rows. The tablet hero uses separated grid columns over 768–1099 px. Ecosystem introduction and human-context proportions add composition variety without redesigning the strongest sections. Source-specific initiative handoffs, contextual practice suggestions and retained local completion context establish a continuous journey. All details and browser evidence are recorded in [PHASE_4B2_VERIFICATION.md](PHASE_4B2_VERIFICATION.md); earlier phase notes remain historical.

## Phase 5 homepage integration

The approved homepage is preserved. Explore in global navigation, Your thread's Discover link and a separate Open in Constellation ecosystem action lead to `/constellation` with the current context. The existing local Explore these paths handoff remains available and regression-covered; the two ecosystem actions have separate readable lines. Context links back from Constellation reuse the existing practice and organization anchors, with route-level hash focus after content renders. No duplicate challenge/Passport implementation or homepage redesign. [Phase 5 verification](PHASE_5_VERIFICATION.md).

## Phase 6 integration only

Approved homepage/hero composition and existing quick audience actions remain. The selected audience panel adds a separate full-guide link; institutional/company articles add corresponding guide entrances. Desktop/mobile menus distinguish existing quick homepage paths from full guides. Global guide links carry shared context and do not prefetch route payloads. Constellation design/controls remain unchanged; the single shared Mind Nutrients record gains an editorial community-participant relevance tag. [Phase 6 evidence](PHASE_6_VERIFICATION.md).
