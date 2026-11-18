---
name: styling
description: Uniwind conventions for the greyball-mobile app - tokens, the radius scale, cn() and cva, fonts, the greyball corner shape, shadows and glows, and what Uniwind does not support on native. Use before writing or porting any className, colour, radius, font or shadow.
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
  web has and `src/global.css` lacks is a line in NOTES.
- The colour that counts is the rendered OKLCH value in the web's `:root`. The hex in the comment
  beside it can be stale.
- Light only: skip `dark:` variants and the web's `.dark` block.

## No hard-coded colours

Every colour is a token class. No hex, `rgb()` or `oklch()` in a `className` (`text-[#9DA3AE]`), in a
`style` prop or in a constant. When a prop needs a colour value instead of a class (an icon's `color`,
a library prop), read it from the token: Uniwind documents `useCSSVariable('--color-primary')` for
this (unverified in this app until GM-007).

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
  `cn('rounded-lg bg-card p-4', className)`.
- Variants are `cva` definitions, as in the web's shadcn files: `variant`, `size`, `shape` with
  `defaultVariants`. A new look for a kit component is a new variant in the kit (`src/shared/ui`, a
  kit task), never a pile of overrides at the call site. A feature task that needs a missing variant
  reports it.
- Styles do not inherit on native: a `text-*` or `font-*` class on a `View` does not reach the `Text`
  inside it. Put text classes on the `Text`.

## Fonts

- **Inter** is the default for all text. **Manrope** (`font-manrope`) is used for one paragraph on
  the About page.
- On native a font family is one font file, with no fallback list. Uniwind's docs give each weight
  its own family token (`--font-sans`, `--font-sans-bold`), named exactly like the font file. Use the
  font classes `src/global.css` defines (GM-007 sets the names) rather than a `fontFamily` of your
  own.
- Only Inter and Manrope are bundled. The web's `font-verdana` on the masked password dots is not
  ported: the native secure text field draws its own dots. Raleway is declared on the web but unused
  (the logo is an SVG). Any other font family you find in a web class is reported in NOTES, never
  substituted.

## Shadows and glows

The web uses these, and each must come from a class, not from `shadow*`/`elevation` style props:

- Tailwind's scale: `shadow-xs`, `shadow-sm`, `shadow-md`, `shadow-lg`.
- Token shadows written as arbitrary values, such as
  `shadow-[0px_1px_2px_0px_var(--shadow-soft)]` and `shadow-[0px_4px_50px_0px_var(--shadow-overlay)]`.
- Glow utilities: `your-pick-glow`, `prediction-banner-success-glow`, `prediction-banner-error-glow`
  (on the web these two apply only below 768 px, so they apply here), and the XP / NP badges
  `badge-success` and `badge-error` (gradient fill, gradient edge and glow in one utility).

Use the same class names; `src/global.css` defines the utilities. GM-007 proves how each renders.

## What Uniwind does not support on native

**Read in Uniwind's docs** (context7 `/uni-stack/uniwind`, 2026-11-18; not yet run in this app, and
the installed version's own docs win):

- Silently ignored: `hover:`, `visited:`, `before:`, `after:`, `placeholder:`, `float-*`, `clear-*`,
  `columns-*`, `break-*`, `print:`, `screen:`. For press feedback use `active:` on a `Pressable`.
- No CSS grid, floats or pseudo-elements: layout is flexbox, column by default.
- No style inheritance (see "Composing classes").
- State variants that work: `active:`, `focus:`, `disabled:` and `data-*` attribute variants. Other
  selector conditions (for example `aria-disabled:`) are dropped.
- Two classes setting the same property resolve by the CSS cascade, not by their order in
  `className`, and `cn()` cannot resolve a custom utility against a Tailwind one.
- Documented as supported: OKLCH colours in the theme, custom `@utility` classes including
  `box-shadow`, custom breakpoints, `bg-gradient-to-*` gradients, and `className` on third-party
  components wrapped once with `withUniwind`.

**Unverified until GM-007** (the styling spike proves or replaces each on the phone; until then, use
the web's class and name it in NOTES if your task depends on it):

- `color-mix()` and the two-layer background (`background-clip`, `background-origin`) inside
  `badge-success` / `badge-error`;
- glows and arbitrary-value shadows that read a CSS variable; how the `shadow-*` scale looks on
  Android;
- `backdrop-blur-*` and `drop-shadow-*`;
- `calc()` in the radius tokens (`calc(var(--radius) - 4px)`);
- opacity modifiers on OKLCH tokens (`outline-ring/50`) and 0.5 px borders;
- the `xs:` breakpoint and `min-[350px]:` on native;
- `group-*` variants (documented under Uniwind Pro);
- the web's CSS animations (`animate-marquee`, `tw-animate-css`): expect Reanimated instead.
