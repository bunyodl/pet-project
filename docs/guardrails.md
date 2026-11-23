# Guardrails: how agents work here

Agents build in parallel: one task per agent, each on its own branch in its own worktree. The orchestrator (the session that started you) assigns work, installs dependencies, pushes and merges.

Task files, the board, lessons and reference material live in the work folder `greyball-mobile-work`, beside the repo and outside git; the brief gives its path.

"Report it" means: leave the thing untouched, finish what does not depend on it, and say so in the final message.

## Parallel work

- One agent per task. Work only on the task in your brief, in your worktree and branch, and change only the task file's Owned paths; anything else is reported.
- Foreign uncommitted work in your worktree, or a task marked as built by someone else: stop and report.
- Builders and reviewers never start sub-agents. The orchestrator does, logging each on the board (`tasks/README.md` in the work folder) first.

## Shared files

Change these only in the task that owns them:

- `package.json`, the lockfile, `pnpm-workspace.yaml`.
- Root config: `app.json`, `app.config.ts`, `eas.json`, `tsconfig.json`, `biome.json`, `jest.config.js`, `metro.config.js`, `lefthook.yml`, `mise.toml`.
- `scripts/**`, `.github/**`, `.claude/**`.
- `src/global.css`, `src/shared/ui/**`, `src/shared/api/**`, and the other key files in `docs/architecture.md`.
- `src/tests/jest.setup*.ts`, `src/tests/mocks/**`, `app/_layout.tsx`.
- `CLAUDE.md`, `CODING_STANDARDS.md`, `docs/`.

The ownership map is `tasks/OWNERSHIP.md`; decisions are in `tasks/RULINGS.md` (both in the work folder).

## Working rules

- **Scope**: build what the redesign specifies (`docs/redesign.md`), nothing else. No "improve" unless the task says so.
- **Simple** (owner rule): make the feature work, match the design, stop. No extra abstractions, options or defence against impossible cases, and no doc files unless the task is a doc.
- **Never assume**: the task file, the web code and the API disagree, or something is unclear after a lookup: report it.
- **Noticed, not touched**: a problem outside the task goes in the report, never in the diff.
- **Tests** (owner rule): only for main features, a couple each (the main path and the important failure). A feature is a user action or a rule with real consequences: sign-in and session, submit or edit a prediction, prediction lock, search, events hub filters, refusing actions offline.
- No tests for helpers, formatters, types, config, kit, presentational components, static pages, skeletons or demo routes. 
- A task file that asks for tests of those: skip them and say so in the final message.
- **Comments**: the keep-list only (`docs/comments.md`).

## Commits and branches

- Commits are conventional (`feat(scope): ...`, `fix(scope): ...`, `chore(scope): ...`), one logical change each, ending with `Co-Authored-By: <your model name> <noreply@anthropic.com>`.
- One long-lived branch, `main`. A task branch is `feat|fix|chore/<task-id>-<slug>`; the brief names it. Commit on your branch only: never push, merge, rebase, switch branches or touch other worktrees.
- The orchestrator opens a PR to `main` and merges it with a merge commit after the gates and an independent review.
- Once the owner declares the app ready, the web flow applies: a feature branch from `main`, a PR to `dev`, the same branch to `stage`, then `main`, each feeding its variant (`docs/environment.md`).
- The allow-list JSONs (`src/tests/unit/*-allowlist.json`, `comment-budget.json`, `comment-offenders.json`) merge through `scripts/merge-allowlist.mjs`: stricter wins, exit 1 only on a shape conflict.
- Enable it once per clone with `git config merge.allowlist.driver "node scripts/merge-allowlist.mjs %O %A %B"` and `git config merge.allowlist.name "architecture allow-lists"`; the work-folder start and ship tools already do.

## Shell

- Windows with Git Bash: forward slashes, LF line endings, never `du` or `find` over `node_modules`.
- Outside the worktree (`reference/web`, the work folder): absolute paths with Read, Grep and Glob, or `git -C <dir>`. Never `cd` there: its `.nvmrc` Node is not installed and fails.
- No sleeps and no polling loops: wait for the event (`CODING_STANDARDS.md`, Waiting).

## Secrets

- Never read, print or commit env or secrets files (`.env*`, `*.env`, token files), except `.env.example` and files your task lets you load named variables from.
- Credentials (swagger headers, the dev test login) come only as environment variables. Missing: report it; never search files, projects or context for them.
- No token, password or cookie value in code, tests, fixtures, docs, logs or messages.

## Keeping the docs current

- Only the orchestrator edits `CLAUDE.md`, `CODING_STANDARDS.md` and `docs/`; a script, path or variable change updates them in the same merge. Point to a doc by path.
- Where a rule lives: review judgement goes in `CODING_STANDARDS.md`; a machine-checkable rule goes in `biome.json`, an `architecture-*.spec.ts`, a hook or CI (a repeated mistake becomes a check first, prose last); a workflow goes in `.claude/skills/`.
- One job per markdown file, at most 120 lines and no line over 300 characters; split a file when it grows.
