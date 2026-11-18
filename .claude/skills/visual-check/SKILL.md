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

Not available yet. GM-017b adds the preview scripts (`pnpm preview:export` and `pnpm preview:shot`)
and replaces this section with the exact commands, the URL the preview is served at and how routes
map to URLs.

Until those scripts exist in `package.json`:

- If your task file names its own preview command, use that one for step 1.
- Otherwise the comparison cannot be made yet. Write the finding
  `note · visual check not possible yet: preview tooling (GM-017b) not merged` and end the visual
  check there; the orchestrator schedules the comparison later.

Once the scripts exist, a screen task whose visual check was not run is a `blocker`.

## One bundle at a time

Only one bundle (Metro or `expo export`) may run on this laptop at a time. Start anything that bundles
through the slot script, `node scripts/with-slot.mjs bundle 1 -- <command>`, unless the Preview
command section says its script already takes the slot. A silent wait means another agent holds the
slot.

## Steps

### 1. Render the preview

Run the preview command above for the route of your screen. Done when the preview answers at its URL.

### 2. Take the screenshots

When the Preview command section gives a screenshot command (`pnpm preview:shot`), use it and skip to
step 3. Otherwise use the chrome-devtools MCP (load its tools with ToolSearch if they are deferred;
if it cannot connect, say so in the finding instead of guessing):

1. Open a new page on the preview URL.
2. Emulate the reference: viewport 390×844, the device pixel ratio `INDEX.md` records, mobile and
   touch on.
3. Bring the screen into the state of each reference picture, following "how to reach it" in
   `INDEX.md` (scroll position, tab, open dialog, typed text).
4. Take one screenshot per reference picture, full-page where the reference is full-page, and save it
   in the work folder as `reviews/GM-###-round-N-shots/<same file name as the reference>`.

Done when every chosen reference picture has a preview picture of the same state and size.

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

- the web footer is gone, and its links (Privacy, Terms, About, socials) are in the menu;
- safe-area insets, the system status bar and native scroll and keyboard behaviour;
- data that changed between the capture date and today (other events, other numbers);
- every difference the task file lists.

Done when every section of every pair has been compared on all five points.

### 4. Report the differences as findings

Each difference is one finding, in the findings format of the `review` skill, with:

- **Where:** screen and state, the reference file, the section, and the component file when you can
  tell.
- **Wrong:** what the reference shows against what the preview shows, with the measure ("gap under
  the title: reference about 16, preview about 8").
- **Verify the fix:** "retake `<file name>` and compare the <section>".

Severity: `blocker` when content, a state or an action is missing or wrong; `should-fix` for a visible
difference in layout, spacing, type or colour; `note` for what you cannot judge from pictures (motion,
blur). A reviewer adds these to `reviews/GM-###-round-N.md`; a builder puts them in the task file's
Verification section and fixes what is in the owned paths.

### 5. Clean up

Close the page you opened and stop whatever the preview command started, so the bundle slot is free.
Done when no preview process of yours is running.
