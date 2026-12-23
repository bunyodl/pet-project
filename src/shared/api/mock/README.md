# Mock data layer

Features without an API yet are built against typed mock data, shaped like the future API.

- Flag: `src/shared/config/feature-flags/registry.ts` gives each feature a source per variant: `api`, `mock` or `off`. Mock is on in Development only.
- One folder per feature: `<feature>/<feature>.ts` (types), `<feature>-data.ts` (seeded data), `get-<feature>.ts` (the one place that picks mock or real by `getFeatureSource`).
- `with-latency.ts` adds a short delay so loading states show.
- Query hooks pass `enabled` from `useFeature` and `meta: { persist: false }`, so mock data never reaches the offline cache.
- Stage and Production builds replace every module in this folder with an empty one (`metro.config.js`, `docs/environment.md`). Shipped code calls into it only when the feature's source is `mock`.
- Worked example: `season-leaderboard/`. When the API ships, the real call lives outside this folder (the feature's or entity's `api/` segment, picked by `getFeatureSource`); set the flag to `api`, then delete the feature's mock folder.
- The real hook lives in the feature's slice; `src/views/leaderboard/model/hooks/use-leaderboard.ts` is the example.
