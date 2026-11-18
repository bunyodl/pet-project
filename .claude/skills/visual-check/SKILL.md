---
name: visual-check
description: Compare an app screen with the production site's reference pictures at 390x844 and report the differences as findings. Use when reviewing a task that builds or changes a screen, at a milestone audit, or when a task file asks the builder for a visual check.
---

# Visual check: the screen against production

The app must look like production greyball.com at phone width. Nobody on this project can see the
owner's phone, so the comparison is between two pictures: the **reference** (the live site, captured
once) and the **preview** (the app's web build, rendered now at the same size).

## Where the reference pictures are

In the work folder (`greyball-mobile-work`, beside the repo; your brief gives its path):

- `reference/screens/<screen>/<nn>-<state>.png`: one folder per screen (`home`, `events-hub`, `event`,
  `menu`, …), one file per state. Long pages have a full-page capture plus one capture per section.
- `reference/screens/INDEX.md`: for every file, the URL, the state, how to reach it and what is
  notable; plus the capture date, the viewport and device pixel ratio, and the web commit.

Read `INDEX.md` first and pick the files for the screen and states your task covers. A state your
task builds that has no reference picture is itself a finding (`note`: "no reference for <state>");
the orchestrator captures it.

## Preview command (filled by GM-017b)

The two scripts below are built by GM-017b; this section describes them as its task file defines
them, and GM-017b's Verification replaces it if anything differs. Run them from the task's worktree.

- `pnpm preview:export` builds the web preview into `dist/`. It queues for the single bundle slot by
  itself, takes a few minutes, and is rerun after every code change.
- `pnpm preview:shot <route> <out.png>` takes one picture of an app path (`/`, `/events-hub`,
  `/dev/tokens`) at 390×844 and scale 3, the size of the reference pictures. Options: `--full-page`,
  `--click "<css selector>"` (repeatable; press something first), `--settle <ms>` (wait longer for
  data), `--scale <n>`.
- **Signed-in screens:** shoot `/dev/preview-session?to=<path>`. That development-only route (GM-022)
  seeds a fake signed-in user and forwards to `<path>`; it holds no real credential.

If `package.json` has no `preview:export` script yet, the tooling is not merged: use the preview
command your task file names, if it names one. Otherwise write the finding
`note · visual check not possible yet: preview tooling (GM-017b) not merged` and end the visual check
there; the orchestrator schedules the comparison later. Once the scripts exist, a screen task whose
visual check was not run is a `blocker`.

## Steps

### 1. Export the preview

Run `pnpm preview:export`. Only one bundle may run on this laptop at a time: the script takes the
slot itself (`node scripts/with-slot.mjs bundle 1 -- …`), and a silent wait means another agent holds
it. Done when it exits 0 and `dist/` exists.

### 2. Take the pictures

For each reference picture, bring the screen into the same state, following "how to reach it" in
`INDEX.md` (`--click` for a tab or an open dialog, `--full-page` where the reference is full-page),
and save the result in the work folder as `reviews/GM-###-round-N-shots/<same file name as the
reference>`. A state the options cannot reach (typed text, a scroll position) is a `note` saying so.

Done when every chosen reference picture has a preview picture of the same state and size, or a note.

### 3. Compare section by section

Open each pair with the Read tool, reference first. Go down the screen one section at a time and
compare, in this order:

1. **Layout:** which elements exist, their order, alignment, what wraps, what is cut off.
2. **Spacing:** padding, gaps, heights and widths; estimate in points.
3. **Type:** family, size, weight, line height, letter case, truncation.
4. **Colour:** text, background, border, shadow, glow, gradient.
5. **States:** loading, empty, error, selected, disabled, locked, cancelled; each as its reference
   shows it.

Differences that are meant to be there, and are not findings:

- the web footer is gone, and its links are in the menu;
- what only a phone shows: safe-area insets, the status bar, keyboard, gestures, blur. The preview is
  the web build, so these are checked on the phone at the milestone check, not here;
- data that changed between the capture date and today (other events, other numbers);
- every difference the task file lists.

Done when every section of every pair has been compared on all five points.

### 4. Report the differences as findings

Each difference is one finding, in the findings format of the `review` skill, with:

- **Where:** screen and state, the reference file, the section, and the component file when you can
  tell.
- **Wrong:** what the reference shows against what the preview shows, with the measure ("gap under
  the title: reference about 16, preview about 8").
- **Verify the fix:** the `pnpm preview:shot` command that retakes the picture, and the section to
  compare.

Severity: `blocker` when content, a state or an action is missing or wrong; `should-fix` for a visible
difference in layout, spacing, type or colour; `note` for what you cannot judge from pictures (motion,
blur). A reviewer adds these to `reviews/GM-###-round-N.md`; a builder puts them in the task file's
Verification section and fixes what is in the owned paths.
