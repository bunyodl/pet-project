---
name: port-from-web
description: Translate a slice of the production website (Next.js, in reference/web) into the same slice of the React Native app. Use when a task ports a route, view, widget, feature, entity, hook or util from the web, before writing its code.
---

# Port from web: web slice → app slice

App mirrors prod greyball.com at phone width, slice for slice. Keep slice name, shape, behaviour, copy, tests; change only what platform forces. Web code: `reference/web` in work folder `greyball-mobile-work` (greyball-landing `main`, read-only, path in brief). Read with Read/Grep/Glob, absolute paths; never `cd` there.

## Steps
1. **Find slice**: same path (`src/entities/event` → `reference/web/src/entities/event`). Differs: web `src/app/` → `src/app-shell/` (`@/app-shell/...`; never `src/app/`); web `src/shared/shadcn-ui/<name>` → `src/shared/ui/<name>` (import changes only folder).
2. **Read all**: every slice file, its tests in `reference/web/src/tests/unit/`, shared hooks/utils it imports. Logic (lock rules, date format, validation) from this code + tests, never memory. `*-mobile.tsx` vs `*-desktop.tsx`: mobile is source. Done: you can list slice states (loading, empty, error, locked, cancelled, signed in/out) and their source.
3. **Pictures**: screen's reference pictures (`reference/screens/`, `INDEX.md`) show what classes produce at 390 px; code alone does not.
4. **Translate** with map below.
5. **Port tests**: each web spec → `src/tests/unit/<same name>.spec.ts(x)`, same cases + expected values. Responses from fixtures `src/tests/fixtures/<entity>/<operation>/<case>.json`. Case impossible on native (DOM, SEO) → drop, name in NOTES. (Feature-only test rule: `docs/guardrails.md`.)
6. **Name every difference** beyond the map in task file Verification. Unlisted difference → question in NOTES.

## Map
| Web | App |
|---|---|
| Next route `app/(site)/x/[slug]/page.tsx` | expo-router file in root `app/` (`app/(site)/x/[slug].tsx`): thin, renders view from `src/views`; task file names route |
| `next/link`, `useRouter`, `usePathname`, `useSearchParams`, `redirect`, `notFound` (`next/navigation`) | expo-router: `Link`, `useRouter`, `usePathname`, `useLocalSearchParams`, `router.replace`, `+not-found` route |
| `<Button asChild><Link href="/x">Go</Link></Button>` | `<Link href="/x" asChild><Button>Go</Button></Link>` (kit button has no `asChild`) |
| `next/image` (`fill` + `sizes`) | `expo-image`, declared size or aspect ratio |
| shadcn/Radix (`@/shared/shadcn-ui/*`) | kit `src/shared/ui` (same file names), only component source; missing component/variant → report, never build in a feature |
| Text in `<div>`, `<p>`, `<span>` | kit `Text`; SVG icons via kit `Icon` with `lucide-react-native` icon |
| One `className` with layout + text classes | split: container classes in `className`; text classes (colour, size, weight) in `textClassName` or on `Text` |
| `localStorage` | MMKV via `src/shared/lib/offline/storage.ts` (plain; AsyncStorage in Expo Go), secure storage (sensitive); `sessionStorage` no equivalent, task file decides |
| `window`, `document`, DOM events, `matchMedia`, clipboard, browser APIs | native equivalent (RN, Expo module). No `*.web.ts(x)`, no `Platform.OS === 'web'` unless task says (preview must run phone's code) |
| Server components, server prefetch, `Suspense` around data component | client query: entity's TanStack Query hook, skeleton = loading state |
| Server actions (`'use server'`) | direct API call via API client, same zod schema |
| `authClient`, `authenticatedApiClient`, session cookie | session module (`src/shared/lib/session`) + authenticated client in `entities/user`; no other code touches cookie |
| External links, `mailto:`, web `ensureAbsoluteUrl` | `openLink`/`getOpenableUrl` from `@/shared/lib/open-link`; unopenable → plain text. No `Linking.openURL` in a slice |
| `sonner` toasts | `sonner-native` |
| Embla carousels (`embla-carousel-react`, shadcn `carousel`) | kit carousel `src/shared/ui/carousel` (over `react-native-reanimated-carousel`) |
| Tables (`@tanstack/react-table`, `data-table`) | `FlashList` of cards, as web's mobile variant |
| IntersectionObserver sentinels (`use-infinite-scroll-sentinel`) | list `onEndReached` |
| Long/growing list with `.map()` | `FlashList`, stable key from data |
| Page scrolling by itself | explicit scroll container; pull-to-refresh on every list screen |
| Web footer | not a component: links in menu |

Idiom not in table: `references/expo/false-friends.md` (native equivalent + gotcha per swap; table wins on conflict). `references/expo/native-patterns.md`: native-feel notes only.

### Classes (reasons: `styling` skill)
- Keep base (unprefixed) classes exactly as web wrote them.
- Keep `xs:` (web's 400 px breakpoint), `min-[...]:`, `max-md:`. Drop `sm:`, `md:`, `lg:`, `xl:`, `2xl:`, `xmd:` (640 px+).
- Drop `font-inter` (Inter default) and `dark:` (light only). Bold italic = `font-bold-italic`.
- Ignored on native, replace: `hover:`, `group-*` → `active:`, `disabled:`, `focus:`, `data-[state=...]:`; `animate-*`, `transition-*` → Reanimated in `style`; `grid` → flex. `before:`/`after:`, `placeholder:`, `backdrop-*`: no class replacement; reference shows effect → real element or kit prop, say so in NOTES. Rest (`peer-*`, `has-[...]`, `[&_svg]:...`, `whitespace-nowrap`): `styling` table.

## Never ported
SEO/web plumbing: page metadata (`metadata`, `generateMetadata`, `buildEntityMetadata`), OpenGraph images, structured data, sitemaps, `robots`, ISR/cache revalidation (`revalidate` exports, `app/api/revalidate`), Google Tag Manager, Turnstile widget. Leave their imports/props out entirely.

## Contract
Contract rules: `docs/api-contract.md`, `reference/api/DECISIONS.md` rule 1; web repo is prod code, prod API is contract. Calls go to dev API (`EXPO_PUBLIC_API_URL`); ported code never calls `api.greyball.com` (exceptions: `task` skill rule 8). Dev-only response shapes unused; dev/prod breaking difference → NOTES, no workaround. Native has no origin: absolute base URL from config; relative `fetch('/api/...')` from web fails.
