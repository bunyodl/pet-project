---
name: styling
description: Uniwind conventions for the greyball-mobile app - tokens, container and text classes, the kit radius scale, type styles, cn() and cva, fonts, corner shapes, shadows, and what Uniwind ignores on native. Use before writing or porting any className, colour, radius, font or shadow.
---

# Styling: Uniwind + the UI kit's tokens

Tailwind classes via Uniwind. The values are the owner's UI kit (see `docs/redesign.md`), phone width only, light theme only.

## Tokens
- All in `src/global.css` (`@theme`). `app/dev/tokens.tsx` renders every token: look there for the current names instead of copying a list.
- The kit's names win (`bg-primary`, `text-primary-text`, `bg-ink`, `text-text-muted`, `bg-surface`, `border-divider`, `text-win`, `text-loss`, `bg-scrim`, `text-on-dark`): the block "UI kit colours" in `src/global.css` has them all.
- Old scales (`surface-1..14`, `line-*`, `tone-*`, `community-*`, `prediction-*`) are legacy: use a kit token, never a new legacy one.
- A needed token that does not exist: report it; `src/global.css` is edited only by a token task. Light only: no `dark:` classes.
- A new `--text-*` token also goes into `TYPE_STYLES` in `src/shared/lib/class-names/cn.ts`, `src/shared/ui/typography-comp.tsx` and `app/dev/tokens.tsx`.

## No hard-coded colours
Every colour is a token class. No hex, `rgb()` or `oklch()` in `className` (`text-[#9DA3AE]`), `style` or a constant. Icon colour comes from a `text-*` class on kit `Icon`. Native needs the value (a lucide `fill`): read the token with `useCSSVariable` and pass it.

## Container vs text classes
Native styles do not inherit: `text-*` and `font-*` on a `View` never reach the inner `Text`. Kit components split the classes:
- `className`: container (layout, size, background, border, radius, shadow).
- `textClassName`: inner text (colour, size, weight), where the component has it.
Text is kit `Text` (`@/shared/ui/text`) or `Typography` (`@/shared/ui/typography-comp`); icons are kit `Icon` (`@/shared/ui/icon`, a `lucide-react-native` icon in `as`).

## Type styles
- Sizes are the `--text-*` tokens in `src/global.css` (`text-body`, `text-caption`, `text-page-title`, `text-number-lg`, ...). Each carries its line height and tracking.
- `Typography` variants pair a type style with a face (`variant="page-title"`); prefer them over loose classes. A new line height is a ratio: `leading-[1.4]`, never `leading-[140%]` (RN ignores a percentage).

## Radius (the kit scale)
| Class | Radius | Use |
|---|---|---|
| `rounded-xs` | 4 | bars, tiny tags |
| `rounded-sm` | 6 | tags |
| `rounded-md` | 12 | tiles, OTP box, sheet inputs |
| `rounded-lg` | 14 | option rows, toasts, inputs, score rows |
| `rounded-xl` | 16 | content cards, banners, settings group |
| `rounded-2xl` | 20 | sheet top corners, dialog |
| `rounded-pill` / `rounded-full` | full | chips, pills, avatars, switches |
The scale replaced Tailwind's defaults: a class from an old screen or from the web means something else now. Take the radius from the kit spec, not from the class name.

## Greyball corner shapes
Asymmetric corners, utilities in `src/global.css`:
- `greyball-border`: 12 / 4 / 4 / 12 (top-left, top-right, bottom-left, bottom-right). Kit button `shape="greyball"` applies it with `rounded-none`.
- `greyball-hero-border`: 20 / 6 / 6 / 20, for share cards and the Wrapped title.
- `greyball-tile-border`: 18 / 6 / 6 / 18, for the empty-state tile.
- `greyball-tile-lg-border`: 24 / 6 / 6 / 24, for the offline and server-error tiles.
- `greyball-icon-tile-border`: 24 / 8 / 8 / 24; `greyball-summary-border`: 22 / 6 / 6 / 22 (Wrapped summary card);
  `greyball-title-border`: 26 / 8 / 8 / 26 (Wrapped title card).
Never rebuild a shape from four radius classes. Write a shape as the utility plus `rounded-none`
(`greyball-border rounded-none`): `cn()` does not know the shapes, so `rounded-none` is what drops a component's own
`rounded-*` class.

## Composing
- `cn()` from `@/shared/lib/class-names/cn` (clsx + tailwind-merge), the caller's `className` last: `cn('rounded-lg bg-card p-4', className)`. It resolves font classes (last wins) and type styles against colours, never `rounded-*` against a greyball shape (see the corner shapes above).
- A custom utility against a Tailwind class: the CSS cascade decides, not the class order.
- Variants are `cva`: `variant`, `size`, `shape`, `defaultVariants`. A new look for a kit component is a new kit variant (kit task), never a pile of overrides at the call site. A feature task that needs a missing variant reports it.

## Fonts
- Inter and Manrope are bundled. The weight class picks the font file and nothing sets `fontWeight`.
- `font-normal` (Inter 400, default), `font-medium` (500), `font-semibold` (600), `font-bold` (700), `font-extrabold` (Inter 800), `font-bold-italic` (Inter 700 italic), `font-manrope` (Manrope 400), `font-display` (Manrope 800, the kit's numbers and display text).
- `font-inter` does not exist: drop it. Any other family is reported, never substituted.

## Shadows
From classes, not `shadow*` or `elevation` style props:
- Kit shadows (`@theme static`): `shadow-card`, `shadow-toast`, `shadow-sheet`, `shadow-dialog`, `shadow-title-card` (Wrapped title card), `shadow-knob`, `shadow-focus`, `shadow-selected`, `shadow-legendary` (the legendary achievement badge). Surfaces are flat and bordered: shadows only on floating things.
- Tailwind scale (`shadow-xs` to `shadow-lg`) and token arbitrary shadows (`shadow-[0px_1px_2px_0px_var(--shadow-soft)]`) still work.

## Ignored on native (Uniwind free tier, silently)
| Ignored | Use |
|---|---|
| `animate-*`, `transition-*` | Reanimated in `style` |
| `hover:`, `group-*`, `peer-*` | `active:`, `disabled:`, `focus:`, `data-[state=...]:` on the same component |
| `has-[...]`, `[&_svg]:...` | a prop or context of the kit component (button `hasIcon`, the icon size it hands down) |
| `grid` | flex |
| `whitespace-nowrap`, `select-none` | `numberOfLines={1}` on `Text`; drop `select-none` |
| `before:`, `after:`, `placeholder:`, `backdrop-blur-*` | no class: a real element or a kit prop |

Breakpoints: keep `xs:`, `min-[...]:`, `max-md:`; drop `sm:` and up (`port-from-web` has the full rule).

Not yet proven on a phone: the shadow scale on Android, opacity modifiers on OKLCH tokens (`outline-ring/50`), 0.5 px borders. Name one in the report when your task depends on it.
