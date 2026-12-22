# Code style

The Biome rules taken from platform's and Ultron's configs, and today's offenders. Every rule is on for the whole repo
at `error`. A file that broke a rule on 2026-12-23 sits in that rule's offender list: an override near the end of
`biome.json` that turns the rule `off` for the listed files only. New code meets every rule; old code may not get worse.

## How the lists work
- A file leaves a list once it is fixed: remove the line in the same commit. Never add a file to a list.
- A moved or renamed offender loses its exemption: fix it in the move.
- `pnpm lint` runs with `--error-on-warnings`, so `warn` blocks like `error`; the lists, not the level, keep CI green.
- `noImportCycles` stays `error`. `useImportType` went from `warn` to `error` (0 offenders).

## Formatter
| Setting | Level | Offenders today | Fix |
|---|---|---|---|
| `lineWidth` 100 (was 80) | format check | 1286 files would reformat; they keep `lineWidth` 80 through an override | auto: `biome format --write` |

## Rules with no offenders
`correctness/noUnusedImports`, `correctness/noUnusedVariables`, `style/noNonNullAssertion`, `style/noParameterAssign`,
`style/noUselessElse`, `style/useCollapsedElseIf`, `suspicious/noExplicitAny`, `performance/noReExportAll`,
`style/useImportType`: all `error`, no list.

## Rules with offender lists
Counts: diagnostics / files, over the whole repo (`app`, `src`, `scripts`, root configs), at `feat/wave-7` 8bde1e4.

| Rule (options) | Why | Offenders | Fix |
|---|---|---|---|
| `style/useBlockStatements` | braces on every `if` / loop body | 682 / 404 | auto (unsafe) |
| `style/useConsistentTypeDefinitions` (`interface`) | one way to define an object type | 586 / 539 | auto (unsafe); 2 route files then need a `type` for expo-router's search-params generic |
| `complexity/noExcessiveLinesPerFunction` (40, blank lines skipped) | one job per function | 66 / 65 | hand |
| `style/noNestedTernary` | a nested ternary reads as a puzzle | 48 / 40 | hand |
| `complexity/useMaxParams` (3) | more than 3 parameters: pass an object | 29 / 24 | hand |
| `complexity/noExcessiveCognitiveComplexity` (15) | split branching functions | 18 / 15 | hand |
| `nursery/useExplicitType` (only `**/api/*.api.ts`) | an API call states its return type | 18 / 16 | hand |
| `style/useNamingConvention` (`strictCase: false`; object and type members also `snake_case`, `CONSTANT_CASE`, `PascalCase`, as the API sends them) | one naming scheme | 18 / 10 | hand; forced: 7 expo-google-fonts keys in `fonts-provider.tsx`, 2 `unstable_settings` (expo-router) |
| `style/noDefaultExport` | named exports only | 2 / 2 | hand: `api-client.ts`, one test mock |
| `style/noProcessEnv` | env goes through `src/shared/config/env.ts` | 2 / 1 | `api-client.ts` reads 2 `EXPO_PUBLIC_*` values itself, not through `env`: hand, unless Expo forces it |
| `performance/noBarrelFile` | import the file, not a barrel | 1 / 1 | forced: `app/_layout.tsx` re-exports `ErrorBoundary` for expo-router |

## Carve-outs (not offenders, stay)
- `noBarrelFile`, `noReExportAll`: off for slice roots (`src/<layer>/<slice>/index.ts(x)`, `src/views/auth/*`,
  `src/views/two-factor/*`). `src/shared` stays barrel-free.
- `noDefaultExport`: off in `app/**` (expo-router routes) and root configs (`*.config.{js,ts}`).
- `noProcessEnv`: off in `src/shared/config/env.ts`, `app.config.ts`, root `*.config.js`, `src/tests/**`, `scripts/**`.
- `noExcessiveLinesPerFunction`: off in `src/tests/**` (a `describe` block is long by nature).

## Order of the clean-up
1. Auto-fix pass, once no task branch is open (it touches most files): `biome format --write .` without the
   `lineWidth` 80 override, `biome lint --write --unsafe --only=style/useBlockStatements
   --only=style/useConsistentTypeDefinitions .`, then drop those three lists.
2. Hand fixes shrink the other lists, slice by slice.

## Reproduce the counts
`--only` turns a rule back on, offender lists and carve-outs included, so scope the paths to skip the carve-outs.
From the repo root, in Git Bash, with `B=node_modules/.bin/biome`:
- Rules without a carve-out: `$B lint --only=<group/rule> --max-diagnostics=0 .`; the last line gives the count.
- `noExcessiveLinesPerFunction`: `$B lint --only=complexity/noExcessiveLinesPerFunction --max-diagnostics=0
  app scripts src/{app-shell,entities,features,shared,views,widgets} *.js *.ts`.
- `useExplicitType`: `git ls-files '*.api.ts' | grep /api/ | xargs $B lint --only=nursery/useExplicitType
  --max-diagnostics=0`.
- `noDefaultExport`: `$B lint --only=style/noDefaultExport --max-diagnostics=0 src scripts`.
- `noProcessEnv`: `$B lint --only=style/noProcessEnv --max-diagnostics=0 app
  src/{app-shell,entities,features,views,widgets} src/shared/{api,assets,hooks,lib,schemas,types,ui}`.
- `noBarrelFile`: `$B lint --only=performance/noBarrelFile --max-diagnostics=0 app scripts src/shared`.
- `lineWidth`: delete the `lineWidth` 80 override in a scratch copy of the tree, then `$B format --max-diagnostics=0 .`.
- Files per rule: the length of the rule's list in `biome.json`. The `lineWidth` 80 list holds 3 more files than
  1286: they were offenders before 8bde1e4 and leave with the auto-fix pass.
