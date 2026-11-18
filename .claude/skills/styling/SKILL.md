---
name: styling
description: Uniwind conventions for the greyball-mobile app - tokens, container and text classes, the radius scale, cn() and cva, fonts, the greyball corner shape, shadows and glows, and what Uniwind ignores on native. Use before writing or porting any className, colour, radius, font or shadow.
---

# Styling: Uniwind + web's tokens

Tailwind classes via Uniwind, same token names as website: web class means same here. Goal: prod greyball.com look at phone width, light theme only.

## Tokens
- All in `src/global.css`, ported from `reference/web/app/globals.css` (work folder). Web class names: `bg-background`, `text-foreground`, `bg-primary`, `border-border`, `text-tone-4`, `bg-surface-3`, `border-line-1`, `text-fighter-won`, ...
- `src/global.css` belongs to GM-007: read, never edit in feature/kit task. Token web has and it lacks → line in NOTES. Has `@source '../app'` (routes in root `app/`, outside `src/`).
- Colour that counts = rendered OKLCH value in web `:root`; hex in comment may be stale.
- Light only: skip `dark:` and web `.dark` block.

## No hard-coded colours
Every colour a token class. No hex/`rgb()`/`oklch()` in `className` (`text-[#9DA3AE]`), `style` prop or constant. Icon colour from `text-*` class on kit `Icon`.

## Container vs text classes
Native styles do not inherit: `text-*`/`font-*` on a `View` never reaches inner `Text`. Kit components split:
- `className`: container (layout, size, background, border, radius, shadow).
- `textClassName`: inner text (colour, size, weight).
Text = kit `Text` (`@/shared/ui/text`); icons = kit `Icon` (`@/shared/ui/icon`, `lucide-react-native` icon in `as`). Porting: sort each class into one prop.

## Line height
Percentage line heights unitless: `leading-[140%]` → `leading-[1.4]` (RN ignores % `lineHeight`).

## Radius (web overrides scale)
`--radius: 1rem`, four derived steps; larger than Tailwind defaults:
| Class | Radius |
|---|---|
| `rounded-sm` | 12 |
| `rounded-md` | 14 |
| `rounded-lg` | 16 |
| `rounded-xl` | 20 |
| `rounded-2xl` | 16 (not overridden; smaller than `rounded-xl`) |
Copy web's radius class as written; "fixing" `rounded-xl` to `rounded-2xl` shrinks corner.

## Greyball corner shape
Asymmetric: top-left 12, top-right 4, bottom-left 4, bottom-right 12 at phone width (web's 16 px version starts at 768 px, not ours). Web utility `greyball-border`, via button `shape="greyball"` (`rounded-none greyball-border`). Use kit button `greyball` shape, or `greyball-border` class elsewhere. Never rebuild from four radius classes.

## Composing
- `cn()` from `@/shared/utils/cn` (clsx + tailwind-merge), caller's `className` last: `cn('rounded-lg bg-card p-4', className)`. Resolves font classes (last wins) and `rounded-*` vs `rounded-none greyball-border`.
- Custom utility vs Tailwind class: CSS cascade decides, not class order.
- Variants = `cva` as web shadcn files: `variant`, `size`, `shape`, `defaultVariants`. New look for kit component = new kit variant (`src/shared/ui`, kit task), never override pile at call site. Feature task needing missing variant → report.

## Fonts
- Only Inter and Manrope bundled. Weight class picks font file; nothing sets `fontWeight`: `font-normal` (Inter 400, default), `font-medium` (500), `font-semibold` (600), `font-bold` (700), `font-bold-italic` (Inter 700 italic), `font-manrope` (Manrope 400, one About-page paragraph). GM-007 defines them.
- `font-inter` undefined: drop from ported strings.
- Web `font-verdana` on masked password dots not ported (native secure field draws own). Raleway declared on web, unused (logo = SVG). Other font family in a web class → NOTES, never substitute.

## Shadows and glows
From classes, not `shadow*`/`elevation` style props:
- Tailwind scale: `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`.
- Token arbitrary shadows: `shadow-[0px_1px_2px_0px_var(--shadow-soft)]`, `shadow-[0px_4px_50px_0px_var(--shadow-overlay)]`.
- Glows: `your-pick-glow`, `prediction-banner-success-glow`, `prediction-banner-error-glow` (web applies the two only below 768 px, so they apply here), XP/NP badges `badge-success`, `badge-error` (gradient fill + edge + glow in one utility).
Same class names; `src/global.css` defines utilities.

## Ignored on native (Uniwind free tier, silently)
| Ignored | Use |
|---|---|
| `animate-*`, `transition-*` | Reanimated in `style` |
| `hover:`, `group-*`, `peer-*` | `active:`, `disabled:`, `focus:`, `data-[state=...]:` on same component |
| `has-[...]`, `[&_svg]:...` | prop/context of kit component (button `hasIcon`, icon size it hands down) |
| `grid` | flex |
| `whitespace-nowrap`, `select-none` | `numberOfLines={1}` on `Text`; drop `select-none` |
| `before:`, `after:`, `placeholder:`, `backdrop-blur-*` | no class: real element or kit prop |

Breakpoints: keep `xs:`, `min-[...]:`, `max-md:`; drop `sm:`+ (`port-from-web` has the full rule).

**Proven where**: GM-007 proves each class in browser preview + compiled native style (proof table); phone confirms at first device build (GM-020). Until then use web's class and name it in NOTES if your task depends on:
- `shadow-*` scale, arbitrary shadows, glows rendering (Android above all);
- two-layer gradient + `color-mix()` in `badge-success`/`badge-error`;
- opacity modifiers on OKLCH tokens (`outline-ring/50`), 0.5 px borders.
