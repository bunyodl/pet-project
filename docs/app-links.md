# App links

A link from outside (mail, browser, another app) only opens a screen: no write, no extra request, no external page.

## How a link is resolved

- Schemes per variant (`app.config.ts`): `greyball-dev://` (Dev), `greyball-stage://` (Stage), `greyball://` (Production).
  The native build registers the scheme (iOS URL type, Android intent filter) from `scheme`.
- Every system link passes `redirectSystemPath` in `app/+native-intent.ts`, which calls `resolveAppLink`
  (`src/shared/lib/app-link/resolve-app-link.ts`) inside a `try`; any throw opens `/`.
- The table (`app-link-table.ts`) is built from `src/shared/config/routes.ts`: `/`, `/events-hub`, `/events/[eventSlug]`,
  `/fights/[fightId]`, `/fighters/[fighterSlug]`, `/organizations/[organizationSlug]`, `/explore`, `/me`,
  `/notifications`, `/leaderboard`, `/reset-password`, `/verify-email`, `/wrapped/invite`, `/recap/[eventSlug]`.
- Query keys kept per row: `tab` on events and fighters, `token` on reset password, `token` and `error` on verify email;
  all others drop. A `redirect` value is never kept, so a link cannot set where Sign In returns to.
- Opens Home (unsafe): `//host`, a backslash or control character, any other scheme (`https:`, `javascript:`, `exp:`),
  `.` or `..` segments.
- Shows Page Not Found: a well-formed path with no table row (also a parameter outside `A-Z a-z 0-9 . _ ~ -`). It
  resolves to `/page-not-found`, which no route declares, so the router shows `app/+not-found.tsx`.
- A table route whose flag is off is not opened (`Stack.Protected` in its layout, no redirect). A signed-out user on a signed-in
  route meets the existing guards (`SessionGate`), which send them to Sign In with the safe return path.
- Dev check: `/dev/links` lists one button per table row plus the reject cases and a flag-off route.

## Email links (backend question 3 in `WAVES.md`)

The reset and verify screens open from `greyball-<variant>://reset-password?token=…` and
`greyball-<variant>://verify-email?token=…`. What the mails carry is the backend's call; the app sends today:

| Mail | The app sends | Value per variant (Dev / Stage / Production) |
|---|---|---|
| Verify email | `callbackURL` = `${EXPO_PUBLIC_WEB_ORIGIN}/` (`src/entities/user/api/send-verification-email.ts`, R57: no app scheme is sent) | the website home page, until the backend lets the app handle the link (B15) |
| Reset password | `redirectTo` = `EXPO_PUBLIC_WEB_ORIGIN/reset-password` | `https://www.dev.greyball.com/reset-password`, `https://www.stage.greyball.com/reset-password`, `https://greyball.com/reset-password` |

The backend must allow as redirect / callback targets, per variant: `greyball-dev://`, `greyball-stage://`, `greyball://`
(paths `/verify-email` and `/reset-password`). Reset mails open the website until the app sends
`greyball-<variant>:///reset-password` as `redirectTo` (`src/entities/user/api/request-password-reset.ts`).

## Universal links (off: not built)

`https://greyball.com/...` links that open the app need, from the company:

- `https://<domain>/.well-known/apple-app-site-association` with the Apple Team ID and bundle ids
  (`com.greyball.app`, `.stage`, `.dev`) and the paths above.
- `https://<domain>/.well-known/assetlinks.json` with the package names and the SHA-256 of each Play app signing key.
- One domain per variant (`greyball.com`, `www.stage.greyball.com`, `www.dev.greyball.com`).

Then the app adds `ios.associatedDomains` (`applinks:<domain>`) and an Android `intentFilters` entry (`autoVerify`,
`https`, the host) in `app.config.ts`, and `resolveAppLink` accepts `https://<domain>` as its own prefix (it opens
Home today).

## Back target after a cold start

Expo Router 58 `unstable_settings.anchor` (Router settings docs): `anchor: 'index'` in `app/(site)/_layout.tsx` puts Home
under a cold-started detail screen, and `anchor: '(site)'` in `app/_layout.tsx` does it for `(full)`, `(account)` and
`(auth)` routes (`/recap/…`, `/notifications`, `/reset-password`). Only the first state from a link gets the anchor.

## External links

Every external page goes through `openLink` (`src/shared/lib/open-link.ts`), the only `expo-web-browser` user:

- Terms and Privacy: sign-up consent row, guest profile, settings. Support mail: sign-in code, guest profile, settings.
- Event ticketing (hero, refund link), event watch row, organization website and detail rows, rankings source.
- Two-factor setup opens the authenticator (`otpauth://totp/`).
- One direct `Linking.openURL`: `src/shared/lib/open-mail-app.ts` opens the mail app (`message://`, blank `mailto:`)
  after reset and verify mails; fixed URLs, no input. `openLink` refuses both, so it is reported, not changed.
