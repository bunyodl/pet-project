# Accessibility

What the app promises screen-reader, large-text and reduced-motion users, and where it still falls short.
Scripts (run by hand): `node scripts/a11y/contrast-report.mjs` and, after `pnpm preview:export`, `node scripts/a11y/audit-preview.mjs <out.md>`.

## Policy

- Every pressable has a role (`button`, `link`, `tab`, `switch`, `checkbox`, `menuitem`) and a name: its text, or `aria-label` when it shows only an icon. `IconButton` makes `label` required.
- Touch target 44 x 44 pt. A control drawn smaller keeps its look and reaches 44 with `hitSlop`. The web preview ignores `hitSlop`, so the audit lists those; the phone does not.
- Text scales with the system size up to `MAX_FONT_SIZE_MULTIPLIER` (1.3, `src/shared/config/accessibility.ts`), the default of kit `Text`, `Input` (so `TextField`) and `OTPInput`; `SearchField` uses kit `Text`. A caller may pass a lower `maxFontSizeMultiplier`.
- Text inside a box whose size the artboard fixes, and which has no room left, uses `FIXED_BOX_FONT_SIZE_MULTIPLIER` (1.1).
- Decorative images and shapes are `aria-hidden`; information images carry `alt` or `aria-label`.
- Toasts are `role="status"` (Android live region); form errors are `role="alert"`.
- `announce()` (`src/shared/lib/announce.ts`) speaks a message once; the same message within `ANNOUNCE_REPEAT_MS` (1 s) is dropped. Used for "Locked in" (predict sheet) and the Home featured countdown stage changes (less than a day, less than an hour, live).
- Story slides (Wrapped): kit `StoryTapZones` with `position` is one adjustable control ("Slide N of M"); swipe up / down (VoiceOver, TalkBack) runs Next slide / Previous slide.
- Colour is never the only signal: results carry a `W` tag and "Your pick ✓ / ✗" (spoken as "your pick was right / wrong"), tags and status pills carry words, `TierMedal` names the tier, `FanSplit` and `ScoreRow` print the numbers and speak them in one label.

## Fixed-height places

Checked by reading the code at 1.3 (16 px body becomes 20.8 px). Heights in pt.

| Place | Box | Text at 1.3 | Result |
|---|---|---|---|
| Tab bar label (`tab-bar-item.tsx`) | 54 for icon 24 + gap 4 + padding 12 | 11 px label, line 17 | Overflowed by 3: capped at 1.1 (line 14.5, about 0.5 into the bottom padding, not clipped) |
| `DateTile` sm | 48 x 48, one line | "May 28" at 15.6 px bold, about 53 wide | Truncated: capped at 1.1 (about 45 wide) |
| `DateTile` lg / xl | 64 / 84 | month 16 + day 32 / 37 | Fits |
| `Tag` | 22 (24 live) | 14.3 / 15.6, line 1 | Fits |
| `StatusTag` | 26 (24 live) | 15.6, line 1 | Fits |
| `Pill` | 30 / 36 / 44, one line | 22 | Fits; long labels truncate |
| `Button` | 32 to 56 | sm 26, others 32 | Fits |
| `Input` / `TextField` | 52 | 25 | Fits |
| `SearchField` | 46 | 29 | Fits |
| `OTPInput` box | 58 | 34 | Fits |
| Countdown cells | grow with text | number 29, label 14 | Fits (three cells about 100 wide) |
| `ScoreRow` numbers | 44 wide | "50" at 31 px display, about 39 wide | Fits (scores stay two digits) |
| `Avatar` initials | 34 / 52 / 64 circles | 17 / 22 / 26 | Fits |
| Share cards (`features/share-card`) | fixed image frames | grow up to 1.3 | Phone check: the exported image may wrap |
| `TierMedal` row of six | about 58 wide each | "Challenger" already breaks at 1.0 | No screen shows the row; single medals have no fixed width |

## Overlays

Built on `@rn-primitives`: content has `role="dialog"` / `alertdialog` / `menu` with `aria-modal` (iOS `accessibilityViewIsModal`), moves screen-reader focus in on open (`useAccessibilityFocus`), closes on the Android back button, and the scrim closes the dismissible ones.

Background hiding on Android (GM-822, `src/shared/ui/overlay-layer.tsx`): every `BottomSheet`, `Dialog` and
`AlertDialog` panel registers while it is open, and `OverlayBackground` (inside `OverlayProvider`, around the app but not
the portal host) then sets `importantForAccessibility="no-hide-descendants"`, `accessibilityElementsHidden` and
`aria-hidden` on the app. A panel under another one (a sheet under its confirm dialog) is hidden the same way. Focus
back: these three take an optional `returnFocusRef`, focused once the app is visible again. Callers pass the opener's
ref (GM-835, GM-842): 8 sheets and 9 dialogs, listed below; a guarded action hands the same ref to the auth gate.

The Face ID lock (GM-817, `features/face-id-lock`) wraps the whole provider tree, portals included: while the lock or
the app-switcher cover shows, the same three props hide everything under it, the lock stays reachable and its heading
gets focus.

| Overlay | Background hidden: iOS | Background hidden: Android | Focus in | Focus back | Android back | Scrim closes |
|---|---|---|---|---|---|---|
| `BottomSheet` (filter, achievement, remind, score fight, change password) | yes | yes (`OverlayBackground`) | yes | yes (opener's `returnFocusRef`) | yes (primitive) | yes |
| Predict sheet | yes | yes (`BottomSheet`) | yes | yes (opener's `returnFocusRef`) | yes (`useHardwareBack`) | yes |
| Auth gate sheet | yes | yes (`BottomSheet`) | yes | yes (the guard's `opener`) | yes (`useHardwareBack`) | yes |
| ScoreRound sheet | yes | yes (`BottomSheet`) | yes | yes (opener's `returnFocusRef`) | yes (`useHardwareBack`) | yes |
| `Dialog` | yes | yes (`OverlayBackground`) | yes | with Trigger or `returnFocusRef` | yes | when `dismissable` |
| `AlertDialog` / ConfirmDialog (sign out, sign out others, delete account, clear offline data, confirm lock, lock card, discard, new codes, unfollow) | yes | yes (`OverlayBackground`) | yes | yes (Trigger or opener's `returnFocusRef`) | yes | no (by design) |
| `Popover` | yes | no (portal, not registered) | yes | yes (Trigger) | yes | yes |
| `DropdownMenu` | yes | no (portal, not registered) | yes | yes (Trigger) | yes | yes |
| Face ID lock | yes | yes (wraps the app) | yes (heading) | n/a | n/a | n/a |

## Reduced motion

Reanimated `withTiming` / `withSpring` and layout animations (`FadeIn`, `Keyframe`, ...) follow the system setting by default
(`ReduceMotion.System`); CSS animations (`animationName`) do not, so each one is gated by `useReducedMotion`.

| Animation | How it respects the setting |
|---|---|
| Kit: BottomSheet, Dialog, Popover, DropdownMenu, Switch, Progress, ScreenEnter, AchievementBadge, FollowOrgPrompt, toast rise | `ReduceMotion.System` (explicit or default) |
| Kit: StoryProgress | `ReduceMotion.Never`: the fill is the slide timer; the caller pauses it under reduced motion (no auto-advance) |
| Loops: `useLoopAnimation` (PulseDot, Skeleton, Spinner, streak flames, live banner, Wrapped glow and mark) | does not start under reduced motion: a still frame |
| Launch (`use-launch-motion.ts`) | `useReducedMotion`: draws its reduced still state |
| Onboarding intros, Welcome scene, crowd, notifications, flash dots | `useReducedMotion`: no CSS animation, or the decoration is not drawn |
| Wrapped slides | end state, `StoryProgress` paused (no auto-advance), loops above |
| Unlock (confetti, rays, rise), penalty intro / recap, recap header, podium | `useReducedMotion` in each piece |
| Events hub tab panel | 150 ms opacity cross-fade (CSS transition): kept, no movement |
| Tab bar press fade | 100 ms opacity `withTiming`: follows the system |

## Contrast

`node scripts/a11y/contrast-report.mjs` prints every kit text and background pair. Under 4.5 : 1 (body) or 3 : 1 (large):

| Pair | Ratio | Where | Proposal (not changed here) |
|---|---|---|---|
| on-dark on primary | 4.02 | Button primary 16 px semibold | Known, kept by the kit; `primary` at L 0.5775 gives 4.5 |
| on-dark on primary | 4.02 | Pill primary 13 px, Badge primary 12 px | Small text on blue: same `primary` change, or a darker fill token for small labels |
| text-disabled on background | 2.61 | ScoreRow losing score (24 px display, large), FanSplit idle side | `text-disabled` at L 0.6675 gives 3 : 1; or use `text-muted` (5.92) for these informational numbers |
| on-dark on live | 3.24 | Tag live, 12 px bold caps | `live` at about oklch(0.5875 0.18 25) gives 4.5; or `bg-loss` (6.65) |
| primary on background | 4.02 | Button link | `primary-text` gives 5.35 (design decision: the artboards draw links in #3277FF) |
| primary on primary-tint | 3.65 | Avatar initials | `primary-text` gives 4.86 (design decision: the artboards draw initials in #3277FF) |
| text-disabled on surface | 2.38 | disabled Button / Pill labels | Exempt (inactive controls) |

## Findings left

| What | Where | Why |
|---|---|---|
| Background reachable by TalkBack while a menu is open | `Popover`, `DropdownMenu`, Android | They do not register with `overlay-layer.tsx` (GM-822 covered sheets and dialogs); device check for the rest still owed |
| Focus returns only where a caller passes the opener | controlled sheets and dialogs without a primitive `Trigger` | RN cannot read the focused element; the kit returns focus only to a `returnFocusRef`. The overlays in the table pass one; a new controlled overlay must too |
| Featured event card is not one link for the screen reader | `featured-event-card.tsx` (`accessible={false}`) | Keeps the inner Predict button reachable; the title and CTA are read one by one |
| Contrast pairs above | tokens | Token changes belong to a design decision |
| Dynamic routes not audited on the web | `[x]` routes (event, fighter, organization) | The audit script, like smoke, has no id to open; checked by reading the code only |
| Wrapped auto-advances while a screen reader speaks | `wrapped-player.tsx` | With Reduce Motion off, slides move on after 5 s; pausing for screen readers needs a screen-reader listener (a mount effect) |
| Web audit not run in this pass | `scripts/a11y/audit-preview.mjs` | Fast track: the script is committed; run it after `pnpm preview:export` |

## Phone checks for the owner

1. VoiceOver (iOS): Home, Events, event page, Predict sheet (pick, lock in: hears "Locked in: ..."), Profile, Settings. Every control says what it is.
2. TalkBack (Android): the same path; open a sheet and swipe: note whether the screen behind is read.
3. Largest text (iOS Larger Accessibility Sizes, Android font size max): tab bar, bout cards, countdown, score rows, date tiles, share cards.
4. Reduce Motion on: launch, onboarding, Unlock, Wrapped, sheets open without sliding.
   In Wrapped with VoiceOver or TalkBack on: focus the slide area, hear "Slide 1 of N", swipe up / down to change the slide.
5. Home featured event close to its start: hears "... starts in less than an hour" once, then "... is live now".
