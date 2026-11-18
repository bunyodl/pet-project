---
name: to-tickets
description: Break a plan, spec, or the current conversation into a set of tracer-bullet tickets, each declaring its blocking edges and owned paths, written as local task files in greyball-mobile-work/tasks/ after the owner approves the breakdown.
disable-model-invocation: true
---

# To Tickets

Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it.

<!-- greyball-mobile: vendored from mattpocock/skills@5863806 (skills/engineering/to-tickets), MIT licence, text in ../LICENSES/mattpocock-skills.LICENSE. Local changes carry a "greyball-mobile:" comment. -->

<!-- greyball-mobile: tracker setup replaced. Tickets are local task files; approval comes from the owner through the orchestrator. -->

In this project a ticket is a **task file**: one markdown file per ticket in the work folder's `tasks/` (the folder `greyball-mobile-work` beside the repo, outside git; your brief gives the path), written in the format of `templates/task-file.md` in that same work folder. The board is `tasks/README.md`. The project has no issue tracker and is private to the owner: tickets stay in local files.

## Process

### 1. Gather context

Work from whatever is already in the conversation context. If the user passes a reference (a spec path, an issue number or URL) as an argument, fetch it and read its full body and comments.

### 2. Explore the codebase (optional)

If you have not already explored the codebase, do so to understand the current state of the code. Ticket titles and descriptions should use the project's domain glossary vocabulary, and respect ADRs in the area you're touching.

Look for opportunities to prefactor the code to make the implementation easier. "Make the change easy, then make the easy change."

### 3. Draft vertical slices

Break the work into **tracer bullet** tickets.

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Any prefactoring should be done first

</vertical-slice-rules>

Give each ticket its **blocking edges**: the other tickets that must complete before it can start. A ticket with no blockers can start immediately.

**Wide refactors are the exception to vertical slicing.** A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so a single edit breaks thousands of call sites at once and no vertical slice can land green. Don't force it into a tracer bullet; sequence it as **expand–contract**. First expand: add the new form beside the old so nothing breaks. Then migrate the call sites over in batches sized by blast radius (per package, per directory), each batch its own ticket blocked by the expand, keeping CI green batch to batch because the old form still exists. Finally contract: delete the old form once no caller remains, in a ticket blocked by every migrate batch. When even the batches can't stay green alone, keep the sequence but let them share an integration branch that all block a final integrate-and-verify ticket; green is promised only there.

<!-- greyball-mobile: steps 4 and 5 rewritten. Approval comes from the owner through the orchestrator; tickets are published as local task files; the tracker and issue templates were removed. -->

### 4. Get the breakdown approved

Present the proposed breakdown as a numbered list. For each ticket, show:

- **Title**: short descriptive name
- **Points**: 1, 2, 3, 5 or 8; a ticket that comes out at 13 is split
- **Blocked by**: which other tickets (if any) must complete first
- **Owned paths**: the folders and files only this ticket may change
- **What it delivers**: the end-to-end behaviour this ticket makes work

The owner approves the breakdown, and he is reached only through the orchestrator. If you are the orchestrator, put the list to the owner and iterate until he approves. If you are a planner agent, end your run with the list in your final message; the orchestrator takes it to the owner and sends back his changes. State in the list what you are unsure of: granularity (too coarse / too fine), whether each blocking edge genuinely gates its ticket, and tickets that could be merged or split.

A task file for a ticket is written only after the breakdown containing it is approved.

### 5. Publish the tickets as task files

For each approved ticket, write one file `tasks/GM-###-<short-name>.md` in the work folder, following `templates/task-file.md` section for section. Write them in dependency order (blockers first), so every `Depends on` row can name real ids.

- **Id**: the id the plan's task list gives the ticket; for a ticket the plan does not list, the next free number in its milestone's range on the board.
- **Blocking edges** go in the `Depends on` row.
- **Owned paths** of two tickets that can run at the same time never overlap; check `tasks/OWNERSHIP.md` for the shared files and who owns them.
- **Acceptance criteria** are numbered, and each one is checkable by a command, a test or a named comparison.
- **Status** starts as `planned`. The orchestrator adds the row to the board `tasks/README.md`.

Work the **frontier**: any ticket whose blockers are all done. For a purely linear chain that means top to bottom.

A task file names its owned paths and the web files to port from; both are required. Beyond those, keep code snippets out: they go stale fast. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it and note briefly that it came from a prototype. Trim to the decision-rich parts, not a working demo, just the important bits.
