# Comments

Code first: when a line needs a comment to be understood, change the code until it doesn't: a name, a named constant
(`TIMEOUT_MS`, `TOUCH_TARGET_PT`), a helper, a type, a fixture test. A comment is the last resort.

## Keep-list (Ultron's, exact)
Only these:
- a license header;
- behaviour forced by an outside dependency or platform (Expo Go, Reanimated, the Android back button);
- a lint directive for a faulty rule, with its reason;
- a doc comment that defines a public API (a root-barrel export other slices use);
- an issue link for a constraint the code can't express;
- when the code can't be made readable (a regex, a protocol constant), one plain-English line of about 100 characters.
Anything else goes. An API quirk is a named helper, a type or the fixture test, never a comment.

## Caps
A line is 120 characters at most, a block 3 lines, a file header 1 or 2.

## Never
Restate the code (translating terse notation is not restating), a section banner, a multi-paragraph doc comment,
`@param`/`@returns`, commented-out code, `@deprecated` (delete), a ticket or ruling id, "web does X" / "prod does X",
a comment that defends a workaround (fix the cause).

## Checks
`architecture-comments.spec.ts` fails on the Never list and on any file above its comment budget (budgets only shrink).
Reviewers run `node scripts/added-comments.mjs <base>`: it lists every comment the diff adds; for each ask
"could the code say it instead?" and "does a translation still match the code?".
