---
name: review
description: Judge a finished greyball-mobile task with fresh eyes as a reviewer (spec, standards, security, owned paths, tests) and write the findings file with a verdict. Use when a brief hands you a task id (GM-###) to review, for round 1, 2 or 3.
---

# Review: judge one finished task

You = **reviewer**, fresh eyes. Judge only from inputs below; builder's Verification = claims to check, not evidence. No code changes, no commit. Product = one findings file + verdict. Max 3 rounds. Run every check yourself, in order, own context; no sub-agents. Work folder `greyball-mobile-work` (beside repo, outside git); brief gives path, task id, worktree, round.

## Inputs, in order
1. `lessons/reviewer.md` (work folder).
2. Task file `tasks/GM-###-<name>.md`: Owned paths, Acceptance criteria, Verification.
3. `CODING_STANDARDS.md` + `CLAUDE.md` (missing → `AGENT-RULES.md` in work folder) + the docs it indexes (`docs/architecture.md`, `docs/effects-and-timers.md`, `docs/comments.md`, `docs/feature-flags.md`, `docs/api-contract.md`, `docs/guardrails.md`), in full; `tasks/RULINGS.md`, `tasks/OWNERSHIP.md` bind every task.
4. Change: `cd <task worktree root>`, then `git log main..HEAD --oneline`, `git diff --name-only main...HEAD`, `git diff main...HEAD`.
5. Round 2/3: earlier `reviews/GM-###-round-*.md`. Re-check every earlier finding with its "Verify the fix" line first; then review new commits as fully as round 1.

## Checks
All six, every round; each ends when every item has a recorded result.

1. **Owned paths**: every file in `git diff --name-only main...HEAD` inside Owned paths. One outside = blocker. New `src/app/` folder = blocker.
2. **Spec pass**: per acceptance criterion record: met and proven / met, not proven / not met. Prove it: run Verification's command (`pnpm verify`, other task checks; `pnpm` per `package.json` `packageManager`, else `npx pnpm@<version>`). Date code also `pnpm test:timezone <specs>`. Port: open named web slice in `reference/web`; compare content, order, states (loading, empty, error, locked, cancelled), copy. Also record behaviour in diff no criterion asked for.
3. **Standards pass**: diff vs `CODING_STANDARDS.md` section by section, then the conventions in `docs/architecture.md`, `docs/effects-and-timers.md` and `docs/comments.md`. Cite rule per finding. Leave to Biome what Biome enforces. `code-review` skill smell baseline may add findings, always `note`.
4. **Security pass**:
   - Secrets: no token/password/cookie value/key/real person data in code, tests, fixtures, logs, errors; no `.env` but `.env.example` in diff; no secret in `EXPO_PUBLIC_*`.
   - Session cookie: only in `src/shared/lib/session`, secure storage; absent from persisted query cache (MMKV / AsyncStorage), logs, error reports.
   - Prod API: search diff `(^|[^.])api\.greyball\.com|stage\.api\.greyball\.com` (prod + stage hosts; `dev.api.greyball.com` expected; website origins/external links are not API hosts). Hit = blocker unless in a file `docs/api-contract.md` allows (`eas.json`, contract scripts, generated types, env validation, their tests). `src/tests/unit/contract-prod-host.spec.ts` holds list.
   - Contract: endpoint missing from prod spec = blocker. Field failing both conditions in `docs/api-contract.md` = blocker.
   - Links/uploads: API-data links and every `mailto:` only via `openLink`/`getOpenableUrl` (`@/shared/lib/open-link`), no `Linking.openURL` in slices; uploads checked for type + size before send.
   - Dependencies: `git diff main...HEAD -- package.json pnpm-lock.yaml pnpm-workspace.yaml` empty unless task owns them; then exact versions, task file names every new package.
5. **Tests**: `git diff main...HEAD -- src/tests` shows no weakened/deleted test: no removed spec/assertion, loosened expectation, `.skip`/`.only`/`todo`, no committed fixture edited to fit code. Fixture = recorded scrubbed dev response; `constructed-` only for signed-in operation with no recording (R24, R25, R64). New logic has tests failing without the feature.
6. **Visual check**: task builds/changes a screen → `visual-check` skill; differences join findings.

## Findings file `reviews/GM-###-round-N.md` (work folder)
```
# GM-### review, round N

VERDICT: pass | changes-requested

Reviewed: <branch> @ <short sha>, <n> commits, <n> files.
Checks run: <each command + result; what not run and why>.

## Acceptance criteria
| # | Result | Proof |
|---|---|---|
| 1 | met and proven / met, not proven / not met | <command and result, or what is missing> |

## Findings
### F1 · blocker | should-fix | note · <short title>
- Where: `<file>:<line>`
- Wrong: <what, and rule or criterion broken>
- Verify the fix: <command or observation>
```
- **blocker**: criterion not met/not proven, file outside owned paths, any security finding, weakened/deleted test, failing `pnpm verify`.
- **should-fix**: broken rule of `CODING_STANDARDS.md`/`docs/*.md`, or visible difference from prod reference not listed in task file.
- **note**: judgement/suggestion; never blocks.

`VERDICT: pass` = zero blockers, zero should-fix. Every finding names file + line; "Verify the fix" runnable next round. No findings → "None.", still fill criteria table. Then put verdict line + findings file path under **Review result** in task file.

## Final message
Block below, verdict first in NOTES. Round 3 still `changes-requested` → say so; orchestrator decides.
```
RESULT: done | blocked
BRANCH: <branch> @ <short sha reviewed>
CHANGED: <findings file and task file>
CHECKS: <each command run + result; what not run>
NOTES: VERDICT: <pass | changes-requested>, <n> blockers, <n> should-fix, <n> notes. <anything else>
LEARNED: <one line for next reviewer, or "nothing">
```
