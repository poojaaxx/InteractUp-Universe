# Phase 4B.1 visual, functional and competition-readiness audit

Reviewed 3 December 2026 (Asia/Kolkata). Application: http://127.0.0.1:3000. Audited commit: `5f66cab4dfefbf569eb7dbbbff15fe07f94292bb`.

## 1. Executive summary

**Recommendation B: perform a focused visual and functional refinement before Phase 5. Internal competition-readiness score: 66.3/100.**

The homepage has a distinctive opening, a coherent visual vocabulary and functioning local interactions. It avoids the generic gaming/crypto/space treatment. The approved Confluence sculpture, staggered typography, violet/ivory/lime palette and original SVG illustrations deserve preservation. It is a credible frontend prototype, but its usefulness and immersive narrative do not yet match the opening's ambition.

The central weaknesses are lost intent between ecosystem selection and discovery, shallow practical participation information, a very long mobile journey and a second half driven mostly by conventional section reveals. A confirmed keyboard focus regression and a 768 px artwork/text collision also need attention. Passing regression tests does not negate these findings.

This is a fresh critical assessment by the same AI assistant involved in development, using an independent review lens. It is not an external human review, user study or official judge assessment. The supplied challenge expectations and internal criteria guide judgment; an organizer-issued judging rubric and AI policy have not been independently verified. No application changes were made during this audit.

## 2. Method and evidence boundaries

Actual Chromium rendering, browser interaction, screenshots, native wheel scrolling and WebM recordings were used. All ten major sections were captured and visually inspected at desktop and 390 px. Full-page captures were also inspected across the requested responsive widths. The extra 375 px capture supplements the six required widths.

| Width | Document width | Captured page height | Observation |
| --- | ---: | ---: | --- |
| 1920 | 1920 | 10337 | Spacious, controlled desktop composition |
| 1440 | 1440 | 9905 | Strong hierarchy; repeated introduction layouts apparent |
| 1024 | 1024 | 8638 | Static sculpture; two-column content remains usable |
| 768 | 768 | 8691 | No page overflow, but hero artwork overlaps CTA support caption |
| 390 | 390 | 12760 | Clear stacking; very long sequence before practice |
| 320 | 320 | 13377 | Content fits; extra wrapping increases decision distance |
| 375, supplementary | 375 | 12917 | Consistent narrow layout |

Heights describe the fresh default-state captures, not every filtered/expanded state. Screenshot scaling alone is insufficient for small text: readable section captures were inspected separately. Browser probes and report JSON are retained with the screenshots. The official site was inspected visually and interactively without submitting forms, recording speech or contacting anyone.

## 3. Scores and calculation

These are internal qualitative scores, equally weighted; half-points express judgment, not statistical precision. The current homepage is judged as a competition experience, while planned services are clearly separated from broken implemented behavior.

| Category | /10 | Evidence and justification |
| --- | ---: | --- |
| First impression | 8 | Large staggered title and open sculpture create a memorable first frame; useful CTA is immediately available. Proposition remains broad. |
| Visual design | 7.5 | Consistent palette, rules, alignment and type hierarchy. Audience/ecosystem/discovery/collaboration reuse the same introduction composition; tablet collision reduces polish. |
| Originality | 7 | Original procedural sculpture and SVG family form a recognizable identity. Editorial portfolios and diagram layouts are familiar patterns; no claim of worldwide novelty. |
| Creativity | 7 | Growth directions meaningfully alter perspective; practice-to-local-milestone is a thoughtful connection. This idea has little influence on the remaining narrative. |
| UI/UX quality | 6.5 | Native controls, clear grouping and functioning anchors. Selected initiative intent is lost, explicit filters reset and long-page wayfinding is weak. |
| 3D experience | 7.5 | Live desktop poses, restrained pointer response, stopped idle rendering and equivalent static mode. It remains mostly an expressive selector rather than useful exploration. |
| Animation and storytelling | 5 | Restrained and readable, but most below-hero motion is small entrance translation and two path draws. Little cumulative story or emotional progression. |
| Functional interactions | 7 | Real timer, persistence, filters, disclosures and local milestone work. Entity handoff/focus defects remain; external contact is not completed service delivery. |
| Audience personalization | 6 | Six profiles alter copy, recommendations and destination. Five source references provide limited depth; company discovery can be empty. |
| Human-centric design | 5.5 | Supportive tone and untimed reflection reduce pressure. Abstract invitation supplies little concrete account of people, participation or a session. |
| Mobile experience | 6.5 | Responsive content and controls, deliberate static artwork, no horizontal overflow. Default 390 px page is about 15 viewport heights; practice starts about seven screens down. |
| Accessibility | 7 | Semantic controls, keyboard menu, reduced motion and WebGL fallback. Related-item activation loses focus; small metadata/targets merit improvement. Full assistive-technology audit outstanding. |
| Performance | 8 | Deferred scene/modules, one canvas and verified stopped idle rendering. Historical production payload is controlled; real devices, field responsiveness and Safari remain untested. |
| Brand alignment | 6 | Speaking, peer learning and enterprise/education context remain. New identity feels more like a design studio than the original community; broader activity and brand provenance need owner review. |
| Real-world usefulness | 5.5 | Visitors can practise immediately and reach published sources. Format, time commitment, current access and participation handoffs are too thin for many decisions. |
| Competition differentiation | 6 | Signature sculpture differentiates the opening. Matching, speaking practice and progression have equivalents on the original site; a distinctive second act is missing. |

Sum = **106/160**. Equal weighting: `(106 / 160) × 100 = 66.25`, rounded to **66.3/100**. This is not an award prediction or an official rubric score.

## 4. Strongest and weakest design elements

Strongest: the approved open ribbon silhouette; confident headline scale; disciplined color blocks; locally hosted typography; original voice/table/fold/window artwork; readable conventional navigation; honest archive/demo disclosures; and a real low-pressure practice interaction. The site feels visually related across sections, and it does not rely on imported models, stock testimonials or fabricated participation counts.

Weakest: too many sections repeat kicker + staggered headline + right-aligned supportive sentence; five diagram nodes are then repeated as five opportunities; the human section feels like brand copy rather than community context; and broad motivational language often replaces specific participation guidance. This is not a generic SaaS card wall overall, but the audience panel, network rectangles and repeated two-column articles can feel assembled from familiar editorial components. Consistency is strong; narrative continuity is weaker.

## 5. Section-by-section visual assessment

Each evidence name below exists under `tmp/phase-4b1/`; both desktop `section-*.png` and `mobile-section-*.png` were inspected.

| Section | Assessment | Improvement direction | Evidence suffix |
| --- | --- | --- | --- |
| Header/navigation | Small original connection mark and clear labels. Explore and Events & initiatives lead to the same area. Header scrolls away. | Clarify destination roles; add proportionate long-page wayfinding, particularly on mobile. | Full pages; `mobile-navigation.png` |
| Hero | Best composed and most memorable section; purposeful goal states. Static SVG exposes fine segment lines more than live rendering. At 768 px the lime endpoint crosses “Find a place to begin.” | Preserve approved art direction; correct tablet clearance. Optional static edge polish later. | `hero`; `issue-tablet-hero-clearance.png` |
| Audience choices | Six legible rows and violet response panel are clear. On mobile, choosing a profile consumes a long section before reaching results. | Compress the choice-to-result journey and show a specific next action near selection. | `audience`; six `audience-*.png` |
| Ecosystem | Desktop connections communicate shared editorial tags; honest legend prevents membership claims. Rectangular nodes resemble a diagram more than a living community. Mobile becomes another catalogue. | Make selected entity lead to its relevant detail; retain the accessible list. Reduce duplicated mobile discovery. | `ecosystem`; `ecosystem-*.png` |
| Opportunities | Strong featured illustration and readable supporting rows. Five references are navigable, but metadata and caveats are small and details often end at the general official homepage. | Specific verified source destinations and practical facts; retain archive/availability distinctions. | `opportunities`; filter/details captures |
| Practice | Most useful independent interaction; large timer and high-contrast CTA. Friendly prompts and untimed option are appropriate. | Surface earlier, connect its completion more clearly to the chosen journey. | `practice`; `practice-*.png` |
| Passport | Paper metaphor, selected direction and explicit local-demo label work well. Much screen area explains a future product. | Keep honest scope; shorten explanation and emphasize the one action users can actually complete. | `passport`; `passport-local-milestone.png` |
| Human context | Coral invitation changes rhythm and is visually warm. It does not explain who participates or what a real session is like. | Use permissioned stories/assets or source-verified participation processes; never invent members or outcomes. | `about` |
| Institutions/companies | Clear contrasting split; institution programme link is concrete. Company proposition remains open-ended. Mobile stacks two lengthy articles late in the page. | Route organization visitors here consistently and clarify verified offers before building forms. | `collaborate`; `issue-company-discovery.png` |
| Closing/footer | Lime typographic finale is strong; footer has useful anchors and disclosures. Closing sends visitors back to selection rather than advancing an existing choice. | Make the final action respect visitor intent; keep footer accessible without requiring a full traversal. | `closing`; `footer` |

## 6. Scroll, motion and immersion

The actual walkthrough exercises goals, all audiences, nodes, filtering, timer pause/resume/completion, reflection, Passport and page navigation. A second recording uses native wheel increments of 450 px every 800 ms across the full page. It is an inspection sequence, not a human usability study or physical-device FPS benchmark.

The short hero entrance does not block reading. Goal poses and pointer depth visibly respond; rapid selections settle. Motion panel translations are small and consistent. GSAP activates on eligible desktop, reveals section introductions and draws two connecting paths. There is no scroll hijacking or pinned content gate. Reduced-motion content remains present and usable.

Beyond the hero, motion primarily reveals content rather than explains how a direction becomes participation and progress. The paths decorate section changes without carrying an evident visitor decision. Color changes supply rhythm, but the experience reads as successive modules. A stronger second act should connect existing choices, initiative detail, practice and next action; extra particles, continuous rotation or another canvas would not solve this.

No repeated stutter or delayed-content gate was confirmed in the sampled browsing. No >50 ms long task was detected in the recorded scroll observation window; this is a limited sample, not a guarantee of smoothness. Headless recording/SwiftShader and concurrent audit work affect timing. Settled follow-up measurement is the valid idle result: 12 frames before and after 1.5 seconds. An earlier 600 ms sample was still settling after interaction and is not evidence of an idle-render defect.

## 7. Functional interaction results

| Interaction | Actual result | Value / limitation |
| --- | --- | --- |
| Desktop links, For you, mobile dialog, Escape, footer anchors | Existing regression suite and walkthrough pass; section navigation focuses its target. | Useful navigation; availability dialogs are gone. No persistent in-page index. |
| Three hero goals | Selection, URL, local preference and sculpture perspective respond. | Useful orientation/ranking, not a personalized growth assessment. |
| Six audiences | All selectable, panel and recommendations change; institutional/company panel actions reach relevant sections. | Editorial suggestions, not official eligibility. |
| URL/local preference persistence | Goal/audience persist; URL precedence and blocked storage covered by suite. | Shared preferences work; explicit discovery filter has a separate persistence defect below. |
| Five ecosystem nodes | Detail and related items update. | Editorial relationships only, not real members or partnerships. |
| Ecosystem “Explore these paths” | Startup Launchpad selection produces Ideas list headed by Mind Nutrients; no matching detail opens. | Confirmed intent mismatch H1. Institution selection can instead show only Immersion. |
| Related-node keyboard activation | Activating related Startup Launchpad removes the focused button; active element becomes BODY. | Confirmed focus regression H5. Main node controls remain usable. |
| Opportunity goal/audience filters, details/reset | Lists narrow, native details expand, empty state has recovery. Founder + Confidence correctly returns Startup Launchpad after React settles. | Functional discovery, but limited source coverage. |
| Explicit filter + reload | Ideas shows three records; reload retains `goal=ideas` but All paths becomes selected and five records return. | Confirmed M1; ranking preference is not the same thing as retained filter state. |
| Company + hero Explore | Zero references; honest recovery links appear. | Company panel route works, but generic hero CTA creates avoidable detour H3. |
| External links | Published official/immersion sources and WhatsApp hrefs inspected. Official pages accessible. | No message, application, enquiry or registration sent; recipient response/delivery unverified. |
| Prompt, start, pause, resume, reset, completion | Regression checks pass; recorded walkthrough waits through an actual 30-second exercise. | Real local self-guided timer; no microphone, recording, evaluation or speech score. |
| Reflection | Opens and accepts text; reload clears it as disclosed. | Useful private reflection, not a saved journal. |
| Passport steps and milestone | Steps change; completion unlocks local demo milestone and persists after reload. | Actual browser-local demo, not authenticated credit, certification or cross-device tracking. |
| Closing and organization actions | Anchors and external published destinations resolve as intended. | No local enquiry delivery or actual participation transaction. |
| Static mode, reduced motion, WebGL failure/context loss | Static mode removes canvas; regression fallback cases pass. | Essential information/actions remain accessible without WebGL. |

No confirmed dead internal anchor or fabricated success confirmation was found. The behavior defects above are not covered by the existing passing suite. Tests establish expected cases, not completeness.

## 8. Six audience journeys

| Visitor | Purpose and discovery | Personalization / next action | Friction and missing completion |
| --- | --- | --- | --- |
| Student seeking confidence | Speaking intent becomes clearer at Fluency/practice than in the abstract opening. Confidence priorities are relevant. | Student panel, Fluency details, practice and official source. | Practice is far down mobile; current format, commitment and joining details need confirmation. Local practice can complete; joining cannot complete here. |
| Professional seeking networking | Connect Circle and Mind Nutrients give recognizable directions. | Professional selection narrows relevant references. | Connect Circle is an archive reference; current chapters/dates/access are unverified. General source handoff requires rediscovery. |
| College administrator | Institutional label is explicit; University Immersion is the most concrete programme path. | Audience panel and institutional article reach official detailed programme page. | Homepage gives little planning detail; external programme/enquiry interface is visible, but availability, price and delivery were not validated. |
| Company seeking partnerships/talent | Collaboration is acknowledged; talent engagement specifics are absent. | Company panel reaches company section; published WhatsApp is a legitimate outbound action. | Hero Explore leads to zero results. No owner-confirmed offer, enquiry handling or talent workflow. A published contact is not a partnership. |
| Community participant | Friendly invitation and varied references convey general intent. | Community selection and goal filter help reduce choices; practice works immediately. | No verified current calendar, location/time commitment or registration. Availability caveat alone does not help choose today's activity. |
| Aspiring entrepreneur | Startup Launchpad and peer-learning ideas fit the purpose. | Founder filter is useful; Confidence + founder returns one relevant record. | Selecting Startup in the network loses entity intent at discovery. No actual collaborator matching, scheduled session or facilitated introduction here. |

All six are named and supported by some routing/copy. That is not equivalent to six complete services. Institution visitors have the strongest concrete external programme handoff; companies have the weakest generic discovery path. Actual users have not validated comprehension or conversion.

## 9. Original InteractUp comparison

The [official homepage](https://www.interactup.in/) and [Immersion programme](https://www.interactup.in/immersion.html) were rechecked on 3 December 2026 through public source inspection and actual browser rendering. Public menu navigation to Circle Matches, Speak Booth, Streak Arena, Startup Launch, Mind Nutrients, Gallery and Announcements was exercised read-only. These observations establish visible interfaces, not working backend operations or truthful/current published claims.

The original desktop homepage uses a persistent feature sidebar and a scrolling dashboard viewport. Its full-page screenshot is only 900 px high because content scrolls inside that viewport; it is not evidence that the original contains only one screen. Separate panel captures establish wider coverage. Original URLs observed include `/matchmaker`, `/booth`, `/streak`, `/startup`, `/nutrients`, `/gallery` and `/announcements`. The direct `/#startup` URL also displayed Startup Launchpad during this audit; any migrated deep link still needs a maintained source mapping and regression checks.

| Dimension | Original observed interface | Current redesign judgment |
| --- | --- | --- |
| Visual quality | Dense light dashboard, bold shadows, uppercase typography and group imagery; immersion has a separate professional editorial style. | More cohesive, spacious and distinctive sculpture/type system; less concrete human context. |
| Navigation | Persistent named feature index and centralized application directory. | Simpler public homepage anchors; less persistent wayfinding on a much longer document. |
| Discovery | More named programme/group links and direct public application/join destinations. | Clearer curated summaries and filters, but only five references and several general-homepage handoffs. |
| Accessibility | Visual density and custom multi-panel structure warrant investigation; no equivalent full accessibility audit performed. | Semantic native controls and reduced-motion/fallback coverage are evidenced. Do not claim an overall compliance win over the original. |
| Personalization | Circle Matches visibly asks profile, goal and weekly availability. | URL/local preference state is a useful implementation; matching is an evolution of an existing idea. No weekly availability input. |
| Interactivity | Speaking challenge/diagnostic interface, streak simulator and LinkedIn post builder, gallery controls, founder matching interface. | Local timer is more transparent about its limits; Passport resembles progression already present in spirit. Original service delivery was not tested. |
| Originality | Existing community/product concepts precede this redesign. | Distinctive art direction and goal perspectives; innovative synthesis of preference, discovery and local milestone rather than entirely new business features. |
| Usefulness | Published join/application links and more specific programme context are visible. | Easier calm browsing and practice, but fewer concrete participation paths. Neither site's delivery was end-to-end validated here. |
| Brand/audiences | Explicit speaking, wellbeing, founder and professional groups; photographs' rights/member authenticity not verified. | Mission remains, but broader arts/wellbeing/professional context is underrepresented; new mark/tagline need owner/organizer review. |

Visible omissions include gallery/session context, announcements, weekly availability matching, detailed wellbeing/arts groups, LinkedIn/streak tools and committee/member/admin interfaces. The application directory also names Blueprint Syndicate Partners, Weirdo Theatre Collective and MBA/non-MBA professional groups beyond this redesign's five-reference set. This is not a complete initiative census or confirmation of operation.

Do not import everything: unnecessary admin, personal rosters, certificates, stale counters, certification claims and unverified announcements should not be copied for apparent completeness. Prioritize approved programme context, source-specific access and permissioned human material. Original published statistics, dates, prices and outcomes remain unverified.

## 10. Prioritized findings

Complexity is an implementation estimate, not a commitment: **S** roughly half a developer day or less; **M** roughly half to two days; **L** several days or content/service dependencies. Retesting is required. Evidence paths are relative to `tmp/phase-4b1/`.

### Critical

No critical failure was confirmed within the tested local-homepage scope. This does not certify production security or service readiness. The absence of future authentication/registration is not a broken promise in this explicitly labeled demo.

### High priority

| ID / section | Observable evidence | Problem and visitor impact | Recommended solution | Complexity |
| --- | --- | --- | --- | --- |
| H1 Ecosystem → discovery | `issue-startup-selected.png`, `issue-startup-handoff.png`, `probe-results.json`: Startup selected; next list starts Mind Nutrients, zero open details. | Visitor's selected initiative is discarded in favor of its first goal tag. Institutional filtering can return Immersion instead. | Carry selected initiative identity; open/focus its appropriate detail, explicitly explain incompatible audience context rather than silently substituting. | M |
| H2 Mobile sequence/wayfinding | `homepage-390.png`, `mobile-section-audience.png`, probe section positions: audience 1332 px; network 1247 px; practice starts at y=5917 in 844 px viewport. | Repeated choice/catalogue material delays practical value by about seven screens. Header is far above when practice is reached. | Condense duplicate discovery, surface useful practice sooner and add proportionate section jumps; preserve readable type and content access. | L |
| H3 Company conversion | `issue-company-discovery.png`: selected companies + hero Explore returns zero records. Company audience panel separately reaches working company article. | Generic primary action contradicts the more useful audience-specific path and adds recovery work. | Respect organization audience in primary/closing CTAs, or offer its collaboration path before an empty result. | S–M |
| H4 Practical participation context | `opportunity-details.png`, `section-opportunities.png`, official panel captures. | General source links and caveats do not answer format, time commitment or how to begin. Visitors must rediscover the intended programme. | Confirm owner-approved roster/access facts and map maintained specific source destinations; distinguish current, archive and unknown. Keep honest caveats. | M + content dependency |
| H5 Ecosystem keyboard focus | `issue-related-focus.png`, `probe-results.json`: related Startup activation changes detail and active element becomes BODY. | Keyboard visitor loses place when the triggering related button disappears. | Move focus to a stable selected control/detail heading after update; announce context appropriately and add a behavioral focus regression check. | S–M |

### Medium priority

| ID / section | Evidence | Problem / impact | Recommended solution | Complexity |
| --- | --- | --- | --- | --- |
| M1 Filter state | `issue-filter-before-reload.png`, `issue-filter-after-reload.png`: same Ideas URL, three results becomes five/All paths. | A shared preference URL does not preserve the explicit results view. | Define URL state for filters separately from ranking; cover reload, sharing and Back/Forward. | M |
| M2 Narrative rhythm | `section-audience.png`, `section-ecosystem.png`, `section-opportunities.png`, `realistic-scroll.webm`. | Repeated introduction patterns and subtle reveals do little to build a memorable second act. | Connect chosen direction → concrete initiative → practice/progress → appropriate next action using existing modules; vary composition where it clarifies this story. | L |
| M3 Tablet hero clearance | `issue-tablet-hero-clearance.png`, reproduced at 768 px. | Sculpture crosses “Find a place to begin”; no horizontal overflow warning detects it. | Correct artwork/text safe area at the tablet breakpoint without changing approved hero direction; verify all three goal poses. | S–M |
| M4 Readability | Section captures and computed text samples: category labels 10 px, kickers 11 px, some metadata/disclosures 12 px. | Important context is visually subordinate and harder to read on narrow screens. | Enlarge essential status/source text and shorten/reposition repetitive caveats. Preserve truthful disclosure. | S–M |
| M5 Touch targets | `probe-results.json`: mobile related controls 342×39 px; brand 146×38 px. | Below a preferred 44 px target height; not evidence of violating the WCAG 2.2 24 px minimum. | Increase useful hit area with spacing/focus clarity. | S |
| M6 Human/brand context | `section-about.png`, `mobile-section-about.png`, original gallery/immersion captures. | Attractive invitation remains abstract and provides little professional/community credibility. | Add approved, specific session/process context; use real stories/photos only with permission. Validate new identity against owner's brand requirements. | M + rights/content dependency |

### Low priority

| ID / section | Evidence and impact | Recommended solution | Complexity |
| --- | --- | --- | --- |
| L1 Static sculpture finish | `hero-static-manual.png`, tablet/mobile hero captures show segmented edge lines; visual finesse issue, not blocked content. | Compare subtle SVG edge/shading refinements against approved live form, preserving lightweight parity. | M |
| L2 Diagram/art unity | `section-ecosystem.png` versus hero: square diagram nodes weaken sculptural continuity. | Refine line/node composition only if it improves relationships and reading, without forced 3D or more effects. | M |

Future-phase functionality is listed separately in section 13. None of these recommendations was implemented during the audit.

## 11. Five improvements ranked by competition impact

1. **Preserve intent and make next actions specific (H1/H3/H4).** The most valuable improvement is turning interest into a relevant, verified participation handoff. It strengthens usefulness, audience personalization and UX together. M plus owner input.
2. **Reduce mobile decision distance (H2).** Recompose repeated discovery and add useful wayfinding, rather than merely reducing padding or type size. This improves the experience for all six audiences. L.
3. **Repair focus/state/clearance defects (H5/M1/M3–M5).** Small, concrete fixes make the experience dependable and remove visible competition-review distractions. M as a grouped pass.
4. **Build one meaningful narrative beyond the hero (M2).** Use selected direction, a concrete opportunity and an actual small accomplishment as a continuous story; avoid adding animation for its own sake. L.
5. **Replace generic human/brand copy with verified context (M6/H4).** A specific account of a real programme/session is more persuasive than another decorative section. Permissioned material is preferable; no fabricated substitutes. M plus content/rights dependency.

These priorities do not imply a guaranteed numerical score increase. Preserve the hero, native controls, honest demo boundaries and performance discipline throughout.

## 12. Performance and accessibility evidence

Fresh checks: ESLint and strict TypeScript passed. Existing production Playwright report records **40 cases: 39 passed, one intentional mobile WebGL skip, zero unexpected or flaky results**. The report's `ok` is true; `.last-run.json` also reports passed. No production build was rerun in this audit: the same-source existing production build was used by the suite. Historical build success remains documented in [Phase 4B verification](PHASE_4B_VERIFICATION.md).

Fresh walkthrough/capture logs report zero browser page errors. Clock deprecation and SwiftShader/ReadPixels capture warnings remain known warnings; zero errors does not mean zero console messages. All seven measured document widths match viewport width. Visual inspection nevertheless found M3, demonstrating that overflow checks alone are insufficient.

Fresh WebGL checks: pointer orientation changes; settled frames remain 12 → 12 over 1.5 seconds; renderer reports 28,968 triangles including shadow rendering; manual static switch removes canvas. Native-scroll log shows the sole canvas removed offscreen. No second WebGL canvas is used by the local homepage. Reduced-motion and unavailable/context-loss fallback cases pass existing regression checks.

Historical same-commit production lab evidence, **not freshly remeasured**:

| Metric | Phase 4B recorded value |
| --- | ---: |
| Initial JavaScript response bodies | 167,338 B |
| Deferred 3D code | 246,062 B |
| Local font bodies | 53,404 B |
| Additional full-traversal deferred animation/practice code | 49,969 B |
| Median DOM/text LCP | 252 ms |
| Observed CLS | 0.00367 |
| Median scene-ready marker | 1.524 s |

Those measurements used three local, unthrottled cold-cache production Chromium/SwiftShader runs. They are not physical-device, network-throttled or field guarantees. LCP is text paint, not 3D readiness. Initial JS excludes deferred renderer; resource body totals are not complete transferred-page size. Resting render behavior was independently checked in this audit; field INP/FPS and mobile thermal/battery impact were not.

Keyboard evidence includes skip/menu/goal/filter/disclosure navigation and the newly confirmed H5 regression. Existing sampled solid text-pair contrast calculations in Phase 4B verification range from 6.23:1 upward for the recorded muted/ivory, ivory/violet, practice/network/company pairs. They are historical calculations, not a new whole-page contrast audit or WCAG certification. Small text and focus loss remain material even where contrast passes.

Additional reflow-equivalent layouts at 720×450/DPR2 and 360×225/DPR4 retain document width and visible 44×44 close controls. The 360×225 menu fits a 320×201 dialog; screenshots record practice/menu states. This is viewport simulation, **not an actual browser 200%/400% zoom test**. An exploratory CSS `zoom` experiment is not used as conformance evidence because it does not reproduce media-query reflow correctly.

Untested: physical phones/tablets, hardware-GPU perception and sustained scrolling, Safari/Firefox, full screen-reader announcements, actual browser zoom, complete WCAG audit, production security, field vitals, application/enquiry delivery and content-owner factual verification. No claims of those checks are made.

## 13. Missing functionality and prioritized roadmap

Current implemented state: frontend discovery with editorial filters; local practice; browser preference/demo milestone persistence; external programme/contact handoffs. Missing services are intentional phase boundaries, not disguised live features.

| Order | Planned area | Readiness / value / effort |
| --- | --- | --- |
| 0 | Focused homepage refinement | Resolve H1–H5 and the tablet/state/readability issues; strengthen mobile and one continuous story. Highest immediate impact, bounded scope. |
| 1 | Verified discovery content and Intelligent Growth Navigator | Confirm roster, access and routing first; improve accessible search/list/detail and deterministic editorial recommendations. A useful rules-based navigator can precede LLMs/auth. Medium effort; do not build around invented data. |
| 2 | Audience-specific pages and institution/company pathways | Start where content genuinely differs, especially organizations. Define verified programme/contact journey; avoid six nearly identical pages. Medium effort plus owner decisions. |
| 3 | Full Community Constellation | Progressive enhancement of the same verified data, with accessible list/detail parity and stable selection handoffs. A large graph over five generic references is low practical value. Prototype meaningful relationships before full investment. Medium–large effort. |
| 4 | Database integration and Supabase authentication | Introduce schemas, RLS, ownership and credential-safe configuration for actual persistence needs. Do not add login as a gate to public discovery. Large effort and security verification. |
| 5 | Complete Growth Passport | Build genuine saved directions/activity history on that foundation, with defined trustworthy milestones. Current local timer completion is not skill evidence. Large effort. |
| 6 | Event discovery/registration and enquiry workflows | Public event browsing can precede auth; durable registration/enquiry delivery requires confirmed current inventory, operational owner, capacity/status rules and error/retry handling. External verified handoffs can remain until then. Large effort plus operational dependency. |
| 7 | Production deployment and competition delivery | After approved content/rights, cross-browser/device/accessibility checks, service/security verification and submission disclosures. No deployment is authorized by this audit. |

This is a recommended order, not implementation authorization or a new mandatory feature list. The proposed next Phase 5 Constellation should follow a focused refinement gate rather than expand the current weaknesses into a larger visualization. No need for extra admin, Lenis or LLM integration now. Institutional/company enquiry ownership can be defined alongside order 2 and implemented with the appropriate service foundation later.

## 14. Review artifacts

All generated captures, JSON and temporary read-only probe scripts remain ignored and uncommitted under **`tmp/phase-4b1/`**. Links below resolve locally; ignored files will not appear in a repository clone unless separately supplied.

- [Full desktop, 1440 px](../tmp/phase-4b1/homepage-1440.png), [wide desktop, 1920 px](../tmp/phase-4b1/homepage-1920.png), [mobile, 390 px](../tmp/phase-4b1/homepage-390.png), [narrow mobile, 320 px](../tmp/phase-4b1/homepage-320.png), [tablet, 768 px](../tmp/phase-4b1/homepage-768.png), [laptop, 1024 px](../tmp/phase-4b1/homepage-1024.png).
- [Complete interactive walkthrough](../tmp/phase-4b1/homepage-walkthrough.webm), [native scroll inspection](../tmp/phase-4b1/realistic-scroll.webm).
- Section sets: `section-{hero,audience,ecosystem,opportunities,practice,passport,about,collaborate,closing,footer}.png`; matching `mobile-section-*` files provide readable mobile evidence.
- State sets: six `audience-*.png`, five `ecosystem-*.png`, `opportunity-filter-ideas.png`, `opportunity-empty.png`, `opportunity-details.png`, `practice-{ready,countdown,paused,complete}.png`, `passport-local-milestone.png`, `mobile-navigation.png`.
- [Selected Startup](../tmp/phase-4b1/issue-startup-selected.png), [handoff mismatch](../tmp/phase-4b1/issue-startup-handoff.png), [company empty result](../tmp/phase-4b1/issue-company-discovery.png), [related keyboard state](../tmp/phase-4b1/issue-related-focus.png), [filter before reload](../tmp/phase-4b1/issue-filter-before-reload.png), [filter after reload](../tmp/phase-4b1/issue-filter-after-reload.png), [tablet clearance](../tmp/phase-4b1/issue-tablet-hero-clearance.png).
- Fallback/reflow: `homepage-reduced-motion.png`, `homepage-webgl-unavailable.png`, `hero-static-manual.png`, `reflow-equivalent-{2,4}x-{menu,practice}.png`.
- Original comparison: `original-desktop-first-view.png`, `original-mobile-first-view.png`, `original-immersion-full.png`, and `original-panel-{matches,booth,streak,startup,nutrients,gallery,announcements}.png`.
- Raw observations: [layout/console](../tmp/phase-4b1/visual-review.json), [journey/focus probes](../tmp/phase-4b1/probe-results.json), [settled idle/reflow/original panels](../tmp/phase-4b1/followup-results.json), [scroll observations](../tmp/phase-4b1/scroll-observations.json), [original page inventory](../tmp/phase-4b1/original-inspection.json). Rendered Playwright report is in ignored `playwright-report/index.html`.

## 15. Decision and audit boundary

Only this audit document and `docs/AI_USAGE_LOG.md` are intended tracked changes. Application source, tests, tracked helpers, dependency manifests and approved planning documents were not changed. No dependency installation, Supabase connection, deployment, Phase 5 implementation, commit or push occurred. Git history remains at the audited Phase 4B commit. The development preview remains available at port 3000.

**B. Perform a focused visual and functional refinement before Phase 5.** Keep the approved hero and design system. Fix the evidenced journey/focus/tablet issues, reduce mobile repetition and add credible practical context before investing in a full constellation. The foundation supports refinement; the evidence does not justify a major visual reset. Stop here for Poojaa's review and approval.
