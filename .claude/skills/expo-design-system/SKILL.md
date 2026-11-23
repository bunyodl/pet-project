---
name: expo-design-system
description: Reference on design-system discipline in an Expo app - one source of truth for tokens, component contracts (variant, size, state), when a repeated view earns promotion to a shared component, and auditing screens for drift (hardcoded colours, spacing, fonts). In this repo the tokens are in src/global.css and the components in the kit, src/shared/ui; load the styling skill for the values.
license: MIT
---

<!-- greyball-mobile: vendored from expo/skills@dfdebcc (plugins/expo/skills/expo-design-system), MIT licence, text in ../LICENSES/expo-skills.LICENSE. Local changes carry a "greyball-mobile:" comment. -->

> **In this repo** this skill is reference; the repo's rules win where they differ: `CLAUDE.md`, `CODING_STANDARDS.md`, your task file and the project skills `task`, `port-from-web` and `styling`. The differences that recur: (1) Dependencies change only in a dependency task: outside one, never run `npx expo install` or any other command that installs, removes or upgrades a package; name the package and the reason in your final message instead. (2) Styling is Uniwind classes with the tokens in `src/global.css`. Components come from the kit in `src/shared/ui` (`@expo/ui` is not a dependency of this app) and icons from `lucide-react-native`. (3) The app runs in the Greyball Dev client, a development build, never Expo Go; Metro or an export is started only when your task file says so. (4) Routes live in the root `app/` folder; never create `src/app/`. Skills named here that are not in `.claude/skills/` are not available.

# Expo Design Systems

Make every screen in an app draw from one visual source of truth: a token theme and a small set of reusable components. This skill defines where tokens live, what they cover, how reusable components are shaped, and when a repeated view earns promotion into the system.

Sibling skills own the layers around this one:

- `expo-native-ui` - platform styling rules (HIG, semantic colors, controls, shadows syntax). Follow it for **what values look native**; follow this skill for **where values live and how they're reused**.

For Tailwind projects, keep tokens in `global.css` as CSS variables and follow the styling library's own setup guidance. The scales and naming in this skill still apply; only the storage format changes.

## References

Consult these resources as needed:

```
references/
  audit.md        Audit an existing app for design-system drift: grep checks,
                  scoring rubric, incremental adoption plan, and templates for
                  documenting or extending components
  native-slop.md  The 20 named anti-pattern tells of AI-generated apps (The Web
                  Modal, Everything's a Card, ...) with grep checks for the greppable ones
```

## Adopt Before You Build

In an app that already has screens, the first move is detection, not construction. Before writing any token file:

1. **Look for a declared system.** Check `package.json` for a styling library - NativeWind/Tailwind, Tamagui, Restyle, Unistyles, styled-components. Then look for a token file: `theme.ts`, `src/theme/`, `constants/theme.ts`, or `constants/Colors.ts` (the create-expo-app default).
2. **If one exists, it is the source of truth.** Extend it in its own idiom - its names, its scale, its storage format. Audit drift against that system, not against the examples below.
3. **If only de facto values exist** - the same greys and paddings repeated across screens, no theme file - there is no system yet. Those values are the input to the scales, not the authority: derive tokens from the most frequent ones, snapped to the 4-point grid (`references/audit.md` §5).
4. **Never introduce a second system beside an existing one.** A fresh `src/theme/` next to a Tamagui config is design-system drift, not adoption.

Only when nothing exists do the defaults below apply as written.

## The theme in this repo

<!-- greyball-mobile: the upstream section "The Theme" (token files under `src/theme/`, a palette of platform colours through the `Color` API, its own spacing, type, radius, shadow and motion scales) was replaced by this paragraph. -->

The theme already exists: the design tokens are CSS variables in `src/global.css`, ported from the website and used as Uniwind classes. No `src/theme/` folder or other token file is created. Colours, the radius scale, fonts and shadows are in the `styling` skill. A value that repeats and has no token is reported in NOTES; `src/global.css` is changed only by the task that owns it.

## Reusable Components

The theme controls values; components control structure. <!-- greyball-mobile: location corrected and a pointer to the removed `expo-project-structure` skill dropped. -->

In this repo shared primitives live in the kit, `src/shared/ui`.

### The component contract

Every design-system primitive defines, explicitly:

- **Variants** - visual intent: `primary`, `secondary`, `ghost`, `destructive`. Add a variant only when a real screen needs it.
- **Sizes** - `sm`, `md`, `lg`. Default `md`. Sizes map to spacing/typography tokens, never to fresh numbers.
- **States** - default, **pressed** (not hover - this is touch), disabled, loading. Handle pressed with a `Pressable` style function; never leave a tappable element without pressed feedback.
- **Style override** - accept a `style` prop and merge it **last**, so callers can adjust layout (margins, flex) without forking the component. Callers may override layout, not identity - a caller changing a button's colors is a signal the variant set is missing something.
- **Accessibility** - custom interactive primitives expose their role and disabled/busy/selected state as applicable. Text children can supply the label; icon-only controls and buttons that replace text with a spinner need an explicit label that remains available while loading. Verify labels on native controls too.

<!-- greyball-mobile: the upstream example button was removed: it read a theme module and used inline styles. The kit button, `src/shared/ui/button`, is the example in this repo. -->

### Composition over configuration

When a component's props start describing *content* (`leftIcon`, `subtitle`, `footerText`, `badgeCount`), stop adding props and accept `children` instead. A `Card` that renders `children` with token padding outlives any `Card` with twelve content props. Reserve props for the contract above: variant, size, state, style.

### When to extract - and when not to

<!-- greyball-mobile: folder names in this subsection were changed to this repo; a sentence about wrapping platform and `@expo/ui` components was removed. -->

A view earns a place in the kit (`src/shared/ui`) when **all** of these hold:

1. It appears (or is about to appear) in **two or more screens**. Until then it stays inside the slice that uses it (this repo's layers are in `docs/architecture.md`).
2. It has a **nameable role** ("Card", "EmptyState", "Badge") - not "the thing on the profile screen".
3. Its API is **smaller than its implementation**. If the props would just re-expose every internal style, it isn't a reusable component yet - it's a screen fragment.

Promotion path: inline JSX → component inside the slice → the kit. Only a kit task adds to `src/shared/ui`; from a feature task, report the need. Move one step at a time, when the trigger fires - never speculatively. Wrong abstractions cost more than duplication; a second copy of a view is cheaper than a primitive with a bad API.

## Where Decisions Live

<!-- greyball-mobile: the table was rewritten with this repo's places. -->

| Decision | Lives in | Example |
|---|---|---|
| A visual value used anywhere twice | a token in `src/global.css` | brand colour, radius step |
| Structure + variants of a reused element | the kit, `src/shared/ui` | Button, Card, Badge |
| One screen's private composition | the slice that owns it (`src/views`, `src/widgets`, …) | profile header layout |
| One-off local adjustment | at the call site, with a comment | optical nudge on an icon |

## Self-Critique Pass

After building or changing a screen, screenshot it and check it against these principles (from [Expo's design-principles guide](https://expo.dev/blog/how-to-apply-professional-design-principles-in-ai-app-development)). Each one maps to a system fix, not a local tweak:

- **Hierarchy / contrast** - is the most important element obviously first? Fix with `type` ramp steps, not ad-hoc font sizes.
- **Proximity / white space** - do related items sit closer than unrelated ones? Fix with `gap` + spacing tokens.
- **Repetition / unity** - do all corners, shadows, and accents match? If not, a value escaped the theme - move it in.
- **Alignment** - do edges share axes? Fix with consistent screen edge padding.

Recheck the rendered result after fixing a value; moving it into the theme does not itself fix the layout. If the same defect recurs across screens, fix the shared token or component. Also run the primary-task and content checks in `expo-native-ui`'s Behavior section; screenshots alone cannot verify interaction.

## Named failures

<!-- greyball-mobile: the upstream list of "native slop" tells (prefer OS sheets to dialogs, grouped lists to cards, SF Symbols to custom icons) was removed. -->

In this repo the measure of a screen is the production website at phone width, not platform convention: a card, a centred dialog or a custom icon that the site has is correct here. `./references/native-slop.md` is background reading and never the ground for a finding.

## Auditing an Existing App

To measure drift in an app that already has screens - hardcoded hex values, arbitrary spacing, inconsistent component APIs - follow `./references/audit.md`. It contains grep-based checks, a scoring rubric, an incremental adoption order for fixing a drifted app, and templates for documenting existing components and proposing new ones.

<!-- greyball-mobile: the closing section, which had agents send reports about this skill to Expo through an Expo command-line tool, was removed. -->
