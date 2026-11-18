---
name: expo-native-ui
description: Reference for native-feeling Expo screens - responsive layout, safe areas, scrolling and keyboard behaviour, text, media, gradients and visual effects. In this repo colours, components and icons come from the styling skill and the kit in src/shared/ui. For routing and navigation, use the expo-router skill; for motion and animation, use the expo-animation skill.
license: MIT
---

<!-- greyball-mobile: vendored from expo/skills@dfdebcc (plugins/expo/skills/expo-native-ui), MIT licence, text in ../LICENSES/expo-skills.LICENSE. Local changes carry a "greyball-mobile:" comment. -->

> **In this repo** this skill is reference; the repo's rules win where they differ: `CLAUDE.md`, `CODING_STANDARDS.md`, your task file and the project skills `task`, `port-from-web` and `styling`. The differences that recur: (1) Dependencies change only in a dependency task: outside one, never run `npx expo install` or any other command that installs, removes or upgrades a package; name the package and the reason in your final message instead. (2) Styling is Uniwind classes with the tokens in `src/global.css`. Components come from the kit in `src/shared/ui` (`@expo/ui` is not a dependency of this app) and icons from `lucide-react-native`. (3) The app runs in the Greyball Dev client, a development build, never Expo Go; Metro or an export is started only when your task file says so. (4) Routes live in the root `app/` folder; never create `src/app/`. Skills named here that are not in `.claude/skills/` are not available.

# Expo Native UI Guidelines

For routes, links, stacks, tabs, modals, sheets, and headers, use the `expo-router` skill. For any motion — entering/exiting, gestures, springs, keyboard-driven UI — use the `expo-animation` skill.

<!-- greyball-mobile: a paragraph telling agents to pick components from `@expo/ui` first was removed; that package is not a dependency of this app and the `expo-ui` skill is not vendored. -->

## References

<!-- greyball-mobile: `storage.md` (the app stores plain values in MMKV (AsyncStorage in Expo Go) and sensitive ones in secure storage, through its own modules) and `webgpu-three.md` (the app has no 3D) were removed. -->

Consult these resources as needed:

```
references/
  controls.md            Native iOS: Switch, Slider, SegmentedControl, DateTimePicker, Picker
  gradients.md           CSS gradients via experimental_backgroundImage (New Arch only)
  icons.md               SF Symbols via expo-symbols SymbolView: names, weights, animations; Material icons on Android
  media.md               Camera, audio, video, and file saving
  visual-effects.md      Blur (expo-blur) and liquid glass (expo-glass-effect)
```

## Running the App

<!-- greyball-mobile: the upstream section ("always try Expo Go first", `npx expo start`, when custom builds are required) was replaced by this paragraph. -->

In this repo the app runs only in the Greyball Dev client, a development build. Start Metro or an export only when your task file says so, through `node scripts/with-slot.mjs bundle 1 -- <command>`: one bundle may run on this laptop at a time.

## Code Style

- Be cautious of unterminated strings. Ensure nested backticks are escaped; never forget to escape quotes correctly.
- Always use import statements at the top of the file.
- Always use kebab-case for file names, e.g. `comment-card.tsx`
- Never use special characters in file names
- Configure tsconfig.json with path aliases, and prefer aliases over relative imports for refactors.

## Library Preferences

<!-- greyball-mobile: the bullets on `@expo/ui`, SF Symbols and the `Color` API were replaced or removed: the kit, lucide icons and colour tokens are what this app uses. -->

- Sheets, dialogs, switches, menus, pickers and every other control come from the kit in `src/shared/ui`. For long or growing lists use `FlashList`.
- Never use modules removed from React Native such as Picker, WebView, SafeAreaView, or AsyncStorage
- Never use legacy expo-permissions
- `expo-audio` not `expo-av`
- `expo-video` not `expo-av`
- Icons are `lucide-react-native`.
- `react-native-safe-area-context` not react-native SafeAreaView
- `process.env.EXPO_OS` not `Platform.OS`
- `React.use` not `React.useContext`
- `expo-image` Image component instead of intrinsic element `img`
- `expo-glass-effect` for liquid glass backdrops
- In SDK 56+, never import from `@react-navigation/*` directly — use `expo-router/react-navigation` instead (covers `@react-navigation/native`, `/core`, `/elements`, `/routers`)

## Responsiveness

- Wrap screens with scrollable content in a ScrollView. Screens whose root is a FlatList/FlashList must not add an outer ScrollView (the list is the scroll container), and full-bleed screens (camera, map, canvas) need neither
- Use `<ScrollView contentInsetAdjustmentBehavior="automatic" />` instead of `<SafeAreaView>` for smarter safe area insets
- `contentInsetAdjustmentBehavior="automatic"` should be applied to FlatList and SectionList as well
- Use flexbox instead of Dimensions API
- ALWAYS prefer `useWindowDimensions` over `Dimensions.get()` to measure screen size

## Behavior

<!-- greyball-mobile: two bullets were removed: adding haptics on your own initiative, and using the React Native switch and a date picker package the app does not have. -->

- When a Stack route has scrollable content, make the ScrollView (or FlatList) the first component inside the route, with `contentInsetAdjustmentBehavior="automatic"` set
- Use the `<Text selectable />` prop on text containing data that could be copied
- Consider formatting large numbers like 1.4M or 38k
- Never use intrinsic elements like 'img' or 'div' unless in a webview or Expo DOM component
- Every screen that loads data has four states (loading, error, empty, content) - never show the empty state while the first load is still resolving; the rules live in the `expo-data-fetching` skill
- On scrollable forms and search results, use `keyboardShouldPersistTaps="handled"` so controls receive the first tap and unhandled taps can dismiss the keyboard. Use `"always"` only when unhandled taps should also keep it open
- A form's primary action must never sit under the keyboard. For UI that tracks the keyboard's real frame, load the `expo-animation` skill's keyboard recipe (`react-native-keyboard-controller`) - never `Keyboard.addListener` plus a timing animation
- Every enabled control must perform its advertised action: search filters results, Save commits edits, and settings affect behavior. Empty handlers and success alerts are not implementations; local state is enough when the user requested a prototype
- For async saves, preserve drafts and handle pending/failure states per `expo-data-fetching`; do not dismiss a form before its save succeeds

Before calling a screen complete, walk through its primary task, including one failure and recovery when it loads or saves data. Check keyboard access and back/dismiss behavior. Try long titles, missing images, no search results, and large system text; required actions must remain reachable. Report what you exercised and what you could not run.

# Styling

<!-- greyball-mobile: "follow each platform's own design language (HIG, Material 3)" was replaced. -->

In this repo the design language is the production website at phone width, the same on both platforms; see the `styling` skill.

## General Styling Rules

<!-- greyball-mobile: "use inline styles" and "CSS and Tailwind are not supported" were replaced by the Uniwind rule at the end of this list; "always use a navigation stack title" was removed (the header belongs to the layout). -->

- Prefer flex gap over margin and padding styles
- Prefer padding over margin where possible
- Always account for safe area, either with stack headers, tabs, or ScrollView/FlatList `contentInsetAdjustmentBehavior="automatic"`
- Ensure both top and bottom safe area insets are accounted for
- For any motion or animation work, load the `expo-animation` skill — it owns the animate-or-not decision, timing values, and interruption rules
- Use `{ borderCurve: 'continuous' }` for rounded corners unless creating a capsule shape
- When padding a ScrollView, use `contentContainerStyle` padding and gap instead of padding on the ScrollView itself (reduces clipping)
- Styling is Uniwind classes with the tokens in `src/global.css`: load the `styling` skill before writing a class

## Colors

<!-- greyball-mobile: the upstream section (platform semantic colours through the `Color` API, a `theme/colors.ts` palette with hex fallbacks) was replaced by this paragraph. -->

In this repo every colour is a token class from `src/global.css`, the same names as on the website (`bg-background`, `text-foreground`, `border-border`). No hex values, no palette file, light theme only. See the `styling` skill.

## Text Styling

- Add the `selectable` prop to every `<Text/>` element displaying important data or error messages
- Counters should use `{ fontVariant: 'tabular-nums' }` for alignment

## Shadows

<!-- greyball-mobile: the upstream section (inline `boxShadow` style values) was replaced by this paragraph. -->

Shadows and glows come from classes (`shadow-sm`, `your-pick-glow`, …; see the `styling` skill). Never use the legacy React Native shadow or elevation style props.

<!-- greyball-mobile: the closing section, which had agents send reports about this skill to Expo through an Expo command-line tool, was removed. -->
