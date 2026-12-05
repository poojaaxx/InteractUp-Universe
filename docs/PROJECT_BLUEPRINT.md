# InteractUp Universe — product blueprint

Current implementation: Phase 8A account/backend preparation, with guest mode preserved. Supabase configuration is missing; Phase 8B live integration is blocked and not claimed. See [PHASE_8_VERIFICATION.md](PHASE_8_VERIFICATION.md) and [SUPABASE_SETUP.md](SUPABASE_SETUP.md). No Phase 9 or deployment. Earlier phase/status notes below remain historical.

Status: Phase 4B complete homepage is implemented after Poojaa's approval of the creative package and refined Confluence hero. Working homepage anchors replace availability dialogs; discovery, practice and labeled local Passport activity run without a backend. Dedicated routes, authentication, real registration/enquiry delivery and deployment remain future scope. [Current verification](PHASE_4B_VERIFICATION.md); [original-site evidence](WEBSITE_AUDIT.md).

Approved Phase 3 design: [DESIGN_DIRECTION.md](DESIGN_DIRECTION.md) and its linked system/homepage/storyboard/assets/wireframes preserve this sitemap and data-integrity contract. It merges overlapping homepage modules into eight purposeful sections, defines six optional audience choices and separates goal-level hero art from a future full discovery map. Phase 4B completes the homepage subset; the wider product plan does not authorize live data collection or imply dedicated routes and authenticated workflows exist.

## Approved planning refinements

Retain Next.js App Router, TypeScript, React, Tailwind CSS and Supabase. Use Motion for micro-interactions/component transitions and React Three Fiber/Three.js for meaningful immersive experiences. GSAP/ScrollTrigger remain planned options for cinematic scroll storytelling; evaluate Lenis during animation implementation. Defer LLM integration until the core website is complete and avoid unnecessary Round 1 admin features.

Premium, original competition-quality visuals and functional usability are joint priorities. Start with one signature 3D experience, then introduce further interactions where they provide meaningful value; there is no one-interaction limit across the site. Avoid generic gaming, cryptocurrency or space templates. Use verified InteractUp content wherever available, label demonstration data clearly and never fabricate actual registrations, partnerships, testimonials or statistics. Accessibility, mobile responsiveness and performance are core requirements.

## Product recommendation

Build a connected growth platform around one promise: help a visitor find a relevant place to participate, understand the commitment, and take a trustworthy next step. Keep **InteractUp Universe** and **Your potential. Beyond limits.** as the proposed concept and tagline, subject to brand approval.

The strongest competition story is a complete journey: choose a goal → discover a suitable community/event → register → find the saved plan and status in a Growth Passport. In demonstration mode this is explicitly a demo submission, not an actual InteractUp registration confirmation. A purposeful constellation makes relationships understandable. It should never delay access to content.

Do not build a virtual world, an open social network, or a comprehensive organization-management system for the first entry. Those products introduce moderation, data and operational requirements without strengthening the core demonstration.

## Product principles

1. Browse before sign-in; request an account only when saving or registering needs durable identity.
2. Personalization is explicit and reversible. Audience selection highlights relevant options without hiding other routes or inferring identity.
3. Plain names accompany creative names: “Growth Passport — your saved plan.”
4. Use the same opportunity data for list, constellation and recommendations.
5. Make submitted, confirmed and attended different states. Neither registration nor a button click proves attendance or achievement.
6. Show who runs an activity, what it requires and what happens next. No invented urgency or social proof.

## Proposed sitemap

All routes below are future proposals, not files to create in this phase. Route groups are implementation organization and do not appear in URLs.

| Route | Purpose / main action | Priority |
| --- | --- | --- |
| `/` | Introduce promise; choose audience; discover | Core |
| `/explore` | Filterable community list, optional constellation; select initiative | Core |
| `/communities/[slug]` | Audience, activities, commitment, cost, contact/join path | Core |
| `/events` | Upcoming / past events; filter by goal, date, format | Core |
| `/events/[slug]` | Verified detail, availability, registration | Core |
| `/navigator` | Short goal/preferences flow and explained recommendations | Core |
| `/for/students` | Student and early-career entry; relevant next steps | Core |
| `/for/institutions` | Programme overview and institutional enquiry | Core |
| `/for/companies` | Proposed collaboration options and partnership enquiry | Core |
| `/for/founders` | Entrepreneur pathway into approved activities | Core |
| `/programmes/immersion` | Institutional programme detail; request proposal | Core if content approved; otherwise defer dedicated route |
| `/about` | Mission, how participation works, approved team information | Core |
| `/contact` | Structured enquiry; clear contact alternatives | Core |
| `/sign-in`, `/auth/callback` | Email-link sign-in and safe callback/error handling | Core |
| `/passport` | Own profile, saved opportunities, registrations, next actions | Core, authenticated |
| `/privacy`, `/terms`, `/accessibility` | Accurate policies, data handling, accessibility contact | Core |
| `/stories`, `/stories/[slug]` | Permissioned community stories | Optional |
| `/resources` | Curated learning material with owner maintenance | Optional |
| `/admin` | Restricted content/registration management | Optional; use provider dashboard initially |
| `/verify/[id]` | Owner-authorized credential verification | Deferred |

Primary navigation: Explore, Events, For you (audience menu), About. Keep Find my path and Passport/sign-in as clear actions. Footer: institutions, companies, founders, contact and policies. Keep the top-level navigation compact; make every route reachable through normal links.

Use community/initiative as one canonical content entity. An event may belong to a community. A programme is a structured offer; it must not be duplicated as unrelated records across audience pages. Challenges use event details with a challenge format rather than another disconnected product.

## Audience journeys and completion definitions

| Audience / intent | Journey | Successful outcome | Recovery / trust requirement |
| --- | --- | --- | --- |
| Student finding confidence or peers | Student entry → goal selection → community detail → suitable event → sign in → register → Passport | A durable registration and visible status | Preserve intended event across sign-in; display empty/full/closed states honestly |
| Young professional with limited time | Explore → format/availability filter → compare commitment → save → register later | Saved choice survives refresh and another session | Explain recommendation reasons; allow anonymous browsing |
| College coordinator | Institutions → programme detail → cohort needs → enquiry → reference | Enquiry stored with reference and stated follow-up process | No invented quote or guaranteed response time; label estimates |
| Company/brand representative | Companies → collaboration options → relevant objective → enquiry | Stored partnership lead and next-step explanation | No unapproved partner logos, placement promises or sponsorship claims |
| Community/event participant | Direct event link → eligibility/date/timezone → register → Passport → cancel if offered | Clear registration status and return access | Distinguish pending application from confirmed seat; timezone and location explicit |
| Aspiring entrepreneur | Founder entry → goal “test an idea” → relevant community/event → save or apply | A real application/registration tied to the chosen opportunity | Do not promise funding, mentors or co-founder matching without confirmed delivery |
| Returning member | Sign-in → Passport → saved plan/upcoming registration | User can resume one actionable next step | Session expiry, no activity and deleted-event states remain understandable |

## Essential content model and editorial workflow

Each community needs an approved name/slug, summary, audience, goal tags, format, commitment, location, cost/fee note, eligibility, access method, owner/contact, source, review date and publication state. Each event adds start/end/timezone, registration window, status, capacity policy, venue/online instructions and cancellation policy. Keep private access instructions private where appropriate.

Content workflow: collect verified InteractUp sources wherever available → confirm current details with owner → mark approved or clearly labeled sample → review rights → publish → recheck availability. Do not fill gaps with plausible facts. Missing important details should block real registration. Use an explicitly marked demo environment with synthetic opportunities if real publishing authorization is unavailable. Demo labels must remain visible on details, submission feedback and Passport; persisting a demo record never creates or confirms an actual InteractUp registration.

## What makes the concept stronger

- Constellation clusters by visitor goal, with readable relationships and a focused detail panel; size must not imply unsupported popularity.
- Navigator answers “why this fits” using goal, availability and format, not opaque confidence scores. Visitors can edit inputs and see all results.
- Passport records saved intent and actual system activity. Add a personal reflection only if needed; do not generate skill ratings or official credentials.
- Give institutions and partners task-oriented pages rather than forcing everyone through a student-oriented immersive introduction.
- Establish a polished signature scene and a reliable discovery/conversion flow first. Evaluate additional immersive storytelling or programme interactions by visitor value, visual quality, accessibility and measured cost; do not impose a one-scene cap.

## Evaluation plan

Proposed task targets, not achieved results: at least four of five formative test participants can find a suitable activity without assistance; no participant mistakes a demo event for a live offer; all critical tasks work without the canvas. Record task completion, confusion points and time-to-relevant-detail without exposing personal information. With such a small sample, report observations rather than statistical claims.

## Remaining decisions and authorization

1. Architecture, scope and Phase 3 visual direction/palette/type/asset strategy are approved; review the implemented Phase 4A experience before more sections. Official-brand/media reuse still requires actual rights clearance; concept approval is not permission to imply this is the official platform.
2. Choose real owner-approved content versus explicitly labeled demo content; confirm logo/photo permissions and whether institutional programme detail is in scope.
3. Confirm deadline, team capacity, available budget and organizer rules. Estimates remain provisional until these are known.
4. Phase 4A implementation/QA and commit/push are authorized; further sections/features, account provisioning, production data, website publication and final submission remain separately scoped. Prior phases are complete and pushed.
5. LLM integration is deferred until core completion; unnecessary Round 1 admin features and official certificates remain outside the core. GSAP/ScrollTrigger remain planned animation options, Lenis awaits evaluation and further meaningful 3D interactions are permitted within approved performance/accessibility requirements.

## Phase 4B current implementation boundary

The approved hero now leads into a complete homepage: optional six-audience discovery, labeled SVG ecosystem, five source-linked initiative references with filters/details, actual optional practice, an illustrative Passport with a local timer-completion demo, honest editorial human context, organisational pathways and useful footer. Homepage navigation reaches these working sections. Source facts, proposed tags/copy, illustrative steps and local activity remain distinct. No dedicated route, live Supabase/auth, actual registration/enquiry delivery or AI API was added. Await Phase 4B visual and functional review; see [verification](PHASE_4B_VERIFICATION.md). Earlier hero-only status paragraphs are historical phase boundaries.

## Phase 5 canonical discovery route

Poojaa approved `/constellation` for the dedicated Community Constellation. It supersedes the proposed `/explore` pathname for the implemented map/directory feature; no duplicate route is introduced. Public discovery now combines one shared source-linked catalogue, explicit search/filter/selection URLs, sculptural SVG/HTML and directory parity, detail/related references and contextual homepage practice/organization actions. Existing approved homepage journeys are retained. Dedicated audience pages, authentication, live participation and deployment remain outside Phase 5. See [verification](PHASE_5_VERIFICATION.md) and [catalogue provenance](INITIATIVE_CATALOGUE.md).

## Phase 6 dedicated audience journeys

Approved 5 December 2026. Canonical routes are `/for/students`, `/for/professionals`, `/for/institutions`, `/for/companies`, `/for/communities` (shared participant ID) and `/for/founders` (retains the original sitemap convention). No duplicate entrepreneurs/participants aliases. One dynamic App Router page loads only the selected typed content record; the shared client foundation reuses Constellation matching. Six original editorial compositions support different practical decisions. No backend, full Navigator/Passport, delivery or deployment is included. [Current verification](PHASE_6_VERIFICATION.md).

Route audience is an editorial viewing context, not a saved identity. Opening a guide preserves explicit shared choices. Applying page audience or following a labeled audience discovery link explicitly changes discovery context. General return links retain saved choices. Shared goals/filters/entity, URL precedence, local activity and Back/Forward remain intact.

## Phase 7 local development product

Poojaa approved `/passport` and `/navigator` on 5 December 2026. Passport is now a complete browser-local journal for explicit actions, saved catalogue references, informed-save reflections and one editable development plan. Navigator is a deterministic planner over the existing catalogue/matching logic, not an AI chat interface. No account or service delivery is implied. Existing approved compositions remain; only navigation, save/review controls, timer integration and product entrances are added. [Verification](PHASE_7_VERIFICATION.md).

Public preference URLs remain separate from private local records. Saved plans snapshot their context; changing browsing choices preserves them and history. Replacement is explicit. Individuals receive discovery/practice/reflection/continue steps; institutions and companies receive information/preparation/decision paths with self-report labels, never student-practice requirements. Phase 8 remains unauthorized.


## Phase 8A - account and prototype participation preparation

Poojaa authorized the staged backend phase on 5 December 2026. New routes: `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`, `/account`, `/privacy` and `/participate` with distinct participation/institution/company forms. Approved pages gain only account/prototype entrances, mode disclosures and storage integration. Discovery never requires registration. No live service is configured; forms explain their unavailable status and the existing local product remains functional.

Signed-in account storage is prepared for future actions; guest originals remain separate until consented import, with a separate note-upload decision. Existing IDs win import collisions; plan/preferences replacement is explicit. Prototype requests are stored only within this competition app, not delivered to InteractUp, and never imply availability/registration/partnership/review. Account controls prepare own-request withdrawal/deletion, confirmed application-data clearing and clear login-identity deletion limitations. [Phase 8A evidence and Phase 8B blocker](PHASE_8_VERIFICATION.md). No Phase 9/deployment.
