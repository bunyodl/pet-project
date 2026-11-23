# Effects, timers and memoisation

The rules for `useEffect`, timers and `useMemo` / `useCallback`. This file is the one source; `CODING_STANDARDS.md` links here.

## Effects

- Never use `useEffect` or `useLayoutEffect` for derived state (compute it in render), for events (use the event handler) or for data loading (use the query layer, `QueryCache` callbacks or route guards).
- An effect is allowed only for a real external subscription (keyboard, hardware back button, focus, network, app state) or for an animation.
- Wrap each such effect in one named hook and clean up every listener and timer it starts. The shared hooks already cover the common cases; use them before writing another:
  - `useNow(stepMs)`: the current time, refreshed while the app is in the foreground.
  - `useHardwareBack`: the Android back button.
  - `useLoopAnimation`: a looping shared value, still under reduced motion.
  - `useDebounce`: a debounced value.

## Timers

- A timer is for real time only: a debounce, a network timeout, a backoff or a schedule.
- Never wait with a timer for something that can signal; react to the signal (a promise, a subscription, a process exit).
- Never use a timer to patch a design mismatch, and never add a `requestAnimationFrame` fix.
- No sleeping and no polling loops, in code or in scripts.

## Memoisation

- React Compiler is on: write no `useMemo` or `useCallback`. The only exception is code in a worklet file (a file whose name contains `worklet`).

## The checks

- `src/tests/unit/architecture-effects.spec.ts` counts `useEffect`, `useLayoutEffect`, `useMemo` and `useCallback` per file against `src/tests/unit/effect-allowlist.json` and `src/tests/unit/memo-allowlist.json`.
- `src/tests/unit/architecture-timers.spec.ts` finds `setTimeout`, `setInterval`, `requestAnimationFrame`, `requestIdleCallback` and `InteractionManager`, and allows them only in the files listed in `src/tests/unit/timer-allowlist.json` and under `app/dev/`.
- The lists only shrink. A new use in a file that is not listed fails the check; an entry for a file that no longer needs it fails too.
- Avoid the effect, timer or memo first (derive in render, use an event, `useNow`, `useLoopAnimation`). If one is truly needed, add its entry and say why in your report.
