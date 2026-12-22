# Mock data layer

Features without an API yet are built against typed mock data, shaped like the future API.

- Flag: `src/shared/config/feature-flags/registry.ts` gives each feature a source per variant: `api`, `mock` or `off`. Mock is on in Development only.
- One folder per feature: `<feature>/<feature>.ts` (types), `<feature>-data.ts` (seeded data), `get-<feature>.ts` (the one place that picks mock or real by `getFeatureSource`).
- `with-latency.ts` adds a short delay so loading states show.
- Query hooks pass `enabled` from `useFeature` and `meta: { persist: false }`, so mock data never reaches the offline cache.
- Worked example: `season-leaderboard/`. When the API ships, add the `api` branch in `get-<feature>.ts`, set the flag to `api`, delete the mock folder.
- The real hook lives in the feature's slice; `src/views/leaderboard/model/hooks/use-leaderboard.ts` is the example.
