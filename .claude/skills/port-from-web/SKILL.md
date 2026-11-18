---
name: port-from-web
description: Translate a slice of the production website (Next.js, in reference/web) into the same slice of the React Native app. Use when a task ports a route, view, widget, feature, entity, hook or util from the web, before writing its code.
---

# Port from web: one web slice becomes one app slice

The app mirrors production greyball.com at phone width, slice for slice. A port keeps the slice's
name, shape, behaviour, copy and tests, and changes only what the platform forces. The web code is in
the work folder at `reference/web` (greyball-landing `main`, read-only; the work folder is
`greyball-mobile-work`, beside the repo, path in your brief). Read it with Read, Grep and Glob on
absolute paths; never `cd` into it.

## Steps

### 1. Find the slice

It sits at the same path: `src/entities/event` in the app is `reference/web/src/entities/event`. Two
paths differ: the web's providers layer `src/app/` is `src/app-shell/` here (`@/app-shell/…`; a
`src/app/` folder must never exist in the app), and the web's `src/shared/shadcn-ui/<name>` is
`src/shared/ui/<name>` here, so a ported import changes only its folder.

### 2. Read all of it

Read every file of the slice, its tests in `reference/web/src/tests/unit/`, and the shared hooks and
utils it imports. Take logic (lock rules, date formatting, validation) from this code and its tests,
never from memory. Where the web has a `*-mobile.tsx` and a `*-desktop.tsx` variant, the mobile one
is the source. Done when you can list the slice's states (loading, empty, error, locked, cancelled,
signed in or out) and where each comes from.

### 3. Look at the pictures

Open the screen's reference pictures (`reference/screens/`, see its `INDEX.md`). They show what the
classes produce at 390 px; the code alone does not.

### 4. Translate with the map below

### 5. Port the tests

Each web spec the slice has becomes `src/tests/unit/<same name>.spec.ts(x)` with the same cases and
the same expected values. Responses come from fixtures at
`src/tests/fixtures/<entity>/<operation>/<case>.json`. A case that cannot exist on native (DOM, SEO)
is dropped and named in NOTES.

### 6. Name every difference

Whatever the app does differently from the web slice, beyond the map below, goes in the task file's
Verification section. A difference the task file did not list is a question for NOTES.

## The map

| Web | App |
|---|---|
| Next route `app/(site)/x/[slug]/page.tsx` | expo-router file in the root `app/` (`app/(site)/x/[slug].tsx`), a thin file that renders the view from `src/views`; the task file names the route |
| `next/link`, `useRouter`, `usePathname`, `useSearchParams`, `redirect`, `notFound` from `next/navigation` | expo-router: `Link`, `useRouter`, `usePathname`, `useLocalSearchParams`, `router.replace`, the `+not-found` route |
| `<Button asChild><Link href="/x">Go</Link></Button>` | `<Link href="/x" asChild><Button>Go</Button></Link>`: the kit button has no `asChild` |
| `next/image` (`fill` + `sizes`) | `expo-image`, with a declared size or aspect ratio |
| shadcn / Radix components (`@/shared/shadcn-ui/*`) | the kit in `src/shared/ui` (same file names), the only source of components; a missing component or variant is reported, never built inside a feature |
| Text in a `<div>`, `<p>`, `<span>` | the kit's `Text`; SVG icons through the kit's `Icon` with a `lucide-react-native` icon |
| One `className` holding layout and text classes | split: container classes in `className`, text classes (colour, size, weight) in `textClassName` or on the `Text` |
| `localStorage` | MMKV for plain values, secure storage for anything sensitive; `sessionStorage` has no native equivalent, so the task file decides |
| `window`, `document`, DOM events, `matchMedia`, clipboard and other browser APIs | the native equivalent (React Native, an Expo module). No `*.web.ts(x)` file and no `Platform.OS === 'web'` branch unless the task file says so: the browser preview must run the phone's code |
| Server components, server prefetch, `Suspense` around a data component | a client query: the entity's TanStack Query hook, with the skeleton as its loading state |
| Server actions (`'use server'`) | a direct API call from the app through the API client, validated with the same zod schema |
| `authClient`, `authenticatedApiClient`, the session cookie | the session module (`src/shared/lib/session`) and the authenticated client in `entities/user`; no other code touches the cookie |
| External links, `mailto:`, the web's `ensureAbsoluteUrl` | `openLink` / `getOpenableUrl` from `@/shared/lib/open-link`; what it will not open is rendered as plain text. No `Linking.openURL` in a slice |
| `sonner` toasts | `sonner-native` |
| Embla carousels (`embla-carousel-react`, the shadcn `carousel`) | the kit's carousel, `src/shared/ui/carousel` (over `react-native-reanimated-carousel`) |
| Tables (`@tanstack/react-table`, `data-table`) | a `FlashList` of cards, as the web's own mobile variant shows them |
| IntersectionObserver sentinels (`use-infinite-scroll-sentinel`) | the list's `onEndReached` |
| A long or growing list rendered with `.map()` | `FlashList` with a stable key from the data |
| The page scrolling by itself | an explicit scroll container; pull-to-refresh on every list screen |
| The web footer | not a component: its links are in the menu |

For a web idiom not in this table, `references/expo/false-friends.md` lists the native equivalent
and the gotcha of each swap; where it names a different replacement than this table, this table
wins. `references/expo/native-patterns.md` holds only notes on native feel.

### Classes

The `styling` skill has the reasons; the rules for a ported class string are:

- Keep the base (unprefixed) classes exactly as the web wrote them.
- Keep `xs:` (the web's 400 px breakpoint), `min-[…]:` and `max-md:` variants as written; they apply
  at phone widths. Drop `sm:`, `md:`, `lg:`, `xl:`, `2xl:` and `xmd:`: they start at 640 px and wider.
- Drop `font-inter` (Inter is the default) and `dark:` (the app is light only). Bold italic is
  `font-bold-italic`.
- These are ignored on native, so replace them: `hover:` and `group-*` with `active:`, `disabled:`,
  `focus:` or `data-[state=…]:`; `animate-*` and `transition-*` with Reanimated in `style`; `grid`
  with flex layouts. `before:` / `after:`, `placeholder:` and `backdrop-*` have no class replacement:
  when the reference picture shows their effect, use a real element or a kit prop and say so in NOTES.
  The `styling` skill's table has the rest (`peer-*`, `has-[…]`, `[&_svg]:…`, `whitespace-nowrap`).

## Never ported

SEO and web plumbing stay on the web: page metadata (`metadata`, `generateMetadata`,
`buildEntityMetadata`), OpenGraph images, structured data, sitemaps and `robots`, ISR and cache
revalidation (`revalidate` exports, `app/api/revalidate`), Google Tag Manager, and the Turnstile
widget. Leave their imports and props out of the app slice entirely.

## Production is the contract, dev is where calls go

- The web repo is production code, and production's API is the contract. Use an endpoint only if the
  production spec has it. Read a field only if the production spec lists it for that operation, or
  the web code you are porting reads it there and a recorded dev fixture shows the server sends it.
  That second case is a spec gap: the contract type gets a `// spec gap: …` comment and a test on the
  fixture (`CLAUDE.md`, API contract; `reference/api/DECISIONS.md` rule 1).
- Every call the app and its tests make goes to the dev API
  (`https://dev.api.greyball.com/api/v1`, from `EXPO_PUBLIC_API_URL`). The production host
  `api.greyball.com` is never called by ported code (the `task` skill, rule 9, has the exceptions).
- What only dev's responses show is not used. A breaking difference between dev and production is
  reported in NOTES, not coded around.
- Native code has no origin, so every request needs the absolute base URL from config; a relative
  `fetch('/api/…')` copied from the web fails.
