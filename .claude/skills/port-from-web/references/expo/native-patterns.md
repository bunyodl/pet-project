# Native patterns: redesigning web UX for native

<!-- greyball-mobile: vendored from expo/skills@dfdebcc (plugins/expo/skills/expo-web-to-native/references/native-patterns.md), MIT licence, text in ../../../LICENSES/expo-skills.LICENSE. Changed here: the next paragraph was added; the pattern table, the paragraph before it and the test after it were removed; the introduction was shortened. -->

> **In this repo** the app keeps the look and layout of production greyball.com at phone width, built with the kit in `src/shared/ui`. Upstream, this file was a table that replaced each web pattern with an OS-styled `@expo/ui` component, ending in the test "redesign until it could pass for a screen the OS shipped". That table and its test were removed: they are the opposite of our product rule, and `@expo/ui` is not a dependency of this app. The mapping to follow is in `../../SKILL.md` (the `port-from-web` skill). What remains is a short section on native feel, for the behaviour a task file asks for.

Reference from the upstream `expo-web-to-native` skill; only its section on feel is kept.

## Feel — beyond the components

<!-- greyball-mobile: this section was rewritten. Upstream told agents to add haptics, large-title headers and other native touches to every ported screen, and to verify motion with simulator recordings. In this repo a task adds only what its task file names. -->

Where your task file asks for native behaviour, these are the tools. Nothing here is added on your own initiative (`docs/guardrails.md`, Scope):

- **Transitions** - the native stack of Expo Router animates push, pop and modals with platform physics; they are never hand-rolled.
- **Motion** - Reanimated and `react-native-gesture-handler`; load the `expo-animation` skill.
- **Scrolling and keyboard** - momentum scrolling, pull-to-refresh on list screens, inputs that stay usable with the keyboard open.
- **Reduced motion** - gate non-essential animation on `useReducedMotion()` from Reanimated.

Motion cannot be judged from a screenshot. It is checked on the phone at the milestone check, so name in NOTES what should be tried there.
