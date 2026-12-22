# Crash reporting

Sentry (`@sentry/react-native`) sits behind one port and is off until the company gives a DSN. Nothing is sent, and
the SDK is not even loaded, while it is off.

## The files

- `src/shared/lib/crash-reporting/crash-reporting.ts`: the port. `captureError(error, context?)` (returns the short
  reference the report carries, or `null`), `setCrashUser(id | null)`, `setCrashRoute(path)`,
  `afterCrashReportsSaved(then)`, `isCrashReportingOn()`. Off, every call is a no-op.
- `sentry-adapter.ts`: the only file importing `@sentry/react-native`; loaded lazily by the port.
- `scrub.ts`: pure; runs in `beforeSend` and `beforeBreadcrumb`.
- `reportError` (`src/shared/lib/error-reporter.ts`) forwards to `captureError`: `installGlobalErrorHandler` sets it as
  the reporter (the error reporter itself never loads the env, so the API client still loads without one).
- The root ErrorBoundary and the global error handler (`src/app-shell/error/`) call `captureError` once; the port
  reports each error object once, so an error seen by both is one report. The boundary shows `Ref XXXX-XX` when a
  report was made; the same text is the event's `reference` tag (the first six characters of its event id).
- `src/app-shell/providers/crash-user-sync.tsx`: mounted only when crash reporting is on; keeps the user id and the
  route in step with the session and the router; sign-out clears the user id at once.

## What is sent

- The error: name, message, stack (URL query strings removed from every message).
- The app variant (Sentry `environment`), the app version and build (Sentry's native app context), the OS and device
  model.
- The route path (expo-router's pathname, never a query) as the `route` tag.
- The signed-in user's id, nothing else of the user.
- Breadcrumbs of navigation and HTTP calls, scrubbed (no console breadcrumbs, no native automatic breadcrumbs).

## What is never sent

E-mail, username, name, tokens, cookies, request or response bodies, query strings, form values, push tokens, the
saved offline copy. `scrub.ts` drops every key matching `token|cookie|password|authorization|email` from breadcrumbs
and extras, removes URL query strings and fragments, drops `request`, and keeps only `id` on the user.
`sendDefaultPii`, sessions, client reports, screenshots, view hierarchy and tracing are off.

## Switching it on

1. In `src/shared/config/feature-flags/registry.ts` set `crashReporting` to `api` for the variant (for example
   `{ development: 'off', preview: 'api', production: 'api' }`).
2. Set `EXPO_PUBLIC_SENTRY_DSN` to the company's DSN for that variant in its EAS environment (or `.env.local` for a
   local build). With a DSN set, `app.config.ts` also adds the `@sentry/react-native/expo` plugin.
3. The company's step, not part of this app's code: the Sentry organisation and project, `SENTRY_AUTH_TOKEN`,
   `SENTRY_ORG` and `SENTRY_PROJECT` as EAS secrets for source-map upload, and "Prevent Storing of IP Addresses" in the
   project's security settings. Without the token set `SENTRY_DISABLE_AUTO_UPLOAD=true` or the native build fails.
4. Build a development build (EAS); the web build never reports.

## What to confirm on a development build

- A thrown error in a screen shows the boundary with `Ref XXXX-XX`, and Sentry has one event with that `reference` tag.
- A fatal JS crash arrives on the next launch; a native crash (a temporary `Sentry.nativeCrash()` call) arrives too.
- The event's user has only `id`; signing out and crashing again sends no user.
- No breadcrumb or extra holds a query string, a token, a cookie, a password or an e-mail.
- In Expo Go the app starts and JS errors report; native crash reporting is not available there.
