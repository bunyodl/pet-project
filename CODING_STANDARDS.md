# Coding standards

Builders read this before their final `pnpm verify`; reviewers judge a diff by it. `CLAUDE.md` applies too, and its rules are not repeated here. These are the judgement calls a linter cannot make; a rule a machine can check belongs in `biome.json`, a hook or CI instead. New rules come from repeated review findings (the `retro` skill).

## Parity with the web

- The app does what production greyball.com does at phone width: same content, same order, same states (loading, empty, error, locked, cancelled), same copy. A difference must be listed in the task file. Why: the owner checks every screen against the site.
- Logic is ported by reading the web slice of the same name, and the web's tests for it are ported with it. Rules (prediction lock, date formatting, validation) are not re-derived from memory. Why: these rules have edge cases the web already paid for.
- Web-only code is not ported: SEO metadata, OG images, structured data, sitemaps, server prefetching, the revalidate webhook, GTM, the Turnstile widget.

## Module design

- A slice exposes a small public API through its barrel and hides the rest. If a caller needs to know how something works inside, the interface is wrong.
- Components render; hooks hold state and effects; `lib/` holds pure functions. Pure functions get unit tests.
- No pass-through wrappers: a function or component that only forwards its arguments is deleted. The kit's thin wrappers over `@rn-primitives` are not pass-throughs: they give the kit its stable import path.
- One component per file, except a kit file that ports a web file exporting a component family (`card.tsx` with `Card`, `CardHeader`, `CardContent`): it keeps the web's exports, so ported imports change only their folder. A component that has grown too long is split by responsibility, not cut at a line count.
- A slice outside the UI kit that contains its own button, input, dialog or other primitive, or passes a kit component classes that the web's call site does not pass, is a finding: the missing piece should have been reported.

## React Native specifics

- The browser preview must run the same code as the phone, because reviewers compare the preview with the site. So: no `*.web.ts(x)` file and no `Platform.OS === 'web'` branch unless the task says so, and no web-only APIs (`window`, `document`, `localStorage`, DOM events).
- A difference between iOS and Android goes through `Platform.select` or platform files, with a comment saying why the platforms differ.
- Every `FlashList` item has a stable key from data, never the index. A list never sits inside a `ScrollView` of the same direction.
- Images declare their size or aspect ratio so layout does not jump.
- Interactive elements have an accessibility role and label; decorative images are hidden from screen readers.
- Effects clean up subscriptions, timers and listeners.

## Data and errors

- Server state lives in TanStack Query. No copies of server data in component state or stores.
- Query keys come from one key factory per entity (`model/query-keys.ts`, as on the web). Mutations invalidate by those keys.
- An API call that fails is shown to the user the way the web shows it (toast, inline message or error state). When a background refresh fails while saved data is on screen, the data stays; offline, the banner is the message. No empty `catch`, no silent fallback to placeholder data.
- User input is validated with the zod schema shared by the form and the request.

## Security

- A credential is stored only in secure storage. MMKV and the saved query cache are plain storage: treat everything in them as readable by anyone holding the phone.
- Every external link (Watch, Attend, tickets, socials, any URL from API data) is opened with `openLink` from `@/shared/lib/open-link`, and `getOpenableUrl` decides whether a value is a link at all. A value it rejects (the API sometimes sends plain text, such as `Paramount`, where a URL is expected) is shown as text, as the web does where it has no link. Nothing else calls `Linking.openURL` or the browser module (`expo-web-browser`) directly, and no slice has a second helper. Until the helper has merged, the need is reported.
- Uploads are checked for type and size before sending, by the web's file rules.
- A dependency task pins exact versions, except Expo-managed packages, which keep Expo's `~` range so that `npx expo install --check` passes. It checks each new package for known vulnerabilities and for maintenance before adding it.
- A change under `.github/` pins every action to a full commit SHA, with the version tag as a trailing comment.

## Tests

- Test behaviour through the public API of a slice, not its internals. A test that would still pass with the feature deleted is not a test.
- A diff that weakens, skips or deletes an existing test is a blocker unless the task file asks for that change.

## Comments

- Comment the why a reader would trip over. Do not restate the code, add section banners or leave commented-out code.
