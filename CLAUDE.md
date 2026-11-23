# CLAUDE.md

Greyball Mobile: iOS/Android app (events, fighters, organizations, predictions, profiles). RN (Expo) over Greyball REST API (`greyball-api` repo, backend team). Built to the owner's redesign (see `docs/redesign.md`), not as a copy of greyball.com.
Agents build in parallel: one task (`GM-###`, task file) per agent, own branch, own worktree. Orchestrator (session that started you) assigns, installs deps, pushes, merges. Task files, board, lessons, reference: work folder `greyball-mobile-work` (beside repo, outside git; brief gives path). "Report it" = leave untouched, finish what does not depend on it, say so in final message.

## Stack
Expo SDK 58 (expo-router, New Arch, React Compiler) · RN 0.88 · React 19.3 · TS 6.0 strict · Uniwind + Tailwind 4 · RN Reusables (`@rn-primitives`) · TanStack Query 5 + MMKV cache (AsyncStorage in Expo Go) · React Hook Form + Zod 4 · Jest 30 (jest-expo) + RNTL · Biome 2. Node 26.13.1 exact (`.nvmrc`), pnpm 12.21.0 exact (`packageManager`).

## Commands
`pnpm -v` not 12.21.0 → `npx pnpm@12.21.0 <cmd>`. `node -v` not `v26.13.1` → report; never switch Node.
| Command | Use |
|---|---|
| `pnpm verify` | Biome check (no rewrite) + `tsc --noEmit` + Jest, queued. Before every commit. Extra args to Jest: `pnpm verify src/tests/unit/<name>.spec.ts` |
| `pnpm test:timezone` | Jest in UTC, America/Los_Angeles, America/New_York, Europe/Rome, queued. Date code: pass changed specs |
| `pnpm format` | `biome check --write .` whole tree. Own files: `pnpm exec biome check --write <paths>` |
| `pnpm lint` · `format:check` · `typecheck` · `test` | `biome lint --error-on-warnings .` · `biome check .` · `tsc --noEmit` · `jest` |
| `pnpm check` | CI: `format:check`, `lint`, `typecheck`, `test:timezone` |
| `pnpm contract:check` | Fails if: dev/prod specs differ for used operation; fixture breaks prod schema; prod host named outside allowed files. `--specs <dir>` = offline. Else fetches with env credentials; exit 2 if missing → report |
| `pnpm contract:types` | Regenerates `src/shared/api/generated/`. Orchestrator/named task only |
| `pnpm test:live` | Live suite vs dev API (`*.live.ts`). Only if task names it |
| `pnpm preview:export` · `preview:shot` | Browser preview + screenshots (`visual-check` skill) |
| `pnpm dev` | Metro. Owner tests in Expo Go on iPhone: only native modules Expo Go ships (`expo/bundledNativeModules.json`; `pnpm smoke` checks) |
| `pnpm install --frozen-lockfile` | CI/orchestrator only, unless task says |
- `verify`/`test:timezone` wait for slot (max 3 check runs; silent wait normal), Jest max 2 workers. Bare `test` and `check` skip slot: use these two.
- Never start Metro/export (`dev`, `preview:export`, `expo export`) unless task says; one bundle at a time: `node scripts/with-slot.mjs bundle 1 -- <command>`.
- Script/file/variable named here missing → foundation task (milestone 0) unmerged. Report; never create outside your task.

## Gates
- Done = `pnpm verify` passes on final tree (+ `test:timezone <date specs>`). Read `CODING_STANDARDS.md` before final verify.
- CI (`.github/workflows/ci.yml`): `pnpm check`, actionlint, gitleaks, osv-scanner per PR. Hooks (`lefthook.yml`): Biome on staged files pre-commit, typecheck pre-push.
- Never disable rule, skip hook (`--no-verify`), weaken/skip/delete failing test. Rule/test wrong → leave, report why. Orchestrator decides; exception = one path, one rule, reason in file.
- Never add/remove/upgrade dependency or `npx expo install <pkg>` (dependency task only; on build laptop it runs global pnpm, fails). Report package + why.

## Architecture: Feature-Sliced Design
Layers, top to bottom; a layer imports only from layers below it (Biome `noRestrictedImports` and `architecture.spec.ts` enforce it).
```
app/                   routes only: thin files rendering one view; (site)/ (auth)/ dev/
src/app-shell/         providers/ (one file per provider), error/
src/views/<screen>/    index.tsx wires; ui/ (screen parts, skeleton); model/ if state
src/widgets/<name>/    index.ts public API; ui/ model/ lib/; a grouping folder holds slices, each with its own index.ts
src/features/<verb-noun>/  index.ts; api/ model/ ui/ lib/ config/ types/
src/entities/<noun>/   index.ts; api/ (+ api/contracts/) model/ (query-keys.ts, hooks/, state) ui/ lib/ config/ types/
src/shared/            api/ config/ hooks/ lib/ schemas/ types/ ui/ (kit) assets/; no index files
src/tests/             unit/ (specs, architecture-*.spec.ts) helpers/ fixtures/ mocks/ live/
```
- **Never create `src/app/`**: expo-router takes it as route root, `app/` routes vanish. Providers: `src/app-shell/` (`@/app-shell/...`).
- Imports: downward only; no same-layer cross-slice import (a view never imports a view, an entity never imports an entity); a relative import never leaves its slice; other slices only through the root `index.ts` (`@/entities/event`); `index.ts` exports only what another slice imports; `shared` has no `index` files (`@/shared/utils/cn`) and imports nothing above it. `@/` = `./src/`.
- Segments exactly `api model ui lib config types`; hooks only in `model/hooks/`; `lib/` pure. Code used by one slice lives in it; `shared/` holds only what two or more slices use. Detail: `CODING_STANDARDS.md` (layout and naming), `docs/comments.md`.
- Key files: `src/shared/api/api-client.ts` · `src/shared/api/generated/` · `src/shared/config/env.ts` · `src/shared/lib/session/` cookie, `authClient`, hooks · `src/entities/user/api/authenticated-api-client.ts` · `src/shared/utils/query-client.ts` + `src/shared/lib/offline/` · `src/shared/lib/open-link.ts` opens every external link · `src/tests/mocks/mock-api.ts` · `src/global.css` tokens · `src/app-shell/providers/index.tsx`.

## Conventions
- **Format**: Biome: 4-space, single quotes, semicolons, 80 cols, LF. Biome formats code only, never Markdown or JSON. Fix all lint errors/warnings before commit.
- **TS**: `unknown` over `any`; cross-slice types in `shared/types/`. Lookups maybe undefined (`noUncheckedIndexedAccess`): handle, never assert.
- **Components**: one job and one component per file (kit families excepted). Use kit `src/shared/ui` by file (`@/shared/ui/button`). Only kit tasks add components/variants; missing → report, never write own. `cn()` merges classes. Repeated JSX maps → card/item components in `entities/{entity}/ui/`.
- **Styling**: Uniwind + tokens in `src/global.css`; no hard-coded colours. Phone width only: base classes, no `md:`+. Missing token → report. Percentage line height unitless: `leading-[140%]` → `leading-[1.4]` (RN ignores % `lineHeight`). `styling` skill.
- **Native**: safe areas; API item lists `FlashList` (short fixed list may map); images `expo-image`; pull-to-refresh on every list screen; inputs usable with keyboard open; touch targets 44 pt via `hitSlop`, not visible size.
- **Loading**: skeletons matching real size for screen content; spinners only secondary.
- **Data**: TanStack defaults (60 s stale, 1 retry) in `query-client.ts`. Persister (`src/shared/lib/offline`) saves successful queries (`meta: { persist: false }` opts out): viewed screens render offline under offline banner, refresh on reconnect. Credentials/cookies/passwords never in cache. Actions (picks, edits, forms, sign-in) need connection, say so offline, never queued. Sign-out clears cache.
- **Tests** (owner rule): only main features, a couple each (main path + important failure). Feature = user action or rule with real consequences (sign-in/session, submit/edit prediction, prediction lock, search, events hub filters, contact form, refusing actions offline). None for helpers, formatters, types, config, kit, presentational components, static pages, skeletons, demo routes; web specs for those not ported. Task file asks for them → skip, say so in final message.
- Specs: `src/tests/unit/*.spec.ts(x)` only. No network: `mockApi()` + fixtures. Fixture = recorded dev response `src/tests/fixtures/<entity>/<operation>/<case>.json`; never invented, never edited to pass.
- **Scrub fixtures before commit**: identifying values (e-mail, name, username, avatar URL), every token/cookie → obvious fakes, same shape. Dev QA records (`Predtest ...`, `QA Community ...`, `string-1`) may stay. Unscrubbed stays in `main` history.
- **Docs**: any library/tool doc → context7 MCP (or `node_modules` files) before memory; stack newer than training data.

## Environment
Three variants, one codebase, `APP_VARIANT` in `app.config.ts` (over `app.json`): Dev ("Greyball Dev", EAS `development`, dev API), Stage ("Greyball Stage", `preview`, stage API), Production ("Greyball", `production`, prod API). Only Dev built until owner declares ready.
Settings `EXPO_PUBLIC_*` in `.env.example` (committed, public Dev values), validated in `src/shared/config/env.ts`. Required: `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_WEB_ORIGIN`, `EXPO_PUBLIC_APP_VARIANT`. `EXPO_PUBLIC_DEV_ROUTES` shows `app/dev/` outside dev. `APP_VARIANT` only for `app.config.ts`. App reads `@/shared/config/env`; only `api-client.ts` reads `process.env`. Local: git-ignored `.env.local`; per-variant: `eas.json` + EAS environments; no other dotenv. `EXPO_PUBLIC_*` is public: no secrets.

## API contract
- **Prod API = contract; dev API = where calls go.** Endpoint only if prod spec has it. Field only if prod spec lists it for that operation, or prod web code reads it and recorded dev fixture shows server sends it. Dev-only shapes unused. Breaking difference → report, no workaround.
- Types generated in `src/shared/api/generated/`, never hand-edit. Slice contracts `entities/{entity}/api/contracts/` built on them. Recording disagrees with spec → contract follows recording, safer way (nullable, defensive parse), a named type or the fixture test says so (a one-line issue link at most). Rulings/notes: `reference/api/DECISIONS.md`, `NOTES.md`, `DIFF.md` (work folder).
- Non-auth responses wrapped `{code, message, data, timestamp}`; `apiClient` returns envelope as is. List endpoints need `limit` and `offset`. Not found usually 422 (code 1000), not 404: use `isNotFoundError` from `@/shared/utils/handle-api-error`.
- **Code, tests, scripts call only dev API** (`https://dev.api.greyball.com/api/v1`). Exceptions, read OpenAPI docs only: `scripts/contract/`, read-only `greyball-swagger-*` MCP (`greyball-swagger-prod` for spec). Stage/prod API URLs only in `eas.json` + EAS environments. Prod host elsewhere only in contract-check-allowed files: contract scripts, generated types, env validation refusing it outside Production, their tests. Unit test enforces list; additions = orchestrator.
- Dev = shared DB. Live tests/manual checks use only existing dev test login. No automated sign-ups; no dev writes except task-named.
- Sign-in = Better Auth session cookie in secure storage. Every `/auth/*` route (sign-in, sign-up, sign-out, session, username check, password-reset request, update-user, change-password, linked accounts; web `authClient` calls) via `authClient` in session module; no envelope. Other signed-in calls: authenticated client in `entities/user`. Signed-out: `api-client.ts`.
- Every write carries variant's website `Origin`, added by those three clients; only session module + authenticated client send cookie. Elsewhere never set `Cookie`/`Origin`; never read/log/store cookie. Better Auth JSON `token` not accepted by API: never use, log, store, commit. Client lacks what a call needs → report.

## Branch flow
One long-lived branch `main`. Task branch `feat|fix|chore/gm-###-<slug>`. Commit on it only: never push, merge, rebase, switch branches, touch other worktrees. Orchestrator opens PR to `main`, merge commit, after gates + independent review. Owner declares ready → web flow: feature branch from `main` → PR to `dev` → same branch to `stage` → `main`, each feeds its variant.
Allow-list JSONs (`src/tests/unit/*-allowlist.json`, `comment-budget.json`, `comment-offenders.json`) merge through `scripts/merge-allowlist.mjs` (stricter wins; exit 1 only on a shape conflict). Enable once per clone: `git config merge.allowlist.driver "node scripts/merge-allowlist.mjs %O %A %B"` and `git config merge.allowlist.name "architecture allow-lists"`; the work-folder start/ship tools already do.

## Guardrails
- **Parallel**: one agent per task; brief's task only, own worktree/branch; change only task file's Owned paths, else report. Foreign uncommitted work in worktree, or task marked built by someone else → stop, report. Builders/reviewers never start sub-agents; orchestrator does, logging on board (`tasks/README.md`, work folder) first.
- **Shared files** change only in owning task: `package.json`, lockfile, `pnpm-workspace.yaml`; root config (`app.json`, `app.config.ts`, `eas.json`, `tsconfig.json`, `biome.json`, `jest.config.js`, `metro.config.js`, `babel.config.js`, `lefthook.yml`, `mise.toml`); `scripts/**`, `.github/**`, `.claude/**`; `src/global.css`, `src/shared/ui/**`, `src/shared/api/**`, other Key files; `src/tests/jest.setup*.ts`, `src/tests/mocks/**`; `app/_layout.tsx`; this file, `CODING_STANDARDS.md`, `docs/`. Map: `tasks/OWNERSHIP.md`, `tasks/RULINGS.md` (work folder).
- **Scope**: what the redesign specifies (`docs/redesign.md`), nothing else. No "improve" unless task says.
- **Simple** (owner rule): make feature work, match site, stop. No extra abstractions, options, impossible-case defence, doc files unless task is a doc.
- **Never assume**: task file, web code, API disagree, or unclear after lookup → report.
- **Backend**: no code in `greyball-api`. API change needed → draft request: what, why, endpoints, acceptance criteria.
- **Commits**: conventional (`feat(scope): ...`, `fix(scope): ...`, `chore(scope): ...`), one logical change each, ending `Co-Authored-By: <your model name> <noreply@anthropic.com>`.
- **Shell**: Windows + Git Bash. Forward slashes, LF, no `du`/`find` over `node_modules`. Outside worktree (`reference/web`, work folder): absolute paths with Read/Grep/Glob or `git -C <dir>`; never `cd` there (uninstalled `.nvmrc` Node fails).
- **Secrets**: never read/print/commit env or secrets files (`.env*`, `*.env`, token files) except `.env.example` and files your task lets you load named variables from. Credentials (swagger headers, dev test login) come only as env variables; missing → report, never search files/projects/context. No token/password/cookie value in code, tests, fixtures, docs, logs, messages.

## Keeping current
Only orchestrator edits this file, `CODING_STANDARDS.md` and `docs/`; script/path/variable change updates them in same merge. Point to docs by path. Review judgement → `CODING_STANDARDS.md`; machine-checkable → `biome.json`, `architecture.spec.ts`, hook, CI (a repeated mistake becomes a check first, prose last); workflow → `.claude/skills/`.
