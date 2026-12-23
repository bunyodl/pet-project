# Environment and app variants

One codebase builds three apps. `APP_VARIANT` in `app.config.ts` (which sits over `app.json`) picks the name, scheme and identifiers.

| Variant | App name | EAS profile | API |
|---|---|---|---|
| Dev | Greyball Dev | `development` | dev API |
| Stage | Greyball Stage | `preview` | stage API |
| Production | Greyball | `production` | prod API |

Only Dev is built until the owner declares the app ready; the release flow after that is in `docs/guardrails.md` (Branch flow).

## Settings

- Settings are `EXPO_PUBLIC_*` variables, listed in `.env.example` (committed, with the public Dev values) and validated in `src/shared/config/env.ts`.
- Required: `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_WEB_ORIGIN`, `EXPO_PUBLIC_APP_VARIANT`.
- `EXPO_PUBLIC_DEV_ROUTES` shows the `app/dev/` demo routes in a build outside development (the web export used for screenshots).
- `APP_VARIANT` is read only by `app.config.ts`, and `EXPO_PUBLIC_APP_VARIANT` also by `metro.config.js` (below). The app reads settings only through `@/shared/config/env`; only `src/shared/api/api-client.ts` reads `process.env`.
- Local changes go in the git-ignored `.env.local`. Per-variant values live in `eas.json` and the EAS environments. No other dotenv file.
- `EXPO_PUBLIC_*` values are compiled into the app and public: no secrets, ever (`docs/guardrails.md`, Secrets).

## What Stage and Production leave out

- `metro.config.js`: when `EXPO_PUBLIC_APP_VARIANT` is not `development`, every module under `src/shared/api/mock/` resolves to an empty module, and every file under `app/dev/` except `_layout.tsx` is left out of the bundle. Dev is unchanged.
- So in Stage and Production every export of the mock folder is `undefined`. Shipped code may call into the mock folder only when the feature's source is `mock` (`getFeatureSource`, or `enabled` from the flag on a query). Mock is a Dev-only source (`scripts/variants/check-variants.mjs` fails otherwise), so those calls never run outside Dev. A module outside the mock folder must not use a mock value when it loads.
- Proof: `node scripts/variants/check-variants.mjs --bundles`, and `src/tests/unit/release-hygiene.spec.ts`.

## iOS release settings and updates

- Stage and Production: `aps-environment` is `production` (`expo-notifications` `mode`), and the dev client adds no `exp+greyball-mobile` scheme (`expo-dev-client` `addGeneratedScheme: false`). Dev keeps both defaults.
- `runtimeVersion` uses the `fingerprint` policy: any native change (a native package, a config plugin, `app.json`/`app.config.ts` native fields) gives a new runtime version, so an update reaches only builds with the same native code. Set the variant (`APP_VARIANT`, `EXPO_PUBLIC_APP_VARIANT`) when publishing, as at build time: the fingerprint includes the resolved config.
