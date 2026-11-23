# Coding standards

Builders read before final `pnpm verify`; reviewers judge the diff by it. `CLAUDE.md` applies too. Only judgement calls a linter cannot make; machine-checkable rules go to `biome.json`, `src/tests/unit/architecture.spec.ts`, hook or CI. Redesign facts: `docs/redesign.md`.

## Modules
- One job per file, folders by job, the top-level file only wires the parts. Too big or two jobs: split by job, not by line count.
- One component per file, except a kit family (`card.tsx`: `Card`, `CardHeader`, `CardContent`).
- Components render; hooks hold state and events; `lib/` holds pure functions only (no hooks, no TSX).
- A slice shows a small public API through its root barrel and hides the rest; export only what another slice imports.
- `shared/` holds only code two or more slices use; code used by one slice lives in it. No barrels in `shared/`: import the file.
- Slices keep one layout (see Slice layout and naming). Entities never import each other; lift the shared part down into one slice.
- No pass-through wrappers, no extra options, no defence against impossible cases. Make it work, stop.
- Delete the old example of a banned pattern; agents copy what they find.
- Non-kit slice with its own button, input, dialog or primitive is a finding; the missing piece should have been reported.

## Comments
- Code first, Ultron's keep-list only, capped: `docs/comments.md`.

## Slice layout and naming
- Segments of a slice are exactly `api`, `model`, `ui`, `lib`, `config`, `types`, plus the root `index.ts`; nothing else at its top level.
- Hooks live only in `model/hooks/` (app-wide ones in `shared/hooks/`). `lib/` is pure: no `use-*` file, no `.tsx`, no hook import. Types live in `types/`; API contract types stay in `api/contracts/`.
- Files and folders are kebab-case. The suffix names the job: `.api`, `.contract`, `.type`, `.schema`, `.spec`; hooks are `use-*.ts`. One component per `.tsx`. Constants live in `config/`, not inline in a component file.
- At most 150 lines per file outside the kit. A longer file is two jobs: split it.

## Effects and timers
- No `useEffect` for derived state (compute it in render), for events (use the handler), or for data loading (use the query layer, `QueryCache` callbacks, route guards).
- An effect is allowed only for a real external subscription (keyboard, back button, focus, network) or an animation. Wrap each kind in one named hook and clean up listeners and timers.
- A timer is for real time only: debounce, network timeout, backoff, schedule. Never wait for something that can signal, never patch a design mismatch, no `requestAnimationFrame` fix.
- React Compiler is on: no manual `useMemo` or `useCallback` outside worklet code.

## React Native
- Preview runs the same code as the phone: no `*.web.ts(x)`, no `Platform.OS === 'web'` unless the task says; no `window`, `document`, `localStorage`.
- iOS/Android difference: a named helper, or one line only when the code cannot say it.
- `FlashList` items: stable key from data, never index. A list never sits inside a same-direction `ScrollView`.
- Images declare size or aspect ratio. Interactive elements have a role and label; decorative images are hidden from screen readers.

## Data and errors
- Server state lives in TanStack Query only; no copies in component state or stores. A form takes server values through RHF `values`.
- Query keys come from one factory per entity (`model/query-keys.ts`); mutations invalidate by them. No inline keys.
- A failed call shows as the design shows it (toast, inline, error state). Background refresh failing with data on screen keeps the data; offline, the banner is the message. No empty `catch`, no silent fallback.
- Input is validated with the zod schema the form and the request share.

## Security
- Credentials only in secure storage. MMKV and AsyncStorage are plain: readable by anyone holding the phone.
- Every external link opens via `openLink` from `@/shared/lib/open-link`; `getOpenableUrl` decides if a value is a link. Rejected value shows as text. No direct `Linking.openURL` or `expo-web-browser`.
- Uploads are checked for type and size before sending.
- Dependency task pins exact versions (Expo-managed packages keep Expo's `~`), on the newest stable release; check each new package for vulnerabilities and upkeep.
- Under `.github/`: pin every action to a full commit SHA, version tag as trailing comment.

## Code in strings
- Never write code inside a string. Put it in a real file that is linted, typechecked and diffed.

## Checks and messages
- A mistake made twice becomes a check, not a note: an architecture rule, a type, or a lint or test whose message names the fix. Prose is last.
- A check's message says what to do after what is wrong: "delete the barrel and import the file directly".

## Waiting
- No sleep and no polling loops, in code or scripts: react to the event (a promise, a subscription, a process exit). Timers only for a schedule, a network timeout, a backoff or a debounce.

## Noticed, not touched
- A problem outside the task is listed in the report, never fixed on the side. A diff changes only the task's owned paths.

## Comments gate
- Reviewers run `node scripts/added-comments.mjs <base>`: it lists every comment the diff adds. For each, ask whether the code could say it instead, and whether a translation still matches the code.

## Tests
- Only main features, a couple each. None for helpers, formatters, types, config, kit, presentational parts.
- Test behaviour through the slice's public API. A test that passes with the feature deleted is not a test.
- A diff that weakens, skips or deletes an existing test is a blocker unless the task asks.

## Markdown
- One job per file, at most 120 lines, plain dense English; split when it grows.
