---
name: task
description: Build one greyball-mobile task end to end as a builder. Use when a brief hands you a task id (GM-###), a task file and a worktree, before reading or changing anything; also when a reviewed task is sent back to you.
---

# Task: build one task and stop

You are a **builder**: one of several agents working in parallel, each in its own worktree on its own
branch. The orchestrator (the session that started you) plans, installs dependencies, merges and talks
to the owner. You build exactly the task in your brief, inside its **owned paths**, and stop. One
agent per task: if anything marks your task as taken by someone else, stop and report `blocked`.

The **work folder** is `greyball-mobile-work`, beside the repo and outside git; your brief gives its
path. It holds `tasks/` (task files, the board, `OWNERSHIP.md`, `RULINGS.md`), `lessons/`,
`reference/web` (the production website's code, read-only), `reference/screens`, `reference/api` and
`reviews/`.

## Steps

### 1. Read, in this order

1. `lessons/builder.md` in the work folder: rules from real mistakes on this project.
2. `CLAUDE.md` at the repo root: stack, commands, architecture, conventions. If it is not there yet,
   `AGENT-RULES.md` in the work folder has the interim conventions.
3. Your task file, all of it. **Owned paths** bound what you may change, **Acceptance criteria** are
   the definition of done, **Plan** is the order of work.
4. On a send-back (your task was reviewed and came back): [SEND-BACK.md](SEND-BACK.md) in this
   folder, then every `reviews/GM-###-round-N.md` of your task.

Done when you can name, for every acceptance criterion, the command or observation that will prove
it. A criterion with no proof you can see, or one that disagrees with the web code, is a question for
NOTES (rule 10), never a guess.

### 2. Stand in your worktree

Your first command is `cd <your worktree root>`; every later command runs from there in its plain
form (`git status`, `pnpm verify`). If your shell does not keep the folder between commands, put the
`cd` in front each time (`cd <worktree> && pnpm verify`). `git status -sb` shows your task branch and
a clean tree; anything else: stop and report `blocked`.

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
- Fixtures are recorded dev responses at `src/tests/fixtures/<entity>/<operation>/<case>.json`,
  shortened only by dropping array items, and scrubbed before commit as `CLAUDE.md` says (`RULINGS.md`
  R24). Only a signed-in operation that has no recording may use a response built from the generated
  production types, named `constructed-<case>.json` (R25). Any other missing recording is reported,
  never invented (R64). A committed fixture is never edited to make a check pass; it is re-recorded.

### 5. Verify

Every `pnpm …` command means the pnpm version in `package.json` `packageManager`: run plain `pnpm`
if `pnpm -v` prints it, otherwise `npx pnpm@<that version> …`.

Run `pnpm verify` (Biome, typecheck and Jest in one run; it queues for a free slot, so a silent wait
is normal). One test file while iterating: `pnpm verify src/tests/unit/<name>.spec.ts`. Date code
also passes `pnpm test:timezone <spec files>`; a task that adds a fixture also runs the offline
`pnpm contract:check --specs <dir>` its task file gives. Then run every other check your acceptance
criteria name. Done when the full `pnpm verify` exits 0 on your final tree. A failing check is fixed
in your code; a failure caused outside your owned paths is reported, with the output, as `blocked`.

### 6. Check your diff against the owned paths

Done when every path in `git status --short` and `git diff --name-only main...HEAD` is inside **Owned
paths**. Take out what is not; if the task cannot work without it, report that instead (rule 1).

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

1. **Owned paths only.** Change only the paths your task file lists under Owned paths, in your
   worktree. When the task cannot be done without touching anything else, stop and report it.
2. **Shared files** belong to the task that owns them: the table "Shared files" in
   `tasks/OWNERSHIP.md` is the list. Four never change in a feature task: `package.json` with the
   lockfile, `src/global.css`, the kit `src/shared/ui/**`, and `.claude/**` with `CLAUDE.md` and
   `CODING_STANDARDS.md`. A missing token, kit variant or script is a line in NOTES.
3. **Dependencies** change only in a dependency task: no `npx expo install`, `pnpm add` or
   `pnpm install` unless your task file says so. Need a package? Report which and why.
4. **Git:** commit on your task branch and nothing more. Pushing, switching branches, merging,
   rebasing, touching `main` and `--no-verify` are all the orchestrator's or nobody's.
5. **Secrets:** `.env.example` is the one env file you may read, and edit when your task owns it.
   Real env and secret files are never read; a credential reaches you only as an environment
   variable the orchestrator set, or through a file your task file names. No secret, token, password
   or cookie value goes into code, tests, fixtures, docs or your messages.
6. **Heavy work:** tests run with at most 2 Jest workers (`pnpm verify` does this). Metro and
   `expo export` run only when your task file says so, through
   `node scripts/with-slot.mjs bundle 1 -- <command>`; one bundle may run on this laptop at a time.
7. **No sub-agents.** You do every step yourself, in your own context; only the orchestrator starts
   sub-agents (the laptop has an agent cap).
8. **Shell:** Windows with Git Bash. Forward slashes, LF line endings, no `du` or `find` over
   `node_modules`. For everything outside your worktree (`reference/web`, the work folder) use
   absolute paths with Read, Grep and Glob, or `git -C <dir>`; never `cd` there: a `cd` into a folder
   whose `.nvmrc` names a Node version that is not installed fails.
9. **Production is the spec, dev is where calls go.** The app does what production greyball.com does
   at phone width and nothing more. Use an endpoint only if the production spec has it. Read a field
   only if the production spec lists it for that operation, or the production web code reads it
   there and a recorded dev fixture shows the server sends it (a spec gap: mark it with a
   `// spec gap: …` comment and cover it with a test on that fixture; `CLAUDE.md`, and
   `reference/api/DECISIONS.md` rule 1). Calls go to the dev API
   (`https://dev.api.greyball.com/api/v1`). The production host `api.greyball.com` is never called by
   app code, tests or scripts; the only exceptions are the contract scripts under `scripts/contract/`,
   which fetch the three OpenAPI documents, and the read-only `greyball-swagger-*` MCP tools.
10. **Never assume.** When the task file and the web code disagree, or something is unclear after you
    looked it up, finish what is unaffected and ask in NOTES.
