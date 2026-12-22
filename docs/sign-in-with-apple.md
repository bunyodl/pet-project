# Sign in with Apple

Built and switched off: the `appleSignIn` flag is `off` in every variant, so no button is drawn and nothing is requested.

## What was built
- `src/features/auth-apple`: `useAppleSignIn(redirectTo)`, passed as `onApple` to the social sign-in group on Welcome,
  Sign In and Sign Up. The group draws the Apple button only on iOS with the flag on.
- `api/apple-native.ts` is the only file importing `expo-apple-authentication`: `isAppleAvailable()` and
  `requestAppleCredential()` (identity token, plus the name and e-mail Apple gives only on the first sign-in, or
  `'cancelled'`). Android and web report unavailable.
- `api/apple-auth.api.ts` posts the identity token, then the session is seeded as for e-mail sign-in and the user leaves
  the auth flow to the safe in-app redirect. Offline, `requireOnline()` refuses with the one offline message.
- `app.config.ts` sets `ios.usesAppleSignIn`; with the package installed Expo applies its plugin (the
  `com.apple.developer.applesignin` entitlement and `CFBundleAllowMixedLocalizations`).

## Request
`POST /api/v1/auth/sign-in/social` (Better Auth), body:

```json
{ "provider": "apple", "idToken": { "token": "<identity token>", "user": { "name": { "firstName": "", "lastName": "" }, "email": "" } } }
```

`idToken.user` is sent only when Apple returned a name or e-mail. No nonce is sent (the spec allows one; listed as a
backend request). The identity token, name and e-mail live only in the call: never logged, stored or put in the cache.

Errors: no identity token, a failed native call or an unknown error shows "We couldn't sign you in with Apple. Please
try again."; `404 PROVIDER_NOT_FOUND` (what the dev API answers today) shows "Sign in with Apple isn't available yet.";
cancel shows nothing. A double tap sends one request (the group and the hook both ignore a press while one runs).

## App Store rules
| Rule | Status |
|---|---|
| 5.1.1(v) account deletion in the app | Met: Delete Account in Settings. Backend: revoke the Apple tokens on deletion. |
| 4.8 Apple offered when other social sign-in is | Met while both are off. Switch `googleSignIn` on for iOS only together with `appleSignIn`. |

Connected Accounts in Settings shows "Apple" when the account list has an `apple` account, with no unlink button.

## Unproven until a development build on an iPhone with the company's Apple configuration
Test script, on a development build with `appleSignIn` on and the backend provider configured:
1. Welcome, Sign In and Sign Up each show "Continue with Apple" / "Sign in with Apple" above Google.
2. First sign-in: the Apple sheet asks for name and e-mail; the app lands on the redirect target, signed in, and the
   profile shows the Apple name.
3. Second sign-in (same Apple ID): no name is sent; the session still starts.
4. "Hide my e-mail": the account gets the private relay address.
5. Cancel the Apple sheet: no toast, no request.
6. Airplane mode: tapping Apple shows the offline message, no sheet.
7. Settings, Connected Accounts lists Apple; Delete Account works for an Apple-only account.

## Switching it on
1. Apple Developer: enable Sign in with Apple on each App ID (`com.greyball.app`, `.stage`, `.dev`); EAS-managed
   credentials pick the capability up on the next build. Create the Services ID and key if the backend needs them.
2. Backend: configure Better Auth's `apple` provider (client ID = the bundle ID(s) as audience) on dev, then prod.
3. Registry: set `appleSignIn` to `api` for the variant in `src/shared/config/feature-flags/registry.ts`.
4. Run the test script above, then switch the next variant.
