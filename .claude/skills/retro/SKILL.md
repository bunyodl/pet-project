---
name: retro
description: Turn what went wrong in a greyball-mobile task into one-line lessons, and promote a repeated lesson into a check, a standard or a skill. For the orchestrator. Use after every task closes, at once when the owner corrects something, and for "retro tidy" every 10 tasks.
---

# Retro: lessons after every task

A **lesson** is one rule, written as an order, that came out of something that actually went wrong.
Lessons live in the work folder (`greyball-mobile-work`, beside the repo, outside git), one file per
role, and each role reads its file before it starts:

| File | Read by |
|---|---|
| `lessons/builder.md` | every builder (`task` skill, step 1) |
| `lessons/reviewer.md` | every reviewer (`review` skill, input 1) |
| `lessons/planner.md` | whoever writes task files |
| `lessons/orchestrator.md` | the orchestrator |

Only the orchestrator writes these files. Builders and reviewers hand theirs over in the `LEARNED:`
line of their final message.

## When to run

- **After every task**, once it is merged or stopped.
- **At once when the owner corrects you**: the correction is the source.
- **Every 10 closed tasks**: tidy (below).

## Steps

### 1. Collect what went wrong

Read the task's whole trail: the task file (Verification, Review result), every
`reviews/GM-###-round-*.md`, each agent's final message (`CHECKS`, `NOTES`, `LEARNED`), the gate and CI
results, and what the owner said about it. List the events that qualify as a source:

- a check that failed (verify, a gate, CI);
- a review finding that was valid;
- a correction from the owner;
- a `LEARNED:` line worth keeping: it names something concrete that cost time and would cost the next
  agent the same.

A clean task has none of these and writes nothing; a rough one yields at most a few lessons. General
advice ("write good tests") and anything you cannot tie to one of these events is not a lesson.

### 2. Decide who gets each lesson

| What went wrong | The lesson goes to |
|---|---|
| The builder's checks failed, the builder broke a rule, or a valid finding pointed at the builder's code | `builder.md` |
| A gate, CI, the orchestrator's final check or the owner caught what a reviewer passed | `reviewer.md` ("missed …") |
| A reviewer raised a finding that was wrong | `reviewer.md` ("false alarm: …") |
| The task file was wrong: unclear or unprovable criterion, missing owned path, overlapping paths, wrong points | `planner.md` |
| The orchestrator misread the owner, briefed an agent wrongly, or mishandled a worktree, slot, merge or report | `orchestrator.md` |

### 3. Search before adding

Search the target file for the same rule in other words. If it is there, **strengthen** it: sharpen
the wording and add this task's id to its brackets. A second copy is never added.

### 4. Write the lesson

One line: `- [area] <the rule, as an order>. (GM-###)`

- `area` is the tool or part of the app the rule bites in (`shell`, `git`, `uniwind`, `router`,
  `api`, `tests`, `owner`).
- The rule says what to do, concretely enough to follow without the story behind it.
- Needs a second sentence? It is two lessons, or it belongs in a skill.

Example: `- [shell] In Git Bash, list sizes with PowerShell; du/find over node_modules takes minutes. (GM-001)`

A lesson that came from the owner's correction is also listed in the next milestone report to him.

### 5. Promote on repeat

A lesson that had to be strengthened, or that an agent broke although it was in its file, leaves the
lesson file and becomes something stronger:

| Kind of rule | Becomes | Then |
|---|---|---|
| Mechanical: a machine can check it | a lint rule, a hook or a CI check | delete the lesson |
| Judgement call about code | a rule with its reason in `CODING_STANDARDS.md` | delete the lesson |
| Workflow: how a role does its job | a change to that role's skill (`task`, `review`, `visual-check`, `port-from-web`, `styling`, this one) | delete the lesson |

`CLAUDE.md` takes only navigation pointers: where something lives, which command runs it. A lesson
never moves there as a rule.

Every promotion changes a shared file, so it ships like any other change: its own branch and pull
request, with the gates.

## Tidy (every 10 closed tasks)

For each of the four files:

1. Merge duplicates and near-duplicates into the sharper wording, keeping all task ids.
2. Drop lessons about tools, files or flows the project no longer has, and lessons a later lesson
   contradicts.
3. Promote what step 5 says should have been promoted.
4. Keep the file at about 40 lines of lessons or fewer; when it is over, promote or drop until it
   fits, keeping the most recent and most often broken.
