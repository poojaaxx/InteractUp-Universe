# Database schema

Reviewed 5 December 2026 (Asia/Kolkata). The owner reports executing the corrected `supabase/migrations/202612050001_account_foundation.sql` once after clean preflight. Actual authenticated RPC/CRUD tests confirm operational storage. SQL Editor metadata results reported by the owner confirm three validator booleans true, four tables with RLS enabled, and six private account RPCs deny anonymous execution while allowing authenticated execution. The transactional ownership script completed without reported errors. This applied foundation is frozen; use forward migrations for any later changes.

## Storage decision and relationships

All four tables reference `auth.users(id)` with `ON DELETE CASCADE`. Authentication owns email/password/session state; application profiles do not duplicate credentials or an editable authorization role.

| Table | Fields and purpose | Access |
| --- | --- | --- |
| `account_profiles` | User PK/FK, optional display name <=80, server creation/update dates | Own SELECT; lazily created and revision/name-checked through identity-bound RPC |
| `account_growth` | User PK/FK, monotonic revision, bounded version-1 growth JSONB, core preference JSONB, last mutation UUID, server update date | Own SELECT; no direct INSERT/UPDATE/DELETE; atomic authenticated RPC |
| `prototype_requests` | UUID, owner, client UUID, duplicate fingerprint, request kind, known optional initiative, contact name/email, organization, intention, optional message, acknowledgement, server date, stored/withdrawn status | Own SELECT/DELETE; validated/throttled creation and own withdrawal via RPC |
| `request_limits` | Owner + hourly bucket composite PK, bounded count | No client grants or policies; identity-bound creation RPC maintains counters |

Growth uses one bounded aggregate rather than independently writable event/reflection/plan tables. The existing product has at most 500 actions, 20 notes of 1,000 characters, five saved catalogue references and one active plan. Keeping related deletion, report reversal, reflection metadata, plan replacement and revision state in one transaction avoids partial multi-table synchronization. Its 250,000-byte SQL limit and current small-prototype scope are explicit. Larger histories, analytical queries, partial updates and fine-grained conflict merging will require a versioned normalized migration; this is not a general large-scale event store.

The aggregate contains unique event IDs, kinds, source dates/context, unique saved IDs/dates, note IDs/text/dates/context, one plan context and reversible step-date map. Core preferences are goal/audience/filter/selected initiative; public search/type/view still use existing URL/browser behavior and are captured in saved plans. Milestones are derived with the growth evaluator, never separately stored/unlocked by a browser flag. Clients' action dates remain self-reported/browser-clock values, not verified skill evidence. The earlier timer marker preserves `at: null` and its known provenance.

## Catalogue and validation

The existing five-entry TypeScript catalogue remains the only description/source/availability authority. No descriptions, fictional initiatives or schedules are seeded into the database. A versioned ID whitelist is in server Zod and the migration's JSON schema. A unit test compares it with the actual catalogue and supported programme types and compares generated JSON schemas with SQL literals. Changes require a new reviewed migration plus source/test update; never rewrite an applied migration.

`pg_jsonschema` validates strict objects, arrays, enums, limits and date formats in PostgreSQL. `valid_growth` additionally checks duplicate IDs, kind-to-ID correspondence, required context, null-only legacy dates, future event dates (five-minute allowance), reference-to-note integrity, allowed self-report identifiers and reflection date ordering. The server uses the same structural Zod source plus equivalent semantic refinements before invoking SQL. Direct RPC requests cannot bypass database checks. The owner-reported validator checks and actual live writes now verify extension/schema compatibility for the tested payloads.

## Operations

- `read_account_state()`: requires `auth.uid()`, lazily creates that user's empty aggregate/profile and returns only that user's state. No owner argument.
- `write_account_state(next_record,next_preferences,expected_revision,mutation_id)`: checks structure/semantics, locks only `auth.uid()`'s row, checks expected revision and updates atomically. An identical immediate retry of the last mutation returns the existing state. Stale revisions raise `40001`; the client does not overwrite the latest state automatically. Mutation IDs are not a lifetime operation ledger: a delayed retry after another operation conflicts safely.
- `write_account_profile(expected_revision,expected_name,new_name)`: locks the owner aggregate/profile, checks revision and previous name, updates only that owner and increments the shared revision. Direct profile UPDATE is revoked. Stale profile edits conflict rather than replacing newer text.
- `create_prototype_request(payload)`: authenticates, validates JSON and table constraints, serializes per owner with a transaction advisory lock, returns duplicates without another insert and enforces limits before insert. Unique `(user_id,client_id)` and `(user_id,fingerprint)` cover retry and identical-content duplicate requests. The MD5 fingerprint is only duplicate detection, not cryptographic authentication.
- Request limits: three new requests per hour and twenty across the current/prior 24-hour buckets (conservative at partial-hour edges). Identical retries do not consume quota. Per-owner counters older than 48 hours are removed on later requests; an inactive account's final counters remain until owner/operator cleanup or identity deletion. A future scheduled retention job must be configured explicitly.
- `withdraw_prototype_request(request_id)`: updates only a record belonging to `auth.uid()`, setting actual withdrawal time. No approval/review states.
- `clear_account_data(expected_revision)`: locks/checks the current user's revision; empties growth/preferences, clears display name and deletes owned requests atomically. Login identity and abuse counters remain. Guest originals/exported files/backups remain separate.

Security-definer RPCs have an empty search path, explicit schema-qualified application tables and fixed `auth.uid()` ownership. PUBLIC/anon execution is revoked; only authenticated execution is granted. Direct growth/request/limit mutations are revoked. RLS supplies own-row SELECT/profile UPDATE/request DELETE policies (profile direct UPDATE is additionally revoked) as a second boundary. No service-role key, admin flag, admin dashboard or realtime infrastructure is introduced.

Prepared transactional test: `supabase/tests/ownership.sql`, with two synthetic identities, cross-owner reads/mutations, stale-write rejection, direct-write rejection and anonymous rejection; it rolls back. The owner reports it completed without errors in SQL Editor. Actual two-account hosted REST/RPC denial checks and SSR-cookie application tests are consolidated in [testing and verification](TESTING_AND_VERIFICATION.md). Genuine signup/recovery email outcomes are owner-confirmed; no public-account delivery certification is implied.
