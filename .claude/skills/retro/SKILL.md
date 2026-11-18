---
name: retro
description: Turn what went wrong in a greyball-mobile task into one-line lessons, and promote a repeated lesson into a check, a standard or a skill. For the orchestrator. Use after every task closes, at once when the owner corrects something, and for "retro tidy" every 10 tasks.
---

# Retro: lessons after every task

**Lesson** = one rule, as an order, from something that went wrong. Lives in work folder `greyball-mobile-work` (beside repo, outside git), one file per role; each role reads its file first:

| File | Read by |
|---|---|
| `lessons/builder.md` | builders (`task` step 1) |
| `lessons/reviewer.md` | reviewers (`review` input 1) |
| `lessons/planner.md` | task-file writers |
| `lessons/orchestrator.md` | orchestrator |

Only orchestrator writes them. Builders/reviewers hand theirs over in final message `LEARNED:`.

## When
After every task (merged or stopped) · at once on owner correction (correction = source) · every 10 closed tasks: tidy.

## Steps

### 1. Collect
Read task trail: task file (Verification, Review result), every `reviews/GM-###-round-*.md`, each agent's final message (`CHECKS`, `NOTES`, `LEARNED`), gate/CI results, owner comments. Qualifying events: failed check (verify, gate, CI) · valid review finding · owner correction · `LEARNED:` naming something concrete that cost time. Clean task writes nothing; rough one, a few lessons. General advice or anything not tied to an event = not a lesson.

### 2. Who gets it
| What went wrong | Goes to |
|---|---|
| Builder's checks failed, rule broken, or valid finding on builder's code | `builder.md` |
| Gate, CI, orchestrator's final check or owner caught what reviewer passed | `reviewer.md` ("missed ...") |
| Reviewer's finding was wrong | `reviewer.md` ("false alarm: ...") |
| Task file wrong: unclear/unprovable criterion, missing owned path, overlapping paths, wrong points | `planner.md` |
| Orchestrator misread owner, briefed wrongly, mishandled worktree/slot/merge/report | `orchestrator.md` |

### 3. Search first
Same rule in other words exists → strengthen (sharpen, add task id to brackets). Never add a second copy.

### 4. Write
One line: `- [area] <rule, as an order>. (GM-###)`
- `area` = tool/part where it bites (`shell`, `git`, `uniwind`, `router`, `api`, `tests`, `owner`).
- Concrete enough to follow without the story. Needs second sentence → two lessons, or a skill.
- Example: `- [shell] In Git Bash, list sizes with PowerShell; du/find over node_modules takes minutes. (GM-001)`
- Owner-correction lessons also go in next milestone report to him.

### 5. Promote on repeat
Lesson that needed strengthening, or was broken despite being in its file, leaves lesson file:
| Kind | Becomes | Then |
|---|---|---|
| Machine-checkable | lint rule, hook, CI check | delete lesson |
| Code judgement | rule + reason in `CODING_STANDARDS.md` | delete lesson |
| Workflow | change to that role's skill (`task`, `review`, `visual-check`, `port-from-web`, `styling`, this one) | delete lesson |

`CLAUDE.md` takes only navigation pointers (where, which command), never a lesson as rule. Promotion changes a shared file: own branch + PR, with gates.

## Tidy (every 10 closed tasks)
Per file: 1. merge duplicates into sharper wording, keep all task ids. 2. drop lessons about tools/files/flows gone, or contradicted by later lesson. 3. promote per step 5. 4. keep ~40 lines max; over → promote/drop, keep most recent and most often broken.
