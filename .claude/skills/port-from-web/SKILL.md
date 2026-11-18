---
name: port-from-web
description: Translate a slice of the production website (Next.js, in reference/web) into the same slice of the React Native app. Use when a task ports a route, view, widget, feature, entity, hook or util from the web, before writing its code.
---

# Port from web: one web slice becomes one app slice

The app mirrors production greyball.com at phone width, slice for slice. A port keeps the slice's
name, shape, behaviour, copy and tests, and changes only what the platform forces. The web code is in
the work folder at `reference/web` (greyball-landing `main`, read-only; the work folder is
`greyball-mobile-work`, beside the repo, path in your brief).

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
is the source.

Done when you can list the slice's states (loading, empty, error, locked, cancelled, signed in or
out) and where each comes from.

### 3. Look at the pictures

Open the screen's reference pictures (`reference/screens/`, see its `INDEX.md`). They show what the
classes produce at 390 px; the code alone does not.

### 4. Translate with the map below

### 5. Port the tests

Each web spec the slice has becomes `src/tests/unit/<same name>.spec.ts(x)` with the same cases and
the same expected values. A case that cannot exist on native (DOM, SEO) is dropped and named in NOTES.

### 6. Name every difference

Whatever the app does differently from the web slice, beyond the map below, goes in the task file's
Verification section. A difference the task file did not list is a question for NOTES.

## The map

| Web | App |
|---|---|
| Next route `app/(site)/x/[slug]/page.tsx` | expo-router file in `app/` (`app/(site)/x/[slug].tsx`), a thin file that renders the view from `src/views`; the task file names the route |
| `next/link`, `useRouter`, `usePathname`, `useSearchParams`, `redirect`, `notFound` from `next/navigation` | expo-router: `Link`, `useRouter`, `usePathname`, `useLocalSearchParams`, `router.replace`, the `+not-found` route |
| `next/image` (`fill` + `sizes`) | `expo-image`, with a declared size or aspect ratio |
| shadcn / Radix components (`@/shared/shadcn-ui/*`) | the kit in `src/shared/ui` (same file names); a missing component or variant is reported, never built inside a feature |
| `lucide-react` icons | `lucide-react-native` |
| Tailwind classes | the same base classes through Uniwind; see "Classes" below and the `styling` skill |
| `localStorage` | MMKV for plain values, secure storage for anything sensitive; `sessionStorage` has no native equivalent, so the task file decides |
| `window`, `document`, DOM events, `matchMedia`, clipboard and other browser APIs | the native equivalent (React Native, an Expo module); web-only code may live only in `*.web.ts(x)` files |
| Server components, server prefetch, `Suspense` around a data component | a client query: the entity's TanStack Query hook, with the skeleton as its loading state |
| Server actions (`'use server'`) | a direct API call from the app through the API client, validated with the same zod schema |
| `authClient`, `authenticatedApiClient`, the session cookie | the session module (`src/shared/lib/session`) and the authenticated client in `entities/user`; no other code touches the cookie |
| `sonner` toasts | `sonner-native` |
| Embla carousels (`embla-carousel-react`, the shadcn `carousel`) | `react-native-reanimated-carousel` |
| Tables (`@tanstack/react-table`, `data-table`) | a `FlashList` of cards, as the web's own mobile variant shows them |
| IntersectionObserver sentinels (`use-infinite-scroll-sentinel`) | the list's `onEndReached` |
| A long or growing list rendered with `.map()` | `FlashList` with a stable key from the data |
| The page scrolling by itself | an explicit scroll container; pull-to-refresh on every list screen |
| The web footer | not a component: its links (Privacy, Terms, About, socials) are in the menu |

For any web idiom not in this table, `references/expo/false-friends.md` lists the native equivalent
and, more useful, the gotcha of each swap; where it names a different replacement than this table,
this table wins. `references/expo/native-patterns.md` is worth reading only for its "Feel" section.

### Classes

- Keep the base (unprefixed) classes exactly as the web wrote them.
- Drop `sm:`, `md:`, `lg:`, `xl:`, `2xl:` and `xmd:` variants: they start at 640 px and wider.
- `max-md:` variants apply below 768 px, so they apply on a phone: keep the utility, without the
  prefix.
- `xs:` (the web's 400 px breakpoint) and `min-[350px]:` fall inside phone widths, and the app is
  phone-only: keep them as written if Uniwind supports the variant, and otherwise report it in NOTES.
  Whether it does is unverified until GM-007.
- `hover:` has no meaning on touch: use the pressed state (`active:`) where the reference shows one.
- `dark:` variants are dropped: the app is light only.

## Never ported

SEO and web plumbing stay on the web: page metadata (`metadata`, `generateMetadata`,
`buildEntityMetadata`), OpenGraph images, structured data, sitemaps and `robots`, ISR and cache
revalidation (`revalidate` exports, `app/api/revalidate`), Google Tag Manager, and the Turnstile
widget. Leave their imports and props out of the app slice entirely.

## Production is the contract, dev is where calls go

- The web repo is production code, and the production API spec is the contract: use only endpoints
  and fields that spec has, and where the web's hand-written types are looser than the spec, the spec
  wins.
- Every call the app and its tests make goes to the dev API
  (`https://dev.api.greyball.com/api/v1`, from `EXPO_PUBLIC_API_URL`). The production host
  `api.greyball.com` is never called by ported code (the `task` skill, rule 9, has the exceptions).
- A dev-only endpoint or field is not used. A breaking difference between dev and production is
  reported in NOTES, not coded around.
- Native code has no origin, so every request needs the absolute base URL from config; a relative
  `fetch('/api/…')` copied from the web fails.
