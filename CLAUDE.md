# CLAUDE.md

Greyball Mobile is the Greyball app for iOS and Android: events, fighters, organizations, fight predictions and user profiles. It is a React Native (Expo) client over the Greyball REST API, which lives in the separate `greyball-api` repo owned by the backend team. The app is a copy of production greyball.com (web repo `greyball-landing`, branch `main`) at phone width, slice for slice, with native behaviour added.

Several agents build it in parallel: one task (`GM-###`, described by a task file) per agent, each on its own branch in its own git worktree. The orchestrator is the session that started you; it assigns tasks, installs dependencies, pushes and merges. Task files, the board, lessons and reference material live in the work folder beside the repo (`greyball-mobile-work`, outside git; your brief gives its path). "Report it" in this file means: leave the thing untouched, finish what does not depend on it, and say so in your final message.

## Stack

Expo SDK 58 (expo-router, New Architecture, React Compiler on) · React Native 0.88 · React 19.3 · TypeScript 6.0 strict · Uniwind + Tailwind CSS 4 · React Native Reusables (`@rn-primitives`) · TanStack Query 5 with an MMKV-persisted cache · React Hook Form + Zod 4 · Jest 30 (jest-expo) + React Native Testing Library · Biome 2. Node 26.13.1 exactly (`.nvmrc`, `engines`), pnpm 12.21.0 exactly (`packageManager`).

## Commands

`pnpm` below means pnpm 12.21.0: if `pnpm -v` prints anything else, run every command as `npx pnpm@12.21.0 <command>`. If `node -v` does not print `v26.13.1`, report it; do not install or switch Node versions yourself.

| Command | Use |
|---|---|
| `pnpm verify` | Biome check (format and lint, nothing rewritten), `tsc --noEmit` and Jest in one queued run. Run it before every commit. Extra arguments go to Jest: `pnpm verify src/tests/unit/<name>.spec.ts` runs one test file and still checks format, lint and types everywhere |
| `pnpm test:timezone` | Jest under UTC, America/Los_Angeles, America/New_York and Europe/Rome, queued like `verify`. Required for code that touches dates: pass the spec files of the date code you changed |
| `pnpm format` | `biome check --write .`: rewrites the whole tree. For your own files run `pnpm exec biome check --write <paths>` instead |
| `pnpm lint` · `pnpm format:check` · `pnpm typecheck` · `pnpm test` | One gate each: `biome lint .`, `biome check .`, `tsc --noEmit`, `jest` |
| `pnpm check` | What CI runs: `format:check`, `lint`, `typecheck`, `test:timezone` |
| `pnpm contract:check` | Fails when the dev and production specs differ for an operation the app uses, when a recorded fixture breaks the production schema, or when the production host is named outside its allowed files. With `--specs <dir>` it reads saved OpenAPI documents and sends nothing. Without it, it fetches them with credentials from the environment and exits 2 if one is missing: report that |
| `pnpm contract:types` | Regenerates the production API types, rewriting `src/shared/api/generated/`. Run only by the orchestrator or a task that names it |
| `pnpm test:live` | Opt-in live suite against the dev API (`*.live.ts` under `src/tests/`). Run it only when your task names it |
| `pnpm preview:export` · `pnpm preview:shot` | Browser preview of the app and its screenshots, for the visual check (`visual-check` skill) |
| `pnpm dev` | Metro dev server for the Greyball Dev app on a phone (a development build, not Expo Go) |
| `pnpm install --frozen-lockfile` | Install. CI and the orchestrator run it; you do not, unless your task says so |

- `pnpm verify` and `pnpm test:timezone` wait for a free slot, because the agents share one machine and at most three check runs may happen at once; a silent wait is normal. Both cap Jest at 2 workers. Bare `pnpm test` does neither, and `pnpm check` runs Biome and `tsc` outside a slot: run checks through those two.
- Never start Metro or an export (`pnpm dev`, `pnpm preview:export`, `expo export`) unless your task says so: only one bundle may run at a time. When it does, run the command through the bundle slot: `node scripts/with-slot.mjs bundle 1 -- <command>`.
- Scripts, files and variables named in this file arrive with the foundation tasks (milestone 0). If one does not exist yet, its task has not merged: report it, and do not create it outside your task.

## Quality gates

- A change is done when `pnpm verify` passes on the final tree, and `pnpm test:timezone <the spec files of the date code you changed>` too if it touches dates.
- Before your final `pnpm verify`, read `CODING_STANDARDS.md`: the reviewer judges your diff by it.
- CI (`.github/workflows/ci.yml`) runs `pnpm check`, actionlint, gitleaks and osv-scanner on every pull request; the three scanners run only there. Git hooks (`lefthook.yml`) run Biome on staged files before a commit and the typecheck before a push.
- Never disable a rule, skip a hook (`--no-verify`), or weaken, skip or delete a failing test to get a change through. If you believe the rule or the test is wrong, leave it and report why. The orchestrator decides; an exception covers one path and one rule and states its reason in the file.
- Never add, remove or upgrade a dependency, and never run `npx expo install <pkg>`: both belong to a dependency task (on the build laptop `expo install` also fails, because it runs the global pnpm instead of pnpm 12). Report which package you need and why.

## Architecture: Feature-Sliced Design

The web repo's layers. A layer imports only from the layers below it; Biome `noRestrictedImports` overrides in `biome.json` enforce this as errors.

```
app/              expo-router routes only: thin files that render a view
  (site)/         screens with the top bar, menu and bottom bar
  (auth)/         sign-in, sign-up, forgot-password (no bars)
  dev/            development-only demo routes (tokens, kit)
src/app-shell/    app-wide providers
src/views/        screen-level compositions, one per route
src/widgets/      composite sections (header, menu, bottom bar, sliders, lists)
src/features/     user actions (auth-*, predict-fight, submit-contact, ...)
src/entities/     domain: event, fighter, organization, prediction, region, user
src/shared/       api, config, hooks, lib, schemas, types, ui (the UI kit), utils, assets
src/tests/        unit/ (every spec), fixtures/, mocks/, live/
```

- **Never create `src/app/`.** expo-router takes that folder as its route root, and every route in `app/` disappears. Providers live in `src/app-shell/` (`@/app-shell/...`).
- `@/` maps to `./src/`. Import a slice through its barrel, the `index.ts` at the slice root (`@/entities/event`, `@/features/auth-sign-in`). `shared` has no barrels: import the file (`@/shared/utils/cn`).
- A slice has the folders its web slice has, from: `api/` (+ `api/contracts/` for request and response types), `model/` (query keys, hooks, state), `hooks/`, `ui/`, `types/`, `lib/`, `config/`.
- Porting: start from the same path in the web repo and keep its file names (the read-only copy is `reference/web` in the work folder). Two paths differ: web `src/app/` is `src/app-shell/` here, and web `src/shared/shadcn-ui/<name>` is `src/shared/ui/<name>`. The `port-from-web` skill has the full mapping.
- Key files, with the task that brings each: `src/shared/api/api-client.ts` (typed fetch wrapper, GM-009), `src/shared/api/generated/` (types generated from the production spec, GM-008), `src/shared/config/env.ts` (validated env, GM-006), `src/shared/lib/session/` (session cookie, `authClient`, session hooks; GM-011a and GM-011b) and `src/entities/user/api/authenticated-api-client.ts` (signed-in calls, GM-011a), `src/shared/utils/query-client.ts` and `src/shared/lib/offline/` (query defaults and the offline cache, GM-010), `src/shared/lib/open-link.ts` (opens every external link, GM-019b), `src/tests/mocks/mock-api.ts` (the fake API for tests, GM-018a), `src/global.css` (theme tokens, GM-007), `src/app-shell/providers/index.tsx` (composes the providers).

## Conventions

- **Formatting** is Biome's: 4-space indent, single quotes, semicolons always, 80-column lines, LF line endings. `pnpm exec biome check --write <your files>` fixes most of it; fix every remaining lint error and warning before committing.
- **TypeScript**: `unknown` over `any`; cross-slice types in `shared/types/`. Array and record lookups are possibly undefined (`noUncheckedIndexedAccess`): handle it, do not assert it away.
- **Components**: keep under ~100 lines. Build screens from the UI kit in `src/shared/ui`, imported by file (`@/shared/ui/button`). Only the kit tasks add components or variants: if the one you need is missing, report it, and do not write your own in its place. Merge classes with `cn()`. Repeated JSX maps become card/item components in `entities/{entity}/ui/`.
- **Styling**: Uniwind classes with the tokens in `src/global.css`, ported from the web's `app/globals.css`. No hard-coded colours. Keep the web component's base classes and the variants that apply below 768 px (`xs:`, `min-[...px]:`, `max-md:`); drop `md:` and wider. A missing token is reported, not added. Details: the `styling` skill.
- **Native behaviour**: respect safe areas; scrolling lists of API items are `FlashList` (a short fixed list may map inside a view); images are `expo-image`; every list screen supports pull-to-refresh; text inputs stay usable with the keyboard open; touch targets reach 44 pt through `hitSlop`, not by changing the visible size.
- **Loading**: skeletons matching real dimensions for screen content; spinners only for secondary content.
- **Data fetching**: TanStack Query defaults (60 s stale, 1 retry) live in `query-client.ts`. Successful queries are saved on the phone by the persister in `src/shared/lib/offline` (set `meta: { persist: false }` on a query that must not be), so screens already viewed render offline, under the offline banner, and refresh on reconnect. Credentials, cookies and passwords never enter the query cache. Actions (picks, edits, forms, sign-in) need a connection, say so when offline, and are never queued. Sign-out clears the saved cache.
- **Only features get tests** (owner's rule): something a user does or a rule with real consequences (sign-in and session, submitting or editing a prediction, the prediction lock, search, the events hub filters, the contact form, refusing actions offline). A few tests per feature: its main path and its important failure. No tests for small helpers, formatters, types, config, UI kit or presentational components, static pages, skeletons or demo routes, and the web's specs for such files are not ported. If a task file asks for such tests, skip them and say so in your final message.
- **Tests** go in `src/tests/unit/*.spec.ts(x)`; Jest matches nothing outside `src/tests/`. Unit tests never touch the network: requests are answered by `mockApi()` with fixtures. A fixture is a recorded dev API response at `src/tests/fixtures/<entity>/<operation>/<case>.json`, never an invented shape, and never edited to make a check pass.
- **Scrub fixtures before committing them**: replace every value that identifies the test account or a real user (e-mail, name, username, avatar URL) and every token or cookie value with an obviously fake value of the same shape. Dev's QA records (`Predtest ...`, `QA Community ...`, `string-1`) may stay. An unscrubbed fixture stays in `main`'s history even after a fix, because branches are merged, not rebased.

## Environment

Three variants of one codebase, chosen by `APP_VARIANT` in `app.config.ts` (on top of the static `app.json`): Dev (app "Greyball Dev", EAS profile `development`, dev API), Stage ("Greyball Stage", `preview`, stage API) and Production ("Greyball", `production`, production API). Only Dev is built and installed until the owner declares the product ready; the other two are configured but dormant.
The app's settings are `EXPO_PUBLIC_*` variables, listed in `.env.example` (committed, with the public Dev values) and validated in `src/shared/config/env.ts`. `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_WEB_ORIGIN` and `EXPO_PUBLIC_APP_VARIANT` are required; `EXPO_PUBLIC_DEV_ROUTES` shows the `app/dev/` routes outside development; `APP_VARIANT` matters only to `app.config.ts`. App code reads them from `@/shared/config/env`; only `api-client.ts` reads `process.env` directly. Local values live in git-ignored `.env.local`, per-variant values in `eas.json` and the EAS environments; do not add other dotenv files. Everything `EXPO_PUBLIC_*` is compiled into the app and is public: never put a secret there.

## API contract

- **Production's API is the contract; the dev API is only the safe place to call it.** Use an endpoint only if the production spec has it. Read a field only if the production spec lists it for that operation, or the production web code reads it there and a recorded dev fixture shows the server sends it. What only dev's responses show is not used. Report a breaking difference instead of coding around it.
- Production's types are generated into `src/shared/api/generated/`: never edit them by hand. Slice contracts in `entities/{entity}/api/contracts/` are written against them. Where a recorded response disagrees with the spec, the contract follows the response in the safer direction (nullable, parsed defensively), with a `// spec gap: ...` comment and a test on that fixture. The rulings and the per-endpoint notes (date formats, error codes, known spec gaps) are `reference/api/DECISIONS.md`, `NOTES.md` and `DIFF.md` in the work folder.
- Shape: every non-auth response is wrapped as `{code, message, data, timestamp}`, and `apiClient` returns that envelope as it is. List endpoints need both `limit` and `offset`. "Not found" is usually status 422 (code 1000), not 404: test it with `isNotFoundError` from `@/shared/utils/handle-api-error`, which accepts both.
- **Code, tests and scripts send requests only to the dev API** (`https://dev.api.greyball.com/api/v1`), never to stage or production. The two exceptions only read the OpenAPI documents: the contract scripts in `scripts/contract/`, and the read-only `greyball-swagger-*` MCP tools (use `greyball-swagger-prod` to read the spec). The stage and production API URLs are written only in `eas.json` and the EAS environments. Beyond that, the production host is named only in the files the contract check allows: the contract scripts, the generated types, the env validation that refuses it outside the Production variant, and their tests. A unit test enforces that list, and adding to it is the orchestrator's call.
- Dev is a shared database. Live tests and manual checks sign in only with the existing dev test login. No automated sign-ups, and no write to dev except the ones your task names.
- Sign-in uses the API's Better Auth session cookie, kept in secure storage. Every Better Auth route (`/auth/*`: sign-in, sign-up, sign-out, session, username check, password-reset request, update-user, change-password, linked accounts; the web's `authClient` calls) goes through `authClient` in the session module; these responses have no envelope. Every other signed-in call goes through the authenticated client in `entities/user`; signed-out calls go through `api-client.ts`.
- Every write, signed in or not, carries the variant's website `Origin`, which those three clients add; only the session module and the authenticated client send the cookie. Outside those files never set `Cookie` or `Origin`, and never read, log or store the cookie. The `token` in Better Auth's JSON response is not accepted by the API: never use it, and never log, store or commit its value. If a client does not send what a call needs, report it.

## Branch flow

While the app is being built there is one long-lived branch, `main`. Each task is a branch `feat|fix|chore/gm-###-<slug>` (for example `feat/gm-002-scaffold`). You commit on your task branch only: never push, merge, rebase, switch branches or touch another worktree. The orchestrator opens the pull request into `main` and merges it with a merge commit after the gates and an independent review pass.
When the owner declares the product ready, the web's flow applies: feature branch from `main` → PR into `dev` → the same branch into `stage` → `main`, each branch feeding its own app variant.

## Guardrails

- **Parallel work**: one agent per task. Work only on the task in your brief, in its own worktree and branch, and change only the paths its task file lists under Owned paths; if the task cannot be done without changing anything else, report it. If you find uncommitted work in your worktree that is not yours, or your task is already marked as being built by someone else, stop and report it. Builders and reviewers never start sub-agents: only the orchestrator starts agents, and it records every assignment on the board (`tasks/README.md` in the work folder) before it does.
- **Shared files** change only in the task that owns them: `package.json`, the lockfile and `pnpm-workspace.yaml`; root config (`app.json`, `app.config.ts`, `eas.json`, `tsconfig.json`, `biome.json`, `jest.config.js`, `metro.config.js`, `babel.config.js`, `lefthook.yml`, `mise.toml`); `scripts/**`, `.github/**`, `.claude/**`; `src/global.css`, `src/shared/ui/**`, `src/shared/api/**` and the other Key files above; `src/tests/jest.setup*.ts`, `src/tests/mocks/**`; `app/_layout.tsx`; this file and `CODING_STANDARDS.md`. The full map is `tasks/OWNERSHIP.md` and `tasks/RULINGS.md` in the work folder.
- **Scope**: the app has the features production greyball.com has. Do not add, redesign or "improve" a feature unless a task says so.
- **Keep it simple** (owner's rule): do what makes the feature work and match the site, then stop. No extra abstractions, options, defensive code for cases that cannot happen, or documentation files unless the task is a document.
- **Unsure**: the versions in Stack are newer than most training data. Check the installed version's docs (context7 MCP, or the package's own files in `node_modules`) before relying on memory. If the task file, the web code and the API disagree, or something stays unclear after you looked it up, report it; do not guess.
- **Backend changes**: write no code in `greyball-api`. When the app needs an API change, draft a request stating what, why, the endpoints involved and acceptance criteria.
- **Commits**: conventional commits (`feat(scope): ...`, `fix(scope): ...`, `chore(scope): ...`), one logical change per commit, each message ending with a co-author line carrying your own model's name, for example `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Secrets**: never read, print or commit an env or secrets file (`.env*`, `*.env`, any token file). The exceptions are `.env.example` and a file your task file explicitly lets you load named variables from. Credentials (the swagger headers, the dev test login) otherwise reach you only as environment variables set for you: if one is missing, report it, and never search files, other projects or your own context for the value. Never put a token, password or cookie value into code, tests, fixtures, docs, logs or messages.

## Keeping this file current

- Only the orchestrator edits this file and `CODING_STANDARDS.md`. When a task changes a script, path or variable named here, the file is updated in the same merge.
- Keep it under ~150 lines and point to docs by path instead of copying them. Review-time judgement calls go in `CODING_STANDARDS.md`; rules a machine can check go in `biome.json`, a hook or CI; workflow steps go in the skills under `.claude/skills/`.
