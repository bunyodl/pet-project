# Environments: the three app variants

`APP_VARIANT` picks one of three apps from one codebase. `app.config.ts` turns it into the name, identifiers, scheme,
icons and update settings; the EAS build profile of the same name (`eas.json`) sets the API, web origin and variant
the app reads at run time. Settings and their validation: `docs/environment.md`. Feature sources: `docs/feature-flags.md`.

## What differs

| | Dev | Stage | Production |
|---|---|---|---|
| `APP_VARIANT` and EAS profile | `development` | `preview` | `production` |
| App name | Greyball Dev | Greyball Stage | Greyball |
| iOS bundle id and Android package | `com.greyball.app.dev` | `com.greyball.app.stage` | `com.greyball.app` |
| Scheme (app links) | `greyball-dev` | `greyball-stage` | `greyball` |
| API | dev API | stage API | prod API (named only in `eas.json`) |
| Web origin | `https://www.dev.greyball.com` | `https://www.stage.greyball.com` | `https://greyball.com` |
| Icon, Android icon, splash | `*-dev.png` (DEV pill) | `*-stage.png` (STAGE pill) | base files |
| EAS environment and update channel | `development` | `preview` | `production` |
| Build | dev client, internal, APK | internal, APK | store, build number auto-increments |
| Feature sources | `api`, `mock` or `off` | `api` or `off` | `api` or `off` |

All three share the plugins in `app.json` (`expo-router`, `expo-splash-screen`, `expo-secure-store`,
`expo-build-properties`, `expo-notifications`, `expo-localization`, `expo-local-authentication`, `expo-image-picker`),
Sign in with Apple
(`ios.usesAppleSignIn`), `runtimeVersion: fingerprint` and the update URL of the EAS project in `app.json`. The Sentry
plugin is added only when `EXPO_PUBLIC_SENTRY_DSN` is set (`docs/crash-reporting.md`).

## Running a variant locally

Copy `.env.example` to `.env.local` (Dev values). Calls from this laptop go only to the dev API, so to see the Stage or
Production app locally keep the Dev API URL and web origin and change only the two variant variables:

```sh
APP_VARIANT=development npx expo start
APP_VARIANT=preview EXPO_PUBLIC_APP_VARIANT=preview npx expo start
APP_VARIANT=production EXPO_PUBLIC_APP_VARIANT=production npx expo start
```

The Stage and Production APIs are used only by EAS builds of those profiles.

`APP_VARIANT` unset means `development`. An unknown value stops `app.config.ts`. The app refuses to start when a
non-production variant points at the production API, or when `EXPO_PUBLIC_DEV_ROUTES=1` is set outside Dev.

## Checking the variants

`node scripts/variants/check-variants.mjs` (about 15 seconds, no bundle, no network, no `.env` files): for each
variant it runs `expo config --type public` and `--type introspect` with only that profile's variables, and compares
with the table in `scripts/variants/lib/variant-table.mjs`: name, identifiers, scheme (also in the iOS URL types), API
URL and host, web origin, variant, icon files (and that they exist), updates and channel, runtime version, the
required plugins, the Sign in with Apple and push entitlements and the Face ID text. It also checks that the
production host appears nowhere outside its allowed places (`scripts/contract/lib/prod-host.mjs`) and that
`.env.example` holds the Dev values. It prints one table row per variant and the features each variant switches on
(from the registry), and exits 1 with the differences.

`node scripts/variants/check-variants.mjs --bundles` adds, one variant at a time through `scripts/with-slot.mjs`,
`expo export --platform android --no-bytecode` into a scratch folder (`--out <dir>`, default the system temp folder)
and greps the bundle:

- Dev contains every `app/dev` route and the seeded mock strings; Stage and Production contain neither.
- Production has no URL to the dev or stage API; Dev and Stage have no URL to the production API.
- The bundle inlines its own `EXPO_PUBLIC_APP_VARIANT` and no other, so its features are the printed set.

It prints bundle size, output size and time per variant. `--variant <name>` (repeatable) limits either mode.

## Secrets and tokens

Names only; values never go in the repo, a doc or a message.

- `EXPO_TOKEN`: the Expo access token for builds from a script or CI. Locally `npx eas login` stores the session
  instead. It goes in the CI secret store, never in a file.
- `EXPO_PUBLIC_SENTRY_DSN`: per variant, in that variant's EAS environment (public, compiled into the app).
- `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`: EAS secrets for source-map upload, only with a DSN.
- Apple and Google signing (certificates, provisioning profiles, keystore, push keys): EAS credentials, managed by
  `eas credentials`, never in the repo.
- Everything else per variant is public and lives in `eas.json` (`env`) or `.env.example`.

## EAS profiles

| Profile | Variant | Distribution | Notes |
|---|---|---|---|
| `development` | Dev | internal | `developmentClient: true`, Android APK |
| `preview` | Stage | internal | Android APK |
| `production` | Production | store | `autoIncrement`; `submit.production` is still empty |

All extend `base` (Node and pnpm versions). The app version source is remote (EAS keeps the build numbers).

## The first Dev build needs from the owner

1. A free Expo account that owns the EAS project in `app.json` (`owner`, `extra.eas.projectId`), and an access token
   from it as `EXPO_TOKEN` (CI) or `npx eas login` (this laptop).
2. For iOS: an Apple Developer team to sign `com.greyball.app.dev` (Sign in with Apple and push capabilities); the
   APK needs no account beyond Expo.
3. Then `npx eas build --profile development --platform android` (or `ios`), run by the owner.
