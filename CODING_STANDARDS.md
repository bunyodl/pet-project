# Coding standards

Builders read before final `pnpm verify`; reviewers judge diff by it. `CLAUDE.md` applies too, not repeated. Only judgement calls a linter cannot make; machine-checkable → `biome.json`, hook, CI. New rules come from repeated review findings (`retro` skill).

## Web parity
- App = prod greyball.com at phone width: same content, order, states (loading, empty, error, locked, cancelled), copy. Difference must be in task file. Owner checks every screen against site.
- Port logic by reading same-named web slice; port its web tests. Never re-derive rules (prediction lock, date format, validation) from memory.
- Not ported: SEO metadata, OG images, structured data, sitemaps, server prefetch, revalidate webhook, GTM, Turnstile widget.

## Modules
- Slice exposes small public API via barrel, hides rest. Caller needs internals → interface wrong.
- Components render; hooks hold state/effects; `lib/` pure functions (unit-tested).
- No pass-through wrappers (delete). Exception: kit's thin wrappers over `@rn-primitives` (stable import path).
- One component per file, except kit file porting a web component family (`card.tsx`: `Card`, `CardHeader`, `CardContent`): keeps web exports. Too long → split by responsibility, not line count.
- Non-kit slice with own button/input/dialog/primitive, or passing kit component classes the web call site does not → finding; missing piece should have been reported.

## React Native
- Preview runs same code as phone: no `*.web.ts(x)`, no `Platform.OS === 'web'` unless task says; no web-only APIs (`window`, `document`, `localStorage`, DOM events).
- iOS/Android difference: `Platform.select` or platform files + comment why.
- `FlashList` items: stable key from data, never index. List never inside same-direction `ScrollView`.
- Images declare size or aspect ratio.
- Interactive elements: accessibility role + label; decorative images hidden from screen readers.
- Effects clean up subscriptions, timers, listeners.

## Data and errors
- Server state in TanStack Query only; no copies in component state/stores.
- Query keys from one factory per entity (`model/query-keys.ts`); mutations invalidate by them.
- Failed API call shown as web shows it (toast, inline, error state). Background refresh fails with saved data on screen → data stays; offline → banner is the message. No empty `catch`, no silent placeholder fallback.
- Input validated with the zod schema shared by form and request.

## Security
- Credentials only in secure storage. MMKV and AsyncStorage (saved query cache; AsyncStorage only in Expo Go) are plain: readable by anyone holding phone.
- Every external link (Watch, Attend, tickets, socials, any API URL) opens via `openLink` from `@/shared/lib/open-link`; `getOpenableUrl` decides if value is a link. Rejected value (API sometimes sends text like `Paramount`) shown as text, as web does. No direct `Linking.openURL` or `expo-web-browser`; no second helper. Helper unmerged → report need.
- Uploads checked for type and size before send, by web's file rules.
- Dependency task pins exact versions, except Expo-managed packages (Expo's `~`, so `npx expo install --check` passes). Check each new package for known vulnerabilities and maintenance.
- Change under `.github/`: pin every action to full commit SHA, version tag as trailing comment.

## Tests
- Test behaviour through slice's public API, not internals. Test that passes with feature deleted is not a test.
- Diff weakening/skipping/deleting existing test = blocker unless task file asks.

## Comments
- Comment the why a reader trips over. No restating code, section banners, commented-out code.
