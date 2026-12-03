# Low-fidelity wireframes

Phase 3 design references, 3 December 2026. **Documentation only; no Next.js screens implemented.** Grayscale text boxes establish composition and behavior, not final UI artwork. All bracketed names/photos/dates are layout slots, not invented members, events, attendance or confirmations. Section IDs match HOMEPAGE_BLUEPRINT; controls/state contracts match INTERACTION_STORYBOARD. No placeholder content is approved for real publication by appearing here.

## Reading the references

- `[Action]` means a proposed labeled button/link; `{image}` means a permission-dependent asset; dashed connections are explanatory relationships, not proof of partnership.
- Desktop reference is 1440 px, with 80 px margins and 1280 px content; twelve columns/24 px gutters. Mobile is 390 px with 20 px margins and 350 px content, conceptual four columns/16 px gutters.
- Heights/coordinates below are composition estimates only. Actual content, localization and zoom must increase height naturally. Do not translate these into fixed-height sections that clip text.
- Keyboard order follows headings/content/controls in reading order. Static/accessible alternatives are primary specifications, not an afterthought to a canvas.

## WF01 — complete desktop homepage, 1440 px

```text
0    80                       CONTENT 1280                         1360 1440
     +----------------------------------------------------------------+
     | Logo   Explore   Events   For you v   About    Find path Passport| 72
     +----------------------------------------------------------------+
     | H01  [project context]      |  Goal buttons: Confidence          |
     | Your potential.            |                Connection         |
     | Beyond limits.             |                Ideas              |
     |                            |                                    |
     | Short proposed support     |       /====\    /====\             |
     | [Explore opportunities]    |      /      ====      \            |
     | Find my path ->            |      Original matte weave          |
     |       6 columns            |          6 columns                 |
     |--------------------------------------------------------------- |
     | Optional audience: Student | Professional | Institution         |
     |                    Company | Participant  | Founder   [Reset]  |
     +----------------------------------------------------------------+ ~760
     | H02 Different goals.       |   2D relation preview (no canvas)   |
     | Connected possibilities.   |   [Community slot] -- Goal         |
     | [Confidence]               |   [Community slot] -- Goal         |
     | [Connection] [Ideas]       |   [Community slot] -- Goal         |
     |                            |   Readable result rows             |
     |       4 columns            |   [Explore all] [Explore map]      |
     +----------------------------------------------------------------+
     | H03 Find your next experience.                                 |
     | [Featured initiative slot]       | Upcoming events              |
     | {permissioned 4:3 activity photo}| [Actual date] [Event slot] -> |
     | Purpose / commitment / format    | [Actual date] [Event slot] -> |
     | [View community]                 | [Browse events]              |
     |          7 columns               |          5 columns           |
     +----------------------------------------------------------------+
     | H04 OPTIONAL  Try a small first step. | [Reviewed prompt]        |
     | Practice, not a score/credential.    | [Untimed] [Timer option] |
     +----------------------------------------------------------------+
     | H05 Keep your next step in sight. | Illustrative Passport        |
     | Explore -> Save -> Return          | [Saved item -- not booking]|
     | [See how Passport works]           | No fake counts/people      |
     |           5 columns                |           7 columns        |
     +----------------------------------------------------------------+
     | H06 CONDITIONAL {real activity photo} | Approved human story    |
     |             8 columns                | Caption / source / link |
     +----------------------------------------------------------------+
     | H07 Build possibilities together.                              |
     | For institutions              | For companies and brands       |
     | Programme / cohort needs      | Collaboration objective         |
     | [Explore programmes]          | [Start a conversation]          |
     +----------------------------------------------------------------+
     | H08 Your next step starts here.   [Explore opportunities]        |
     | Discover | For you | About/Contact | Policies                   |
     | Competition-entry disclosure; approved logo; no partner wall   |
     +----------------------------------------------------------------+
```

Composition: H01's headline is 88/90 px, both six-column regions about 628 px wide. Centerpiece approximately 628×460 px, with labels outside occluding geometry. Audience choices occupy a quiet lower strip rather than a second hero. Main CTA appears well before the first scroll. Typical section padding is 96 px; H02 ~640 px, H03 ~720 px, optional H04 ~360 px, H05 ~520 px, optional H06 ~520 px, H07/H08 ~440 px each before real-content reflow. These are art-direction checks, not a target page-length requirement.

State notes: H02 results use approved catalogue values; H03 shows a real empty/filter state if no published events exist; H04/H06 disappear if unsupported. Their omission leaves no empty navigation anchor or unexplained gap. H05 is marked illustrative until the feature exists. H07 exposes two independent destinations, not fake partner proof.

## WF02 — complete mobile homepage, 390 px

```text
0   20          CONTENT 350          370 390
    +--------------------------------+
    | Logo                    [Menu] | 64
    +--------------------------------+
    | H01 InteractUp Universe        |
    | Your potential.                |
    | Beyond limits.                 | 48/50 px H1
    | Short support, natural wrap    |
    | [Explore opportunities      ] | primary action first
    | Find my path ->                |
    |                                |
    | Static weave / goal labels     | ~180 px visual
    | [Confidence] [Connection]      |
    | [Ideas] [Enable view optional] |
    |                                |
    | Optional audience              |
    | [Student]      [Professional] |
    | [Institution]  [Company]      |
    | [Participant]  [Founder]      |
    | [All audiences / reset]        |
    +--------------------------------+ H01 ~820 total
    | H02 Different goals...         |
    | [Goal controls, wrapping]      |
    | [Community slot]               |
    | Purpose / commitment [View]    |
    | ------------------------------ |
    | [Community slot] ...           |
    | [Explore all communities]      |
    +--------------------------------+
    | H03 Find your next experience. |
    | [Featured initiative slot]     |
    | Purpose / facts / [View]       |
    | {permissioned photo}           |
    | Upcoming events                |
    | [Date/timezone] [Event slot]   |
    | Format / status / [View]       |
    | ------------------------------ |
    | [Browse events]                |
    +--------------------------------+
    | H04 OPTIONAL practice prompt   |
    | [Practise untimed]             |
    | [Timer option] [Pause/reset]   |
    +--------------------------------+
    | H05 Keep your next step...     |
    | 1 Explore / 2 Save / 3 Return |
    | Illustrative saved-item sample |
    | Saved is not a booking         |
    | [See how Passport works]       |
    +--------------------------------+
    | H06 CONDITIONAL real photo     |
    | Caption, approved story, link  |
    +--------------------------------+
    | H07 For institutions           |
    | Programme context [Explore]    |
    | ------------------------------ |
    | For companies and brands       |
    | Collaboration scope [Enquire]  |
    +--------------------------------+
    | H08 Your next step starts here.|
    | [Explore opportunities]        |
    | Footer link groups, policies,  |
    | contact and entry disclosure   |
    +--------------------------------+
```

Use 56 px section padding and 24–32 px internal grouping; CTA hit areas ≥44 px preferred. Do not force the hero into 100vh or shrink text to keep audience choices above the fold. The primary action remains above the optional art. No horizontal card rails or precision map interaction. The mobile menu is a labeled modal navigation surface with close/focus return, not a full-screen animation. 320 px and zoom reflow into one column when choices no longer fit.

## WF03 — Community Constellation, 1440 px + mobile adaptation

```text
     +----------------------------------------------------------------+
     | Conventional header; Explore is current                         |
     | Explore communities                                             |
     | [Search by name or goal......................................]  |
     | Goal v | Audience v | Format v | [Clear]   [List] [Map]           |
     +------------------------------------------+---------------------+
     | MAP/LIST REGION ~840 px                 | DETAIL ~416 px      |
     | Goal anchor                             | [Selected name]     |
     |  [Named community] -- [Named community]  | Purpose             |
     |       \ shared approved goal             | Audience/eligibility|
     |        [Named community]                | Format / commitment |
     | Goal anchor           Goal anchor       | Cost / status       |
     |                                         | Why related         |
     | [Zoom+] [Zoom-] [Reset view] if needed  | Related real events |
     | Legend: edges = shared goal tags        | [View community]    |
     |-----------------------------------------|                     |
     | Equivalent named list; selection state  | No automatic join   |
     +------------------------------------------+---------------------+
```

The map canvas region reserves ~520 px height. Named HTML controls/list are canonical; do not duplicate an interactive graph in the accessibility tree. Filters first, result selection next, panel links last in keyboard order. List/map share query and selection. Changing a filter does not move focus. A loading error keeps filters/list; no-results is a distinct state.

At 390 px: header → title → search → goal filter → “More filters” disclosure → list/map choice → full-width community rows → selected inline detail → detail link. Default list; no forced map, drawer or swipe. With opt-in map, provide explicit controls and the same list below it; only one active canvas and no scroll-wheel capture. A poster/list replaces WebGL failure with all actions intact.

## WF04 — audience landing experience: institutions, 1440 px

```text
     +----------------------------------------------------------------+
     | Header / For you: Institutions                                  |
     | Home > For institutions                                         |
     | Learning experiences for your students. | Programme facts       |
     | Purpose / cohort context / process       | [Confirmed format]   |
     | [Discuss your cohort]                    | [Eligibility / note]|
     |                 8 columns                |       4 columns      |
     +----------------------------------------------------------------+
     | Reviewed programme outline / modules | {approved activity photo}|
     | What is included / not yet confirmed | Specific caption          |
     +----------------------------------------------------------------+
     | How an enquiry works: Needs -> Review -> Tailored discussion     |
     | No invented quote, partner logos or guaranteed learning outcomes |
     +----------------------------------------------------------------+
     | Enquiry form (later functionality, narrow readable width)        |
     | [Institution] [Coordinator] [Contact] [Cohort needs]               |
     | Privacy/process notice   [Send enquiry]                           |
     | Pending / validation / receipt region reserved; real data only   |
     +----------------------------------------------------------------+
```

Primary action scrolls to a visible, conventional enquiry area or opens `/contact` with category context; do not open a sales chatbot. An approved immersion offer may link to `/programmes/immersion`. At 390 px: heading/support/action → facts → programme outline → optional image → process → single-column fields. Labels stay above inputs; persistent errors appear beside fields and in a summary. Do not claim an email was sent unless delivery actually occurs.

Other audience adaptations retain navigation but change information priority: students/professionals use goal/commitment and actual offers; founders use practical activity/eligibility; companies use collaboration objectives and enquiry; participants can enter directly at an event. Do not duplicate one generic institutional template for all six. Exact route/journey mapping is in INTERACTION_STORYBOARD.

## WF05 — Growth Passport, future account experience

```text
     +----------------------------------------------------------------+
     | Header / Passport                                               |
     | Your saved plan                           [Account / sign out]   |
     | Private to you; not an official achievement profile              |
     +--------------------------------------+-------------------------+
     | Saved opportunities                  | Your next action        |
     | [Saved item name]                    | Open an actual detail   |
     | Type / commitment / [View] [Remove]  | or continue exploring   |
     | Saved -- not a booking               | [Explore opportunities] |
     | -----------------------------------  |                         |
     | [Saved item slot]                    |                         |
     +--------------------------------------+-------------------------+
     | Applications / registrations                                     |
     | [Actual event] [Actual stored status] [Detail / allowed action]   |
     | Status legend: saved / submitted / confirmed are different        |
     +----------------------------------------------------------------+
```

Desktop uses eight/four columns for saved plan/action, then a readable status list. At 390 px: title → next action → saved rows → registration rows; no tiny dashboard tables. Empty state explains how to save, with one discovery link. Loading, backend error and no activity are distinct. Signed-out visit gives an explanation and clear sign-in boundary; private records never render anonymously. No streak currency, fake completion score, certificates, public profile or attendance claims.

This is a design reference for a deferred feature. Placeholder status cells are not actual confirmations. Only an authorized, persisted operational record may populate a real status, and demo mode must remain explicitly labeled throughout.

## WF06 — event discovery and detail transition

```text
     +----------------------------------------------------------------+
     | Header / Events is current                                       |
     | Find your next event.                                            |
     | [Search.............]  [Goal v] [Date v] [Format v] [Clear]        |
     +----------------------------------------------------------------+
     | DATE / ZONE | EVENT NAME          | FORMAT / ELIGIBILITY | ACTION |
     | [Real slot] | [Published record]  | [Verified facts]     | [View] |
     |             | One-line purpose   | Actual status        |        |
     |-------------|--------------------|----------------------|--------|
     | [Real slot] | [Published record]  | [Verified facts]     | [View] |
     +----------------------------------------------------------------+
     | Pagination / more only from actual catalogue; no fake counters    |
     +----------------------------------------------------------------+
                   View -> /events/[slug]
     +----------------------------------------------------------------+
     | Event title / context              | Date / timezone / venue     |
     | Purpose / eligibility / commitment | Actual availability         |
     | Cancellation and contact details   | [Appropriate next action]  |
     +----------------------------------------------------------------+
```

At 390 px each event becomes a full-width semantic article: date/timezone → name → purpose → format/eligibility/status → View. Filters wrap, with secondary options behind a labeled disclosure. Keep chronological order readable and show past/cancelled states explicitly. No calendar widget is required for first release; a list is faster to inspect on mobile.

The detail action may be an external application, a future pending-request flow or a closed-state explanation; it is not always “Register now.” An external click does not confirm participation. With zero approved results, show a real empty/filter state and an alternative discovery path rather than sample attendance dates.

## Review checklist and next artifact gate

Review these six screen families at the stated widths, including header visibility, first CTA, reading order, absence of fake evidence, status wording and map/list equivalence. Before implementation, approve the identity/hero, content-gated H04/H06 and permission strategy. A future high-fidelity mockup may refine proportions within these contracts; these low-fidelity references do not authorize app changes or assert usability/performance testing results.
