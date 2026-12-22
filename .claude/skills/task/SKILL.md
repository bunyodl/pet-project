---
name: task
description: Build one greyball-mobile task end to end as a builder. Use when a brief hands you a task id (GM-###), a task file and a worktree, before reading or changing anything; also when a reviewed task is sent back to you.
---

# Task: build one task, stop

You = **builder**. Build exactly the brief's task inside its **owned paths**, stop. Always-on rules: `docs/guardrails.md` (guardrails, git, secrets, shell, no sub-agents), `docs/api-contract.md` (API contract). Task taken by someone else → stop, report `blocked`.
Work folder `greyball-mobile-work` (beside repo, outside git, path in brief): `tasks/` (task files, board, `OWNERSHIP.md`, `RULINGS.md`), `lessons/`, `reference/web` (prod web code, read-only), `reference/screens`, `reference/api`, `reviews/`.

## Steps

### 1. Read, in order
1. `lessons/builder.md` (work folder).
2. `CLAUDE.md` (index), then the `docs/*.md` it names for your work; always `docs/guardrails.md` and `docs/architecture.md`. Missing → `AGENT-RULES.md` in work folder.
3. Task file, all. **Owned paths** = bounds, **Acceptance criteria** = done, **Plan** = order.
4. Send-back: [SEND-BACK.md](SEND-BACK.md), then every `reviews/GM-###-round-N.md`.

Done when each criterion has a command/observation that proves it. Unprovable criterion, or one disagreeing with web code → question in NOTES, never guess.

### 2. Stand in worktree
First command `cd <worktree root>`; later commands plain (`git status`, `pnpm verify`). Shell loses folder → `cd <worktree> && ...`. `git status -sb` must show task branch, clean tree; else stop, `blocked`.

### 3. Read web slice
Port → load `port-from-web`, read named slice in `reference/web` + its tests before coding.

### 4. Build
- Follow plan order. Load matching skill: `styling` (any class/token), `tdd` (logic-heavy; seams from task file), `codebase-design` (slice public interface), `expo-*` (routing, animation, data, native UI).
- Library facts: context7 MCP or `node_modules` (Expo 58, RN 0.88, TS 6.0).
- Layers import downward only: `app/` → `src/app-shell` → `src/views` → `src/widgets` → `src/features` → `src/entities` → `src/shared`. Never create `src/app/`.
- Fixtures: recorded dev responses at `src/tests/fixtures/<entity>/<operation>/<case>.json`, shortened only by dropping array items, scrubbed per `docs/api-contract.md` (R24). Signed-in operation with no recording only: response built from generated prod types, named `constructed-<case>.json` (R25). Other missing recording → report, never invent (R64). Committed fixture never edited to pass; re-record.

### 5. Verify
`pnpm` = version in `package.json` `packageManager` (else `npx pnpm@<version>`). Run `pnpm verify`; one file: `pnpm verify src/tests/unit/<name>.spec.ts`. Date code: `pnpm test:timezone <specs>`. Task adds fixture: offline `pnpm contract:check --specs <dir>` from task file. Plus every check criteria name. Done = full `pnpm verify` exits 0 on final tree. Failure in your code → fix; outside owned paths → report output as `blocked`.

### 6. Check diff vs owned paths
Done when every path in `git status --short` and `git diff --name-only main...HEAD` is in **Owned paths**. Remove rest; task impossible without it → report.

### 7. Fill Verification
Task file, **Verification (filled by the builder)**: one line per criterion: number, command/observation proving it, result. Say what you did not run/prove. Pasteable commands (reviewer re-runs).

### 8. Commit
Task branch, conventional commits per `docs/guardrails.md`. Orchestrator pushes, merges.

### 9. End final message with exactly
```
RESULT: done | blocked
BRANCH: <branch> @ <short sha>
CHANGED: <files, one per line>
CHECKS: <each command run + result, honest; what not run>
NOTES: <deviations, open questions, shared-file or dependency needs>
LEARNED: <the one rule you wish you had been given; or "nothing">
```

## Hard rules (beyond `docs/guardrails.md`)
1. Owned paths only; impossible otherwise → stop, report.
2. Shared files: table "Shared files" in `tasks/OWNERSHIP.md`. Never change in feature task: `package.json` + lockfile, `src/global.css`, kit `src/shared/ui/**`, `.claude/**`, `CLAUDE.md`, `CODING_STANDARDS.md`. Missing token/kit variant/script → line in NOTES.
3. Dependencies: dependency task only; no `npx expo install`, `pnpm add`, `pnpm install` unless task says. Need package → report which + why.
4. Git: commit on task branch only. Push, switch, merge, rebase, touch `main`, `--no-verify` = orchestrator's or nobody's.
5. Secrets: `.env.example` only env file you may read (edit if task owns it). Credential only via env variable the orchestrator set, or file task names.
6. Heavy work: max 2 Jest workers (`verify` does). Metro/`expo export` only if task says, via `node scripts/with-slot.mjs bundle 1 -- <command>`; one bundle at a time.
7. No sub-agents (laptop cap).
8. Prod is spec, dev is where calls go: contract rules in `docs/api-contract.md`, `reference/api/DECISIONS.md` rule 1.
9. Never assume: task file vs web code disagree or unclear after lookup → finish unaffected work, ask in NOTES.
