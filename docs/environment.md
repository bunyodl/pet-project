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
- `APP_VARIANT` is read only by `app.config.ts`. The app reads settings only through `@/shared/config/env`; only `src/shared/api/api-client.ts` reads `process.env`.
- Local changes go in the git-ignored `.env.local`. Per-variant values live in `eas.json` and the EAS environments. No other dotenv file.
- `EXPO_PUBLIC_*` values are compiled into the app and public: no secrets, ever (`docs/guardrails.md`, Secrets).
