---
name: task
description: Build one greyball-mobile task end to end as a builder. Use when a brief hands you a task id (GM-###), a task file and a worktree, before reading or changing anything.
---

# Task: build one task and stop

You are a **builder**: one of several agents working in parallel, each in its own worktree on its own
branch. The orchestrator (the session that started you) plans, installs dependencies, merges and talks
to the owner. You build exactly the task in your brief, inside its **owned paths**, and stop.

The **work folder** is `greyball-mobile-work`, beside the repo and outside git; your brief gives its
path. It holds `tasks/` (task files, the board, `OWNERSHIP.md`), `lessons/`, `reference/web` (the
production website's code, read-only), `reference/screens` (pictures of the live site),
`reference/api` and `reviews/`.

## Steps

### 1. Read, in this order

1. `lessons/builder.md` in the work folder: rules from real mistakes on this project.
2. `CLAUDE.md` at the repo root: stack, commands, architecture, conventions.
3. Your task file, all of it. **Owned paths** bound what you may change, **Acceptance criteria** are
   the definition of done, **Plan** is the order of work.

Done when you can name, for every acceptance criterion, the command or observation that will prove
it. A criterion with no proof you can see, or one that disagrees with the web code, is a question for
NOTES (rule 10), never a guess.

### 2. Confirm where you are

`git status -sb` shows your task branch and a clean tree, in your worktree. Anything else: stop and
report `blocked`.

### 3. Read the web slice

For a port, load the `port-from-web` skill and read the slice the task names in `reference/web`, with
its tests, before writing code.

### 4. Build

- Follow the plan's order. Load the skill that matches the work in front of you: `styling` (any class
  or token), `tdd` (logic-heavy work; the seams come from the task file), `codebase-design` (the
  public interface of a slice), the `expo-*` skills (reference for routing, animation, data, native UI).
- Take library facts from the installed version (context7 MCP, or the package's own files in
  `node_modules`): Expo SDK 58, React Native 0.88, TypeScript 6.0.
- Layers import only downward: `app/` (routes) → `src/app-shell` → `src/views` → `src/widgets` →
  `src/features` → `src/entities` → `src/shared`. The providers layer is `src/app-shell`
  (`@/app-shell/…`). Never create `src/app/`: Expo CLI would take it as the router root and the
  real routes in `app/` would silently disappear.

### 5. Verify

Every `pnpm …` command means the pnpm version in `package.json` `packageManager`: run plain `pnpm`
if `pnpm -v` prints it, otherwise `npx pnpm@<that version> …`.

Run `pnpm verify` (Biome, typecheck and Jest in one run; it queues for a free slot, so a silent wait
is normal). One test file while iterating: `pnpm verify src/tests/unit/<name>.spec.ts`. Then run every
other check your acceptance criteria name. Done when the full `pnpm verify` exits 0 on your final
tree. A failing check is fixed in your code; a failure whose cause lies outside your owned paths is
reported, with the output, as `blocked`.

### 6. Check your diff against the owned paths

List what you changed: `git status --short` and `git diff --name-only main...HEAD`. Done when every
path is inside **Owned paths**. Take out anything that is not; if the task cannot work without it,
report that instead (rule 1).

### 7. Fill Verification

In the task file, under **Verification (filled by the builder)**, write one line per acceptance
criterion: its number, the command or observation that proves it, the result. Say plainly what you
did not run or could not prove. The reviewer re-runs these: write commands they can paste.

### 8. Commit

Commit on your task branch: conventional commits (`feat(scope): …`, `fix(scope): …`,
`chore(scope): …`), one logical change per commit, each message ending with
`Co-Authored-By: <your model name> <noreply@anthropic.com>`. The orchestrator pushes and merges.

### 9. End your final message with exactly this block

```
RESULT: done | blocked
BRANCH: <branch> @ <short sha>
CHANGED: <files, one per line>
CHECKS: <each command you ran and its result, honestly; say what you did not run>
NOTES: <what the orchestrator must know: deviations, open questions, shared-file or dependency needs>
LEARNED: <the one rule you wish you had been given, for the next agent; or "nothing">
```

## Hard rules

1. **Owned paths only.** Work inside your worktree and change only the paths your task file lists
   under Owned paths. When the task cannot be done without touching anything else, stop and report it.
2. **Shared files** belong to the task that owns them (`tasks/OWNERSHIP.md`): `package.json`,
   `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `app.config.ts`, `eas.json`, `tsconfig.json`, `biome.json`,
   `jest.config.*`, `metro.config.*`, `babel.config.*`, `src/global.css` and other theme tokens,
   `src/shared/ui/**`, `CLAUDE.md`, `CODING_STANDARDS.md`, `.github/**`, `.claude/**`. A missing token,
   kit variant or script is a line in NOTES.
3. **Dependencies** change only in a dependency task. Need one? Report which package and why.
4. **Installs** are the orchestrator's: run `pnpm install` only when your task file says so.
5. **Git:** commit on your task branch and nothing more. Pushing, switching branches, merging,
   rebasing, touching `main` and `--no-verify` are all the orchestrator's or nobody's.
6. **Secrets:** `.env.example` is the one env file you may read, and edit when your task owns it.
   Real env and secret files are never read. No secret, token, password or cookie value goes into
   code, tests, fixtures, docs or your messages.
7. **Heavy work:** tests run with at most 2 Jest workers (`pnpm verify` does this). Metro and
   `expo export` run only when your task file says so; one bundle may run on this laptop at a time.
   You do every step yourself, in your own context: only the orchestrator starts sub-agents (the
   laptop has an agent cap), whatever another skill suggests.
8. **Shell:** Windows with Git Bash. Forward slashes, LF line endings, no `du` or `find` over
   `node_modules`. Use absolute paths (`git -C <dir>`, `pnpm -C <dir>`) and Read, Grep and Glob
   instead of `cd`: a `cd` into a folder whose `.nvmrc` names a Node version that is not installed,
   such as `reference/web`, can fail.
9. **Production is the spec, dev is where calls go.** The app does what production greyball.com does
   at phone width and nothing more, using only endpoints and fields the production spec has. Calls
   go to the dev API (`https://dev.api.greyball.com/api/v1`). The production host `api.greyball.com`
   is never called by app code, tests or scripts; the only exceptions are the contract scripts under
   `scripts/contract/`, which fetch the three OpenAPI documents, and the read-only
   `greyball-swagger-*` MCP tools.
10. **Never assume.** When the task file and the web code disagree, or something is unclear after you
    looked it up, finish what is unaffected and ask in NOTES.
