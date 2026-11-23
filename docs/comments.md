# Comments

Code first. Rename, extract a named constant or helper, add a type or a test before writing a comment.

## Keep-list

A comment may exist only for:
- a license header;
- behaviour a dependency or the platform forces (Expo Go, Reanimated, Android back button);
- a lint directive that silences a faulty rule, with its reason;
- a public-API doc comment on an exported function other slices call;
- an issue link;
- one plain-English line (about 100 characters) that translates a regex, cron, unit or protocol constant for the owner.

## Caps

- Line at most 120 characters. Block at most 3 lines. File header 1 or 2 lines.

## Never

- Restate the code, label a section with a banner, write multi-paragraph doc comments, keep commented-out code.
- Mention a task id (`GM-###`), "web does X", or "prod does X". Provenance dies with the redesign.
- Describe a field in a type one by one; a good name says it.
- Keep dead code behind a `@deprecated` note; delete it.
- Add a comment for a platform difference when a named helper can say it.
