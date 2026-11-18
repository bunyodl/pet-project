---
name: visual-check
description: Compare an app screen with the production site's reference pictures at 390x844 and report the differences as findings. Use when reviewing a task that builds or changes a screen, at a milestone audit, or when a task file asks the builder for a visual check.
---

# Visual check: screen vs production

App must look like prod greyball.com at phone width. Compare two pictures: **reference** (live site, captured once) vs **preview** (app web build, rendered now, same size).

## Reference pictures
Work folder `greyball-mobile-work` (path in brief):
- `reference/screens/<screen>/<nn>-<state>.png`: folder per screen (`home`, `events-hub`, `event`, `menu`, ...), file per state. Long pages: full-page capture + one per section.
- `reference/screens/INDEX.md`: per file URL, state, how to reach, notable; plus capture date, viewport, device pixel ratio, web commit.

Read `INDEX.md` first; pick files for your screen/states. State built with no reference picture = finding `note`: "no reference for <state>"; orchestrator captures it.

## Preview commands (built by GM-017b; its Verification overrides this if different). Run from task worktree.
- `pnpm preview:export`: builds web preview into `dist/`. Takes bundle slot itself, few minutes, rerun after every code change.
- `pnpm preview:shot <route> <out.png>`: one picture of an app path (`/`, `/events-hub`, `/dev/tokens`) at 390×844, scale 3 (reference size). Options: `--full-page`, `--click "<css selector>"` (repeatable), `--settle <ms>`, `--scale <n>`.
- **Signed-in screens**: shoot `/dev/preview-session?to=<path>` (dev-only route, GM-022; seeds fake signed-in user, forwards to `<path>`, no real credential).

No `preview:export` script in `package.json` → tooling unmerged: use preview command task file names, else write finding `note · visual check not possible yet: preview tooling (GM-017b) not merged` and stop; orchestrator schedules later. Once scripts exist, screen task without visual check = `blocker`.

## Steps
1. **Export**: `pnpm preview:export` (slot via `node scripts/with-slot.mjs bundle 1 -- ...`; silent wait = another agent holds it). Done: exit 0, `dist/` exists.
2. **Pictures**: per reference picture, reach same state per `INDEX.md` ("how to reach"; `--click` for tab/dialog, `--full-page` where reference is full-page). Save in work folder `reviews/GM-###-round-N-shots/<same file name as reference>`. Unreachable state (typed text, scroll position) = `note`. Done: every chosen reference has same-state, same-size preview picture, or note.
3. **Compare** each pair with Read, reference first, section by section, in order: (1) layout: elements, order, alignment, wrapping, cut-off · (2) spacing: padding, gaps, heights, widths, estimate in points · (3) type: family, size, weight, line height, case, truncation · (4) colour: text, background, border, shadow, glow, gradient · (5) states: loading, empty, error, selected, disabled, locked, cancelled, as reference shows. Not findings: web footer gone (links in menu) · phone-only things (safe-area insets, status bar, keyboard, gestures, blur; checked on phone at milestone) · data changed since capture · differences task file lists. Done: every section of every pair compared on all five.
4. **Report**: each difference = one finding, `review` skill format:
   - **Where**: screen + state, reference file, section, component file if known.
   - **Wrong**: reference vs preview with measure ("gap under title: reference about 16, preview about 8").
   - **Verify the fix**: `pnpm preview:shot` command that retakes it + section to compare.

Severity: `blocker` content/state/action missing or wrong · `should-fix` visible layout/spacing/type/colour difference · `note` what pictures cannot show (motion, blur). Reviewer adds to `reviews/GM-###-round-N.md`; builder puts in task file Verification and fixes what is in owned paths.
