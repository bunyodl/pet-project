# API contract, auth and data

The prod API is the contract; the dev API is where calls go. The `greyball-api` backend belongs to another team: write no code there. An API change you need becomes a draft request (what, why, endpoints, acceptance criteria) in your report.

## Contract

- An endpoint is used only if the prod spec has it. A field is used only if the prod spec lists it for that operation, or the prod web code reads it and a recorded dev fixture shows the server sends it. Dev-only shapes stay unused. A breaking difference is reported, never worked around.
- Types are generated in `src/shared/api/generated/` and never edited by hand. Slice contracts in `entities/<noun>/api/contracts/` are built on them.
- A recording disagrees with the spec: the contract follows the recording in the safer way (nullable, defensive parse), and a named type or the fixture test says so (a one-line issue link at most). Rulings and notes: `reference/api/DECISIONS.md`, `NOTES.md`, `DIFF.md` in the work folder.
- Non-auth responses are wrapped as `{code, message, data, timestamp}`; `apiClient` returns the envelope as is. List endpoints need `limit` and `offset`. Not found is usually 422 (code 1000), not 404: use `isNotFoundError` from `@/shared/utils/handle-api-error`.

## Which API code may call

- Code, tests and scripts call only the dev API (`https://dev.api.greyball.com/api/v1`). The exceptions read OpenAPI documents only: `scripts/contract/` and the read-only `greyball-swagger-*` MCP tools (`greyball-swagger-prod` for the spec).
- Stage and prod API URLs appear only in `eas.json` and the EAS environments.
- The prod host appears elsewhere only in the contract-check-allowed files: contract scripts, generated types, the env validation that refuses it outside Production, and their tests. `src/tests/unit/contract-prod-host.spec.ts` enforces the list; additions go through the orchestrator.
- Dev is a shared database. Live tests and manual checks use only the existing dev test login. No automated sign-ups; no dev writes except what a task names.

## Auth and clients

- Sign-in is a Better Auth session cookie in secure storage.
- Every `/auth/*` route (sign-in, sign-up, sign-out, session, username check, password-reset request, update-user, change-password, linked accounts) goes through `authClient` in the session module (`src/shared/lib/session/`), without the envelope.
- Other signed-in calls use the authenticated client in `entities/user`. Signed-out calls use `src/shared/api/api-client.ts`.
- Every write carries the variant's website `Origin`, added by those three clients. Only the session module and the authenticated client send the cookie. Elsewhere never set `Cookie` or `Origin`, and never read, log or store the cookie.
- The Better Auth JSON `token` is not accepted by the API: never use, log, store or commit it. A client that lacks what a call needs is reported.

## Data and offline

- TanStack Query defaults (60 s stale, 1 retry) are set in `src/shared/utils/query-client.ts`. The persister in `src/shared/lib/offline` saves successful queries; `meta: { persist: false }` opts one out. Viewed screens render offline under the offline banner and refresh on reconnect.
- Credentials, cookies and passwords never enter the cache. Actions (picks, edits, forms, sign-in) need a connection, say so when offline, and are never queued. Sign-out clears the cache.
- Server state, query keys and error display: `CODING_STANDARDS.md` (Data and errors).

## Fixtures and specs

- Specs live in `src/tests/unit/*.spec.ts(x)` only. No network: `mockApi()` and fixtures.
- A fixture is a recorded dev response at `src/tests/fixtures/<entity>/<operation>/<case>.json`; never invented, never edited to make a test pass.
- Scrub a fixture before committing it: identifying values (e-mail, name, username, avatar URL) and every token or cookie become obvious fakes of the same shape. Dev QA records (`Predtest ...`, `QA Community ...`, `string-1`) may stay. An unscrubbed fixture stays in `main` history.
