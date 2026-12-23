# Code style

The Biome rules, taken from platform's and Ultron's configs. `biome.json` holds generic rules and hard rules only, and
stays under 200 lines (300 at most). Every rule is on for the whole repo at `error`, except the parked ones.

Parked until their code is fixed (R133): the last override in `biome.json` turns off `noExcessiveLinesPerFunction`,
`useMaxParams`, `noExcessiveCognitiveComplexity`, `noNestedTernary`, `useExplicitType`, `noDefaultExport` and
`noProcessEnv`. Their real options stay in the main rule block; deleting that override switches them on.

## How the config stays small
- Overrides go by folder or file pattern, never by a list of files. A file that breaks a rule gets fixed, not listed.
- A pattern carve-out exists only where a tool forces it (below). A new carve-out needs the forcing tool named here.
- `pnpm lint` runs with `--error-on-warnings`, so `warn` blocks like `error`.

## Formatter
4 spaces, single quotes (double in JSX), semicolons, trailing commas, `lineWidth` 100, LF. JSON and YAML are not
formatted; Markdown and `.claude` are not checked.

## Rules
| Rule (options) | Why |
|---|---|
| `complexity/noExcessiveCognitiveComplexity` (15) | split branching functions |
| `complexity/noExcessiveLinesPerFunction` (40, blank lines skipped) | one job per function |
| `complexity/useMaxParams` (3) | more than 3 parameters: pass an object |
| `style/useBlockStatements` | braces on every `if` / loop body |
| `style/useConsistentTypeDefinitions` (`interface`) | one way to define an object type |
| `style/noNestedTernary` | a nested ternary reads as a puzzle: early returns or a lookup |
| `style/useNamingConvention` (`strictCase: false`; object and type members also `snake_case`, `CONSTANT_CASE`, `PascalCase`, as the API sends them) | one naming scheme |
| `style/noDefaultExport`, `style/noProcessEnv` | named exports; env goes through `src/shared/config/env.ts` |
| `style/useImportType`, `noNonNullAssertion`, `noParameterAssign`, `noUselessElse`, `useCollapsedElseIf` | one way to write each |
| `style/useFilenamingConvention` (kebab-case) | one file-name scheme |
| `performance/noBarrelFile`, `noReExportAll` | import the file, not a barrel |
| `correctness/noUnusedImports`, `noUnusedVariables` | no dead code |
| `suspicious/noExplicitAny`, `noImportCycles`, `noConsole` | types stay honest; no stray logs |
| `nursery/useExplicitType` (only `**/api/*.api.ts`) | an API call states its return type |
| `style/noRestrictedImports` per layer | FSD: a layer imports only lower layers, through a slice's root index |

## Carve-outs (forced, by pattern)
- Slice roots (`src/<layer>/<slice>/index.ts(x)`, `src/views/{auth,two-factor}/*`): barrels allowed. `src/shared` has
  none.
- `app/**`: default exports and non-kebab file names (expo-router routes). `app/**/_layout.tsx`: may re-export
  `ErrorBoundary` (expo-router).
- `*.config.{js,ts}`: default export and `process.env`. `src/tests/mocks/**`: default export (a mock mirrors its module).
- `process.env` also in `src/shared/config/env.ts`, `src/tests/**`, `scripts/**`.
- `noExcessiveLinesPerFunction` off in `src/tests/**` and `*.spec.*` (a `describe` block is long by nature).
- `noConsole` off in `app/dev/**`, `scripts/**` and the three log sinks (error reporter, global error handler, font
  loader).
- Names forced by a tool, through one `match` convention: `unstable_settings` and `_layout` (expo-router), `__x`
  (`__esModule`, brands), `$schema` / `$ref` (JSON Schema), `Family_400Weight` font keys (expo-google-fonts).
- Expo-router search params need an index signature: give `useLocalSearchParams` an inline type, not an `interface`.

## Check one rule
`node_modules/.bin/biome lint --only=<group/rule> --max-diagnostics=0 .`; the last line gives the count. `--only`
also applies the rule inside its carve-outs, so scope the paths to skip them.
