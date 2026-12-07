# Initiative catalogue and relationship provenance

Reviewed 5 December 2026. Runtime source of truth: `src/features/discovery/content.ts`. Homepage and `/constellation` import the same `initiatives` array. This is a curated five-reference coverage set, not an independently verified complete or active InteractUp roster.

| ID | Published reference | Source | Information status | Current availability |
| --- | --- | --- | --- | --- |
| fluency | Fluency chapters / published speaking context | [Official speaking activity](https://www.interactup.in/#booth), [announcement context](https://www.interactup.in/#announcements) | Observed published description; source link is the speaking activity, not a live chapter booking | Unverified |
| connect | Connect Circle | [Official announcement archive](https://www.interactup.in/#announcements) | May 2026 archive reference; not a current meetup | Unverified |
| nutrients | Mind Nutrients | [Official peer-learning description](https://www.interactup.in/#nutrients) | Observed description of studying/explaining topics and invitation-based access | Unverified |
| launchpad | Startup Launchpad | [Official initiative description](https://www.interactup.in/#startup) | Observed early-product/feedback context; no funding/matching delivery validated | Unverified |
| immersion | University Immersion | [Official programme](https://www.interactup.in/immersion.html) | Observed educational programme context; operational terms require confirmation | Unverified |

Each record has an ID, name/category/summary/detail, original artwork identifier, official source/review date/caveat, editorial development goals and audience relevance, a programme-type category, search keywords, participation context, verification status and explicit availability status. Source-derived fields are distinguished from project curation. Types, goals, audiences, keyword associations and recommendation order are editorial navigation aids, not official eligibility or programme classifications. No dates, fees, places, counts or seats are invented to fill unknown fields.

## Relationship contract

`initiativeRelationship(a,b)` returns the intersection of their editorial goal tags, excluding self-relationships. An undirected edge exists only when that intersection is nonempty. Positions and path bends are deterministic; they do not encode popularity, membership, activity or geography. The complete five-reference overview has seven goal-based edges. Related controls expose the same rule and explicitly name shared goals.

| Pair | Shared editorial goals |
| --- | --- |
| Fluency / Startup | Confidence |
| Fluency / Immersion | Confidence |
| Connect / Mind Nutrients | Connection |
| Connect / Immersion | Connection |
| Mind Nutrients / Startup | Ideas |
| Mind Nutrients / Immersion | Ideas, Connection |
| Startup / Immersion | Ideas, Confidence |

No Connect/Startup or Fluency/Connect relationship exists under this rule. If editorial goal assignments change, update this record and behavior checks; never add a connection to make a composition denser.

## Recommendations and participation

An explicit query/goal filter/audience/programme type determines matching records. Selected direction ranks exact goal matches first using stable catalogue order. A selected initiative outside filters remains separately visible and is not included in the matching count. No probabilistic model, behavioral profiling or LLM is used.

Company visitors have no verified company-specific catalogue record. A clearly labeled organization alternative points to the published partnership-query contact and existing company pathway; it does not invent sponsorships, hiring or programme offers. Institutional visitors can inspect the published immersion reference. Other next actions reuse the existing original speaking prompt/local milestone or an official information source. Opening a link is not a submitted or confirmed application.

The source review establishes public text/interface presence, not real-world delivery, current availability, official ownership approval, image rights, statistics or comprehensive initiative coverage. No public participant roster, photograph, testimonial or personal data is migrated. [Testing and verification](TESTING_AND_VERIFICATION.md) records actual browser and test evidence.

## Source review and editorial audience coverage

Rechecked the official homepage and immersion page on 5 December 2026. No new stable initiative was added: gallery/challenge interfaces, general claims and future-event mentions did not establish a sufficiently detailed current opportunity record. The five-reference set, seven goal-based edges, official URLs and unverified availability remain. Institution guides paraphrase the published simulation/debrief/observation/faculty-feedback cycle; this is programme context, not verified delivery or a promised curriculum. Company interests are explicitly visitor questions, not commercial offerings.

Mind Nutrients now also carries the editorial `participants` audience tag: learning and explaining topics is relevant to the general community's sharing interest. This is navigation curation, not an official eligibility/access rule or a new initiative. No goal edges change. Homepage, Constellation and audience guides consume the same amended record. Guide recommendations use the same matching/ranking functions and source caveats.
