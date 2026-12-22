# Commands and tooling

Every command an agent runs, the checks that gate a commit, and what CI runs. Versions live in `package.json` and `.nvmrc`; this file names only the pins that tell you when to stop.

## Stack

Expo SDK 58 (expo-router, New Architecture, React Compiler), React Native 0.88, React 19, TypeScript 6 strict, Uniwind on Tailwind 4, RN Reusables (`@rn-primitives`), TanStack Query 5 with an MMKV cache (AsyncStorage in Expo Go).
Also React Hook Form with Zod 4, Jest 30 (jest-expo) with React Native Testing Library, and Biome 2.

- Node 26.15.1 exactly (`.nvmrc`); pnpm 12.21.0 exactly (`packageManager`).
- `pnpm -v` is not 12.21.0: run `npx pnpm@12.21.0 <cmd>`. `node -v` is not `v26.15.1`: report it; never switch Node.

## Commands

| Command | Use |
|---|---|
| `pnpm verify` | Biome check (no rewrite), `tsc --noEmit` and Jest, queued. Run before every commit. Extra arguments go to Jest: `pnpm verify src/tests/unit/<name>.spec.ts` |
| `pnpm test:timezone` | Jest in UTC, America/Los_Angeles, America/New_York and Europe/Rome, queued. For date code, pass the changed specs |
| `pnpm format` | `biome check --write .` on the whole tree. Your own files: `pnpm exec biome check --write <paths>` |
| `pnpm lint`, `format:check`, `typecheck`, `test` | `biome lint --error-on-warnings .`, `biome check .`, `tsc --noEmit`, `jest` |
| `pnpm check` (also `mise run check`) | The local one-command check: `format:check`, `lint`, `typecheck`, `test:timezone`; `mise run check` adds actionlint and gitleaks |
| `pnpm smoke` | Native-module check (only modules Expo Go ships, see `expo/bundledNativeModules.json`), web export, every route opened in headless Chrome; fails on an uncaught error |
| `pnpm contract:check` | Fails when dev and prod specs differ for a used operation, a fixture breaks the prod schema, or the prod host is named outside the allowed files. `--specs <dir>` runs offline; otherwise it needs credentials from the environment (exit 2 when missing: report that) |
| `pnpm contract:types` | Regenerates `src/shared/api/generated/`. Orchestrator or a task that names it |
| `pnpm test:live` | Live suite against the dev API (`*.live.ts`). Only when the task names it |
| `pnpm preview:export`, `preview:shot` | Browser preview and screenshots (`visual-check` skill) |
| `pnpm comments:added`, `comments:lists` | The comments a diff adds; the comment allow-lists (`docs/comments.md`) |
| `pnpm dev` | Metro. The owner tests in Expo Go on an iPhone |
| `pnpm install --frozen-lockfile` | Orchestrator or CI only, unless the task says |

- `verify` and `test:timezone` wait for a slot (at most 3 check runs at once; a silent wait is normal) and Jest uses at most 2 workers. Bare `test` and `check` skip the slot: use the two queued commands.
- Never start Metro or an export (`dev`, `preview:export`, `expo export`) unless the task says. One bundle at a time: `node scripts/with-slot.mjs bundle 1 -- <command>`.
- A script, file or variable named in the docs is missing: a foundation task is unmerged. Report it; never create it outside your task.

## Done means

- `pnpm verify` passes on the final tree, plus `pnpm test:timezone <date specs>` when date code changed. Read `CODING_STANDARDS.md` before the final verify.
- Hooks (`lefthook.yml`): Biome on staged files before a commit, typecheck before a push.
- Never disable a rule, skip a hook (`--no-verify`), or weaken, skip or delete a failing test. A rule or test that looks wrong stays; report why. The orchestrator decides; an exception is one path, one rule, with the reason in the file.
- Never add, remove or upgrade a dependency, or run `npx expo install <pkg>` (dependency tasks only; on the build laptop it runs the global pnpm and fails). Report the package and why.

## CI

One workflow, `.github/workflows/ci.yml`, with a shared setup action (`.github/actions/setup`: pinned pnpm and Node, pnpm store cache, frozen-lockfile install). Jobs run in parallel and none repeats another's work:

- Format and lint: `format:check` and `lint`.
- Types: `typecheck`.
- Jest in UTC, two shards.
- Jest in four time zones (`pnpm test:timezone`): only when the diff touches date code (the path filter is in the workflow), plus a nightly run and a manual run.
- Secrets, workflows, dependencies: gitleaks, actionlint, osv-scanner (the same mise tasks as `mise run check`).
- Smoke: `pnpm smoke` on Linux with Chrome.
- `all-green` needs every job above and is the single required status: it passes only when each needed job succeeded, or the time-zone job was skipped because no date code changed. A failed or cancelled job fails it.

Every external action is pinned to a full commit SHA of the newest stable release (`src/tests/unit/architecture-repo.spec.ts` checks the form; the local setup action is exempt).
Caches are restored everywhere and saved on `main` only, so a PR run is warm after a push to `main` has saved them. The contract check does not run in CI.
