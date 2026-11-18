# Native patterns: redesigning web UX for native

<!-- greyball-mobile: vendored from expo/skills@dfdebcc (plugins/expo/skills/expo-web-to-native/references/native-patterns.md), MIT licence, text in ../../../LICENSES/expo-skills.LICENSE. Changed here: the next paragraph was added; the pattern table, the paragraph before it and the test after it were removed; the introduction was shortened. -->

> **In this repo** the app keeps the look and layout of production greyball.com at phone width, built with the kit in `src/shared/ui`. Upstream, this file was a table that replaced each web pattern with an OS-styled `@expo/ui` component, ending in the test "redesign until it could pass for a screen the OS shipped". That table and its test were removed: they are the opposite of our product rule, and `@expo/ui` is not a dependency of this app. The mapping to follow is in `../../SKILL.md` (the `port-from-web` skill). What remains is the section on feel, within the native behaviour the app adds to the site: swipe-back and native stack transitions, pull-to-refresh, safe areas, native keyboard handling. Anything beyond that, the task file decides.

Reference from the upstream `expo-web-to-native` skill; only its section on feel is kept.

## Feel — beyond the components

"Native" also lives in *motion and touch* - and a web port arrives with almost none, so you must add it. The tooling is in `expo-router` (navigation/transitions) and `expo-native-ui` (motion/effects); reach for it, don't hand-roll:

- **Transitions for free** - use Expo Router's native-stack so push/pop, modals, and sheets animate with real platform physics; shared-element zoom via `expo-router` `zoom-transitions.md`.
- **Motion** - Reanimated (`withSpring`/`withTiming`) + `react-native-gesture-handler` for swipes/drags → load the `expo-animation` skill (purpose gate, timing values, interruption).
- **Touch** — `expo-haptics` on commits, selection changes, and pull-to-refresh — choreography, not just a toast buzz.
- **Native rhythm** — large-title collapse on scroll, momentum / inverted scroll, a keyboard that pushes content (`KeyboardAvoidingView`).
- **Respect reduced motion** — gate non-essential animation on Reanimated's `useReducedMotion()`.

**Feel can't be screenshotted.** A janky transition or wrong easing passes a still-image parity check and still betrays the app — for screens with motion, verify with a short recording (iOS `xcrun simctl io booted recordVideo feel.mov`; Android `adb shell screenrecord`; or a device-agent flow), not just a screenshot.
