# Performance

One measured pass on the laptop (2026-12-23, base `feat/wave-6` 76961fd): offline `expo export --source-maps` builds with
the preview settings (development variant, dev routes on), no EAS. Phone numbers: "Phone-only checks" at the end.
- Bundle: `node scripts/with-slot.mjs bundle 1 -- npx expo export --platform web --source-maps --output-dir <dir>` (or
  `--platform android`), then `node scripts/perf/bundle-report.mjs <dir> [--top 25]` (markdown on stdout).
- Interactions, start-up: `node scripts/perf/measure-preview.mjs <web export dir>` (390x844, 4x CPU; ends with `/dev/perf`).

## Bundle
| | Web | Android (Hermes) | Android, tree shaking on |
|---|---|---|---|
| JS total | 9,247 KB in 70 files (`__common` 5,491, `_layout` 1,653, `entry` 1,259) | 10,658 KB, one `.hbc` | 7,912 KB |
| `lucide-react-native` | 2,182 KB (23.6 %) | 1,301 KB (12.5 %) | 39 KB (0.5 %) |
| Sentry (core, conventions, react-native, replay, browser) | 1,445 KB (15.6 %) | 587 KB and more | |
| expo + expo-router | 724 KB (7.8 %) | 667 KB (6.4 %) | 641 KB |
| `react-native-reanimated` + worklets | 673 KB (7.3 %) | 403 KB (3.9 %) | 401 KB |
| `zod` (64 locale modules: 292 KB on web) | 528 KB (5.7 %) | 319 KB (3.1 %) | 343 KB |
| react-native (web: react-native-web) / react-native-svg | 311 / 54 KB | 501 / 102 KB | 483 / 108 KB |
| App: views / widgets / features / shared / entities / app-shell | 461 / 428 / 429 / 281 / 45 / 10 KB | 305 / 287 / 339 / 149 / 41 / 8 KB | |
| `app/dev` (dev routes) | 90 KB (1.0 %) | 57 KB (0.5 %) | 59 KB |
| `src/shared/api/mock` (mock data) | 50 KB (0.5 %) | 37 KB (0.4 %) | 37 KB |
| Hermes tables (strings, debug info) | | 3,821 KB (36.6 %) | 2,944 KB |
| Largest assets | Inter TTF x5 (334-340 KB each), Manrope TTF x2 (96 KB each), CSS 76 KB | same fonts | |

GM-408's 9.48 MB is this web bundle (9,247 KiB). `app/dev` plus mock data are 1.5 % of the web JS and 0.9 % of the Android
JS; keeping them out of Stage/Prod stays GM-408's fix-wave item. Findings over 5 %, none with a one-line fix:
- **`lucide-react-native` ships every icon** (barrel import in 155 files, 75 icons used). Metro tree-shakes only with
  `EXPO_UNSTABLE_METRO_OPTIMIZE_GRAPH=1 EXPO_UNSTABLE_TREE_SHAKING=1`; with both, Android went 10,658 KB to 7,912 KB (-26 %),
  lucide 1,301 KB to 39 KB, but the web export fails (`react-native-view-shot` web needs `html2canvas-pro`, not installed).
  Proposals, each its own task: (a) icons by path, `lucide-react-native/icons/<name>` (the package exports it), a codemod
  over 155 files, stable everywhere; (b) the unstable flags for native builds in `eas.json` after a device test. (a) is safer.
- **`zod` carries all 64 locales** (292 KB on web): `zod`, `zod/mini` and `zod/v4/core` all re-export `locales`, and tree
  shaking kept them on Android. Proposal: accept.
- **Sentry is 15.6 % of the web JS** (`@sentry/conventions` alone 341 KB). Proposal for GM-501's owner: check whether web
  needs the replay and browser integrations; native carries less.
- Fonts: 1.8 MB of TTF load at start (`useFonts`). R76: embedding them at build time is only proposed here.

## Lists
FlashList 2 sizes items itself (no `estimatedItemSize` prop in 2.3.2). The React Compiler memoises `renderItem`, row props
and constant inline objects, so no manual memo was added. No key uses the index; non-virtualised lists are bounded.

| List | Kind | Key (from data) | `getItemType` | Remote images per row |
|---|---|---|---|---|
| Events hub | FlashList | `month-<label>`, `<kind>-<event id>` | yes (month, featured, event) | event row 0, featured card 1 poster |
| Explore events | FlashList | week key, event id | yes (week, event) | 1 thumb poster |
| Explore fighters | FlashList | slug | one kind | 1 avatar |
| Explore organizations | FlashList | slug | one kind | 1 logo (`recyclingKey` set) |
| Search | FlashList | `<kind>-<id>`, `title-<kind>` | yes (title, result) | 1 avatar |
| Leaderboard | FlashList | `userId` | one kind | 0 (initials) |
| My predictions | FlashList | `<status>-<fight id>`, `card-<fight id>` | **added** (pick, card) | pick 1 avatar |
| Achievements | ScrollView + map | entry id; 50 mock entries, 3 columns | n/a | 0 |
| Notifications | ScrollView + map | item id; mock feed, a few rows | n/a | 0 |
| Follow lists (Saved, profile preview) | map | slug; preview capped at 10 | n/a | 1 avatar or mark |
| Event fight card | map in ScrollView | fight id; prelims folded to 3 | n/a | 2 avatars per bout |

## Images
Every remote image is `expo-image` with `contentFit` in a fixed box (`EventPoster`, `Avatar`, `HeroPortrait`, both org
logos); `cachePolicy` is the default, `disk`. In recycled lists the logo sets `recyclingKey`, `AvatarImage` is keyed by `src`
(same effect); `EventPoster` has neither, so a recycled Explore events row can show the old poster on native. Kit proposal:
`recyclingKey={src}` in `src/shared/ui/event-poster.tsx` (not changed here). At 3x: hero 390x300 pt (1170x900 px), thumb
64x84 pt (192x252 px), avatar 34-64 pt (102-192 px), portrait 230x300 pt (690x900 px), logo 52/88 pt (156/264 px).

The 10 largest remote images in the fixtures (33 URLs, one ranged GET each, `Range: bytes=0-131071`, desktop Chrome user
agent; bytes from `Content-Range`, pixels from the file header):

| Field | Host / path | Pixels | Bytes | Shown at | Note |
|---|---|---|---|---|---|
| `bannerURI` | uploaded-files `/events/banners/…RP9Y.png` | 2196x1237 | 4,937 KB | hero 1170x900 | PNG photo, about 2x too wide |
| `posterURI` | uploaded-files `/events/posters/…JRW8.jpg` | 1029x1286 | 1,648 KB | card / thumb | PNG data under a `.jpg` name |
| `posterURI` | uploaded-files `/events/posters/…K3RY.jpg` | 569x792 | 765 KB | card / thumb | PNG data under a `.jpg` name |
| `fightPicURI` | files `/fighters/…GE8.jpeg` | 1400x1731 | 749 KB | avatar 156 px, portrait 690x900 | 9x the avatar size |
| `bannerURI` | files `/events/…CGA.jpeg` | 1286x447 | 605 KB | hero | |
| `bannerURI` | files `/events/…SR8.jpeg` | 1286x447 | 289 KB | hero | |
| `logoURI` | uploaded-files `/organizations/logos/…BRG.jpg` | 490x383 | 276 KB | 156-264 px | PNG data under a `.jpg` name |
| `posterURI` | files `/events/…YCH.jpeg` | 1080x1080 | 258 KB | card / thumb | |
| `profilePicURI` | files `/fighters/…0RG.jpeg` | 610x635 | 192 KB | avatar 156 px | 4x the avatar size |
| `posterURI` | files `/events/…BEP.jpeg` | 640x800 | 178 KB | card / thumb | |

Proposal for the backend (R76: source resizing is only proposed): resized JPEG or WebP variants, for example 1200 px wide
for heroes and banners, 400 px for list posters, 200 px for avatars and logos. The 4.9 MB banner alone outweighs (a).

## Interactions (web preview, 4x CPU throttle)
`measure-preview.mjs` on the export before (`perf-web`) and after (`perf-web-after`: start-up marks, `getItemType`), last
of three runs each. Long tasks over 50 ms; jank = frames over 33 ms.

| Route | Load: long tasks, longest ms (before) | (after) | Scroll: px, long tasks, jank (before) | (after) | Tab switch ms (before) | (after) |
|---|---|---|---|---|---|---|
| Home | 11, 1454 | 10, 1024 | 0 px (see below) | 0 px | no tabs | |
| Events hub | 6, 242 | 5, 220 | 111 px, 0, 0 | 111 px, 0, 0 | 144 | 212 |
| Event | 3, 172 | 4, 241 | 521 px, 0, 0 | 521 px, 0, 0 | 259 | 288 |
| Explore fighters | 5, 241 | 6, 281 | 1328 px, 1 (142 ms), 2 | 1142 px, 1 (186 ms), 2 | no tabs | |
| Leaderboard | 6, 354 | 8, 485 | 1600 px, 0, 10 | 1600 px, 3, 8 | 346 | 1628 |
| Achievements | 9, 253 | 9, 358 | 1600 px, 1, 1 | 1600 px, 0, 0 | no tabs | |

Runs vary more than before/after (one export's Leaderboard tab switch: 1,568, 264, 346 ms). Scroll is smooth (about 60 fps);
the cost is load, worst on Home, the first page (longest task 1.0-1.5 s running the 5.5 MB `__common` chunk): the bundle,
not a screen. Home did not scroll (cause not found); Leaderboard scroll janks without long tasks: phone check. No fix made.

## Start-up
`startup-marks.ts` records `performance.now()` marks when dev routes are on: JS start (root layout evaluated), providers
mounted (`AppProviders`), fonts ready (`FontsProvider`), first route rendered (`RootStack`), first data painted (first query
success outside `dev` keys); `/dev/perf` adds saved-copy size, query count, JS engine, `__DEV__`. Web, opened cold at 4x:
668, 711, 1,046, 1,049, 1,379 ms in that order; saved copy 50,975 characters, 2 queries, Browser, not a dev bundle. Fonts: 335 ms.

## Animations and clocks
- Launch, Unlock and Wrapped animate with Reanimated shared values (UI thread); the Home featured card has no loop of its
  own (kit skeleton and pulse on Reanimated, a once-a-minute `now`). Only timer near motion: the launch reduced-motion hold.
- `useNow` each second: `ScoreRoundContent`, `FightLiveBanner`, two resend cooldowns. All leaves but `ScoreRoundContent`,
  whose unchanged children (`ScoringView`, `RoundStatsSlot`, `LockCta`) the compiler keeps: no move needed.

## Changes
- My predictions `getItemType={item => item.kind}` (code read): pick and scorecard rows differ but shared one recycle pool.
- Start-up marks and `/dev/perf` (one mark line each in `app/_layout.tsx`, app-shell `providers/index.tsx`,
  `fonts-provider.tsx`, `navigation/root-stack.tsx`; a no-op when dev routes are off) and the `scripts/perf/` pair.

## Phone-only checks (the owner's phone, release build)
- Cold start to first route and first data on iPhone and Android (`/dev/perf` in a Stage build with dev routes).
- Scroll at 60 fps (120 on ProMotion) on Events hub, Explore fighters and Leaderboard, with real images and memory.
- Recycled Explore events rows: does an old poster flash before the new one? Launch, Unlock, Wrapped under load and with
  reduced motion; Hermes load time once a lucide proposal is built.
