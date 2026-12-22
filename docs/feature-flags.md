# Feature flags

Every core feature shows its UI (tab, button, section, route) only when its flag is on. Features without an API yet are built against typed mock data, so the design can be built before the backend exists.

## The registry

- `src/shared/config/feature-flags/registry.ts` gives each feature one source per build variant (`development`, `preview` for Stage, `production`): `api` (the real API), `mock` (demo data) or `off`.
- The registry holds the feature list and the sources; this file does not repeat them.
- A mock source is allowed only in the development variant; Stage and Production run `api` or `off`. The feature-flags spec checks this.
- `enabledFeatures` is the owner's map, `Record<FeatureName, boolean>`: true for `api` and `mock`, false for `off`, computed once for the current build. Read it with `isFeatureEnabled(name)`, `useFeature(name)` (returns `enabled` and `source`) or `<FeatureGate name>`.

## Adding a feature

1. Add the feature to the registry first, with a source for each variant.
2. Gate its UI with `isFeatureEnabled`, `useFeature` or `<FeatureGate>`: the tab, button, section or route that shows it.
3. Gate its route with `Stack.Protected` in the layout that declares it (`app/(site)/_layout.tsx`), with `guard={isFeatureEnabled('<name>')}` and `redirectTo="/"`. A disabled feature's route redirects Home.
4. Every screen task gates its UI this way. A feature with no API yet takes its data from the mock layer below.
5. The matrix test (`src/tests/unit/feature-flags.spec.tsx`) runs over every registry entry and variant: `api` and `mock` become true, `off` becomes false, and no mock source reaches Stage or Production. A new feature is covered without a new test.

## The mock layer

Folder `src/shared/api/mock/`, one folder per feature, named like the feature:

- `<feature>.ts`: the types, shaped like the future API.
- `<feature>-data.ts`: seeded data.
- `get-<feature>.ts`: the one place that picks mock or real, through `getFeatureSource`. A source that is not `mock` rejects until the API exists.
- `with-latency.ts` adds a short delay so loading states show.
- The query hook passes `enabled` from `useFeature` and `meta: { persist: false }`, so mock data never reaches the offline cache.
- The real hook lives in the feature's slice. `season-leaderboard/` is the worked example (`src/views/leaderboard/model/hooks/use-leaderboard.ts` is its hook).

When the API ships: add the `api` branch in `get-<feature>.ts`, set the registry source to `api`, and delete the mock folder.
