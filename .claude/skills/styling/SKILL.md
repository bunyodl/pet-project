---
name: styling
description: Uniwind conventions for the greyball-mobile app - tokens, container and text classes, the radius scale, cn() and cva, fonts, the greyball corner shape, shadows and glows, and what Uniwind ignores on native. Use before writing or porting any className, colour, radius, font or shadow.
---

# Styling: Uniwind with the web's tokens

The app is styled with Tailwind classes through Uniwind, using the same token names as the website,
so a class copied from a web component means the same thing here. The goal is the look of production
greyball.com at phone width, light theme only.

## Tokens

- All tokens live in `src/global.css`, ported from the web's `app/globals.css`
  (`reference/web/app/globals.css` in the work folder). Class names are the web's: `bg-background`,
  `text-foreground`, `bg-primary`, `border-border`, `text-tone-4`, `bg-surface-3`, `border-line-1`,
  `text-fighter-won`, and so on.
- `src/global.css` belongs to GM-007. Read it; never edit it in a feature or kit task. A token the
  web has and `src/global.css` lacks is a line in NOTES. It carries `@source '../app'`, because the
  routes live in the root `app/` folder, outside `src/`.
- The colour that counts is the rendered OKLCH value in the web's `:root`. The hex in the comment
  beside it can be stale.
- Light only: skip `dark:` variants and the web's `.dark` block.

## No hard-coded colours

Every colour is a token class. No hex, `rgb()` or `oklch()` in a `className` (`text-[#9DA3AE]`), in a
`style` prop or in a constant. An icon takes its colour from a `text-*` class on the kit's `Icon`.

## Two class props: container and text

Styles do not inherit on native: a `text-*` or `font-*` class on a `View` never reaches the `Text`
inside it. So every kit component splits its classes:

- `className` styles the container: layout, size, background, border, radius, shadow.
- `textClassName` styles the text inside: colour, size, weight.

Text is always the kit's `Text` (`@/shared/ui/text`), icons the kit's `Icon` (`@/shared/ui/icon`, with
a `lucide-react-native` icon in `as`). When you port a web class string, sort each class into one of
the two props.

## Radius: the web overrides the scale

The web sets `--radius: 1rem` and derives four steps from it, so these classes are larger than
Tailwind's defaults:

| Class | Radius |
|---|---|
| `rounded-sm` | 12 |
| `rounded-md` | 14 |
| `rounded-lg` | 16 |
| `rounded-xl` | 20 |
| `rounded-2xl` | 16 (not overridden, so it is smaller than `rounded-xl`) |

Copy the web's radius class as written; "fixing" `rounded-xl` to `rounded-2xl` shrinks the corner.

## The greyball corner shape

The brand shape is asymmetric: top-left 12, top-right 4, bottom-left 4, bottom-right 12 at phone
width (the web's 16 px version starts at 768 px and is not ours). On the web it is the utility
`greyball-border`, used through the button's `shape="greyball"` (`rounded-none greyball-border`). Use
the kit button's `greyball` shape, or the `greyball-border` class on other elements. Never rebuild it
from four radius classes.

## Composing classes

- Merge with `cn()` from `@/shared/utils/cn` (clsx + tailwind-merge), caller's `className` last:
  `cn('rounded-lg bg-card p-4', className)`. It also resolves the font classes below against each
  other (the last one wins) and `rounded-*` against `rounded-none greyball-border`.
- Between other custom utilities and Tailwind classes, the CSS cascade decides, not the order of
  classes in `className`.
- Variants are `cva` definitions, as in the web's shadcn files: `variant`, `size`, `shape` with
  `defaultVariants`. A new look for a kit component is a new variant in the kit (`src/shared/ui`, a
  kit task), never a pile of overrides at the call site. A feature task that needs a missing variant
  reports it.

## Fonts

- Only Inter and Manrope are bundled. The weight class selects the font file, and nothing sets
  `fontWeight`: `font-normal` (Inter 400, the default), `font-medium` (500), `font-semibold` (600),
  `font-bold` (700), `font-bold-italic` (Inter 700 italic) and `font-manrope` (Manrope 400, one
  paragraph on the About page). GM-007 defines these classes.
- `font-inter` is not defined: drop it from a ported class string.
- The web's `font-verdana` on the masked password dots is not ported: the native secure text field
  draws its own dots. Raleway is declared on the web but unused (the logo is an SVG). Any other font
  family you find in a web class is reported in NOTES, never substituted.

## Shadows and glows

The web uses these, and each must come from a class, not from `shadow*`/`elevation` style props:

- Tailwind's scale: `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`.
- Token shadows written as arbitrary values, such as
  `shadow-[0px_1px_2px_0px_var(--shadow-soft)]` and `shadow-[0px_4px_50px_0px_var(--shadow-overlay)]`.
- Glow utilities: `your-pick-glow`, `prediction-banner-success-glow`, `prediction-banner-error-glow`
  (on the web these two apply only below 768 px, so they apply here), and the XP / NP badges
  `badge-success` and `badge-error` (gradient fill, gradient edge and glow in one utility).

Use the same class names; `src/global.css` defines the utilities.

## What Uniwind ignores on native

Uniwind's free tier ignores these on a phone, silently. Use the replacement:

| Ignored | Use instead |
|---|---|
| `animate-*`, `transition-*` | Reanimated, in `style` |
| `hover:`, `group-*`, `peer-*` | `active:`, `disabled:`, `focus:`, or `data-[state=…]:` on the same component |
| `has-[…]`, `[&_svg]:…` | a prop or context of the kit component (the button's `hasIcon`, the icon size it hands down) |
| `grid` | flex layouts |
| `whitespace-nowrap`, `select-none` | `numberOfLines={1}` on the `Text`; `select-none` is dropped |
| `before:`, `after:`, `placeholder:`, `backdrop-blur-*` | no class does this: a real element or a kit prop |

Breakpoints: keep `xs:`, `min-[…]:` and `max-md:` as the web wrote them, and drop `sm:` and wider
(the `port-from-web` skill has the full rule for a ported class string).

**Where this is proven.** GM-007 proves each class in the browser preview and in the compiled native
style, and records the result in its proof table; the phone confirms it at the first device build
(GM-020). Until those reports say otherwise, use the web's class and name it in NOTES if your task
depends on one of these:

- how the `shadow-*` scale, the arbitrary-value shadows and the glows render, on Android above all;
- the two-layer gradient and `color-mix()` inside `badge-success` / `badge-error`;
- opacity modifiers on OKLCH tokens (`outline-ring/50`) and 0.5 px borders.
