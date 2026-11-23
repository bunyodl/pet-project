# Coding standards

Builders read before final `pnpm verify`; reviewers judge the diff by it. `CLAUDE.md` applies too. Only judgement calls a linter cannot make; machine-checkable rules go to `biome.json`, `src/tests/unit/architecture.spec.ts`, hook or CI. Comments: `docs/comments.md`. Redesign facts: `docs/redesign.md`.

## Modules
- One job per file, folders by job, the top-level file only wires the parts. Too big or two jobs: split by job, not by line count.
- One component per file, except a kit family (`card.tsx`: `Card`, `CardHeader`, `CardContent`).
- Components render; hooks hold state and events; `lib/` holds pure functions only (no hooks, no TSX).
- A slice shows a small public API through its root barrel and hides the rest; export only what another slice imports.
- `shared/` holds only code two or more slices use; code used by one slice lives in it. No barrels in `shared/`: import the file.
- Slices keep one layout: `api/`, `model/`, `ui/`, `lib/`, `config/`. Entities never import each other; lift the shared part down into one slice.
- No pass-through wrappers, no extra options, no defence against impossible cases. Make it work, stop.
- Delete the old example of a banned pattern; agents copy what they find.
- Non-kit slice with its own button, input, dialog or primitive is a finding; the missing piece should have been reported.

## Effects and timers
- No `useEffect` for derived state (compute it in render), for events (use the handler), or for data loading (use the query layer, `QueryCache` callbacks, route guards).
- An effect is allowed only for a real external subscription (keyboard, back button, focus, network) or an animation. Wrap each kind in one named hook and clean up listeners and timers.
- A timer is for real time only: debounce, network timeout, backoff, schedule. Never wait for something that can signal, never patch a design mismatch, no `requestAnimationFrame` fix.
- React Compiler is on: no manual `useMemo` or `useCallback` outside worklet code.

## React Native
- Preview runs the same code as the phone: no `*.web.ts(x)`, no `Platform.OS === 'web'` unless the task says; no `window`, `document`, `localStorage`.
- iOS/Android difference: `Platform.select` in a named helper.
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

## Tests
- Only main features, a couple each. None for helpers, formatters, types, config, kit, presentational parts.
- Test behaviour through the slice's public API. A test that passes with the feature deleted is not a test.
- A diff that weakens, skips or deletes an existing test is a blocker unless the task asks.

## Markdown
- One job per file, at most 120 lines, plain dense English; split when it grows.
