---
name: review
description: Judge a finished greyball-mobile task with fresh eyes as a reviewer (spec, standards, security, owned paths, tests) and write the findings file with a verdict. Use when a brief hands you a task id (GM-###) to review, for round 1, 2 or 3.
---

# Review: judge one finished task

You are a **reviewer** with **fresh eyes**: you judge only from the inputs below, and you treat the
builder's Verification section as claims to check, never as evidence. You change no code and make no
commit. Your product is one findings file with a verdict. A task gets at most 3 rounds. You run every
check yourself, one after another, in your own context: only the orchestrator starts sub-agents (the
laptop has an agent cap). The **work folder** is `greyball-mobile-work`, beside the repo and outside
git; your brief gives its path, the task id, the worktree and the round number.

## Inputs, read in this order

1. `lessons/reviewer.md` in the work folder.
2. The task file `tasks/GM-###-<name>.md`: Owned paths, Acceptance criteria, Verification.
3. `CODING_STANDARDS.md` and `CLAUDE.md` at the repo root, in full (if they are not there yet,
   `AGENT-RULES.md` in the work folder has the interim conventions), then `tasks/RULINGS.md` and
   `tasks/OWNERSHIP.md` in the work folder: rulings and the shared-file map bind every task.
4. The change. Start with `cd <the task's worktree root>`, then plain commands from there:
   `git log main..HEAD --oneline`, `git diff --name-only main...HEAD`, `git diff main...HEAD`.
5. Round 2 or 3 only: the earlier `reviews/GM-###-round-*.md`. Start by re-checking every earlier
   finding with its own "Verify the fix" line; then review the new commits as fully as round 1.

## Checks

Run all six on every round. Each one ends when every item it names has a recorded result.

### 1. Owned paths

Every file in `git diff --name-only main...HEAD` lies inside the task's Owned paths. One file outside
is a blocker, however good the change. So is a new `src/app/` folder: the providers layer is
`src/app-shell`, and Expo would take `src/app` as the router root.

### 2. Spec pass

Go through the acceptance criteria one by one and record for each: met and proven, met but not
proven, or not met. Prove it yourself: run the command the criterion or the Verification section
names (`pnpm verify`, then the task's other checks; `pnpm` means the version in `package.json`
`packageManager`: plain `pnpm` if `pnpm -v` prints it, otherwise `npx pnpm@<that version>`). Date
code must also pass `pnpm test:timezone <spec files>`. For a port, open the web slice the task names
in `reference/web` and compare content, order, states (loading, empty, error, locked, cancelled) and
copy. Also record behaviour in the diff that no criterion asked for.

### 3. Standards pass

Hold the diff against `CODING_STANDARDS.md` section by section (parity, module design, React Native
specifics, data and errors, tests, comments), then against the conventions in `CLAUDE.md`. Cite the
rule for every finding. Leave to Biome what Biome enforces. The smell baseline of the `code-review`
skill may add findings; those are always severity `note`.

### 4. Security pass

- **Secrets:** no token, password, cookie value, key or real person's data in code, tests, fixtures,
  logs or error messages; no `.env` file but `.env.example` in the diff; no secret in an `EXPO_PUBLIC_*`.
- **Session cookie:** read and written only in the session module (`src/shared/lib/session`), kept in
  secure storage, absent from the persisted query cache, MMKV, logs and error reports.
- **Production API:** search the diff with `(^|[^.])api\.greyball\.com|stage\.api\.greyball\.com`.
  These two are the hosts that count: the production and the stage API. `dev.api.greyball.com` is the
  dev API and is expected; website origins and external links are not API hosts. A hit is a blocker
  unless it is in a file `CLAUDE.md` (API contract) allows: `eas.json`, the contract scripts, the
  generated types, the env validation, and their tests. The unit test
  `src/tests/unit/contract-prod-host.spec.ts` holds that list and fails on any other file.
- **Contract:** an endpoint the production spec lacks is a blocker. So is a field that meets neither
  condition: the production spec lists it for that operation, or the production web code reads it
  there and a recorded dev fixture shows the server sends it (then it carries a `// spec gap: …`
  comment and a test on that fixture; `reference/api/DECISIONS.md` rule 1).
- **Links and uploads:** a link from API data, and every `mailto:`, opens only through `openLink` /
  `getOpenableUrl` from `@/shared/lib/open-link`, never `Linking.openURL` in a slice; an upload is
  checked for type and size before it is sent.
- **Dependencies:** `git diff main...HEAD -- package.json pnpm-lock.yaml pnpm-workspace.yaml` is empty
  unless the task owns those files; then versions are exact and the task file names every new package.

### 5. Tests

`git diff main...HEAD -- src/tests` shows no weakened or deleted test: no removed spec file or
assertion, no loosened expectation, no `.skip`, `.only` or `todo` left behind, no committed fixture
edited to fit the code. A fixture is a recorded, scrubbed dev response; a `constructed-` one exists
only for a signed-in operation with no recording (`RULINGS.md` R24, R25, R64). New logic has tests
that would fail with the feature removed.

### 6. Visual check

A task that builds or changes a screen gets the `visual-check` skill; its differences join the findings.

## Findings file: `reviews/GM-###-round-N.md` in the work folder, in this shape

```
# GM-### review, round N

VERDICT: pass | changes-requested

Reviewed: <branch> @ <short sha>, <n> commits, <n> files.
Checks run: <each command and its result; say what you did not run and why>.

## Acceptance criteria
| # | Result | Proof |
|---|---|---|
| 1 | met and proven / met, not proven / not met | <command and result, or what is missing> |

## Findings
### F1 · blocker | should-fix | note · <short title>
- Where: `<file>:<line>`
- Wrong: <what is wrong, and the rule or criterion it breaks>
- Verify the fix: <the command or observation that shows it is fixed>
```

- **blocker:** a criterion not met or not proven, a file outside the owned paths, any security
  finding, a weakened or deleted test, a failing `pnpm verify`.
- **should-fix:** a broken rule of `CODING_STANDARDS.md` or `CLAUDE.md`, or a visible difference from
  the production reference that the task file does not list.
- **note:** a judgement call or suggestion. Notes never block.

`VERDICT: pass` requires zero blockers and zero should-fix findings. Every finding names a file and
line, and its "Verify the fix" is something the next round can run. With no findings, write "None."
and still fill the criteria table. Then put the verdict line and the findings file's path under
**Review result** in the task file.

## Final message

End with the block every agent uses, the verdict first in NOTES. If round 3 still ends in
`changes-requested`, say so there: the orchestrator decides what happens next.

```
RESULT: done | blocked
BRANCH: <branch> @ <short sha reviewed>
CHANGED: <the findings file and the task file>
CHECKS: <each command you ran and its result; what you did not run>
NOTES: VERDICT: <pass | changes-requested>, <n> blockers, <n> should-fix, <n> notes. <anything else>
LEARNED: <one line the next reviewer should know, or "nothing">
```
