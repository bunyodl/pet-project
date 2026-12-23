# Publishing an over-the-air update

An EAS Update replaces the JavaScript bundle and assets of an installed build. It describes the steps; nothing in
this repo runs them. Only the orchestrator or the owner publishes, signed in to the Expo account that owns the
project in `app.json` (`owner`, `extra.eas.projectId`). No token goes in a file, a doc or a message.

## What an update can and cannot change

- Can: screens, styles, copy, logic, feature-flag sources in `src/shared/config/feature-flags/registry.ts`, images and
  fonts loaded from JavaScript, `EXPO_PUBLIC_*` values (they are inlined into the bundle at publish time).
- Cannot: native packages (anything added to or removed from `package.json` that has native code), config plugins,
  `app.json` / `app.config.ts` native settings (identifiers, scheme, permissions text, entitlements, splash, icons),
  the Expo SDK or React Native version. Each of these needs a new build.
- The runtime version uses the `fingerprint` policy (`app.config.ts`): a hash of the native inputs (native packages,
  config plugins, the resolved app config). A native change gives a new runtime version, so the installed build
  does not get that update; make a new build for it. Publish with the same `APP_VARIANT` as the build, or the
  fingerprint differs and no build receives the update.

## Pre-publish checklist

Run on the commit to publish; every line must pass.

1. Gates: `pnpm verify`, `pnpm check`, `pnpm test:timezone`, `pnpm smoke`, `pnpm check:native`,
   `npx expo install --check`, `npx expo-doctor`, `gh run list --branch main --limit 1` (success).
2. Contract: `pnpm contract:check --specs <work>/reference/api --skip-backend-branches` (or live with both swagger
   variables set); `pnpm test:live --require-auth` with the QA account against the dev API.
3. Hygiene: `npx jest src/tests/unit/release-hygiene.spec.ts` (no console.log, debugger, ids, env files, secrets,
   production host or `app/dev` imports in what ships).
4. Variants: `node scripts/variants/check-variants.mjs` and `node scripts/variants/check-variants.mjs --bundles`.
5. Dependencies: `pnpm audit --prod` and `pnpm audit`; no high or critical production advisory.
6. Native drift: `git diff --stat <build commit>..HEAD -- package.json pnpm-lock.yaml app.json app.config.ts eas.json`
   shows no native dependency or config change since the installed build; otherwise build first.

## Publish, one channel at a time

The channel and EAS environment match the build profile (`eas.json`). Start with `development`.

```sh
APP_VARIANT=development npx eas-cli@<version> update --channel development --environment development \
  --platform android --message "<what changed>"
APP_VARIANT=preview npx eas-cli@<version> update --channel preview --environment preview \
  --platform all --message "<what changed>"
APP_VARIANT=production npx eas-cli@<version> update --channel production --environment production \
  --platform all --message "<what changed>"
```

`--platform android` while only an Android build exists. Keep the update group id the command prints.

## Roll back

```sh
npx eas-cli@<version> update:rollback <update group id> --message "<why>"
```

The group must be the latest on its branch and runtime version: the previous update is republished, or the build's
embedded bundle when there is none. To put back a specific older group:
`npx eas-cli@<version> update:republish --group <older group id> --message "<why>"`.

## On the phone afterwards

- Development build: open the app, Extensions tab, sign in to the Expo account, open the update from the
  `development` branch. Preview and production builds download it on launch and apply it on the next start
  (close and reopen up to twice).
- The app starts past the splash with no red screen or error boundary; Home, an event, a fighter and Profile load
  from the API of that variant.
- The guest Profile shows "Version" with the expected `version`; the features of that variant (`check-variants`
  table) are the ones shown.
- Sign in, sign out and one prediction pick still work; a screen changed by the update shows the change.
- If the app crashes on start, roll back at once, then check criterion 6 (a native change was missed).
