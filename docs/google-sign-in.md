# Google sign-in

Google sign-in and Connected Accounts linking are built and switched off. The app never opens a browser for Google:
a native library gets a Google ID token on the phone and the app posts it to Better Auth. The library is not installed
yet, so the flow runs against a small provider interface and is ready for the library to plug in.

## The interface

`src/features/auth-google/lib/google-id-token.ts`:

- `GoogleIdTokenProvider`: `getIdToken(): Promise<string | 'cancelled'>`. It shows Google's account picker and
  resolves the ID token, or `'cancelled'` when the user closes it. A thrown error shows the flow's fallback message.
- `setGoogleIdTokenProvider(provider | null)`: sets the provider once at app start. The default is no provider:
  pressing a Google button shows "Sign in with Google isn't available yet." and sends no request.

The specs use a stub provider that returns a fixed token (`src/tests/unit/google-sign-in.spec.tsx`).

## Requests

Both go through `authPost` in `src/shared/lib/session/auth-request.ts`, which stores the session cookie like e-mail
sign-in (`src/features/auth-google/api/google-auth.api.ts`).

- Sign in: `POST /auth/sign-in/social` with `{ "provider": "google", "idToken": { "token": "<ID token>" } }`.
  Reply 200: `{ redirect: false, token, user }`. The `token` is dropped; `user` seeds the session query.
- Link (Connected Accounts, signed in only): `POST /auth/link-social` with the same body.
  Reply 200: `{ redirect: false, status: true }`; the linked accounts list is loaded again.
- Errors map to the messages in `lib/google-auth-errors.ts` (fallback for sign-in: "We couldn't sign you in with
  Google. Please try again.").

## The flow

`useGoogleSignIn(redirectTo)` is the Google button's `onGoogle` on Sign In, Sign Up and Welcome. On press: offline
shows the offline toast; otherwise provider, then one request, then `useLeaveAuthFlow` to the safe in-app redirect.
Cancel does nothing. The button is disabled only while the press is pending. `useLinkGoogleAccount()` does the same
for the Connect button in `ConnectedAccounts`, and refuses without a stored session.

## Switching it on

1. Company Google Cloud project: an OAuth consent screen and client IDs for iOS, Android (package name and the
   signing certificate SHA-1 of every build variant) and Web (the server client ID the ID token is issued for).
2. Backend: the `greyball-api` team enables the Better Auth `google` provider with those client IDs, so it accepts
   ID tokens whose audience is the app's client IDs.
3. A dependency task installs the native Google sign-in library and its Expo config plugin (iOS URL scheme from the
   iOS client ID), once its maintainer lists support for the app's React Native version.
4. A small provider file wraps the library as a `GoogleIdTokenProvider` and calls `setGoogleIdTokenProvider` at app
   start (`src/app-shell/providers`); `setGoogleIdTokenProvider` then joins the `auth-google` barrel.
5. The client IDs become `EXPO_PUBLIC_*` settings per variant (`docs/environment.md`); no client ID in the code.
6. Registry: set `googleSignIn` to `api` per variant in `src/shared/config/feature-flags/registry.ts`.
7. Mount `ConnectedAccounts` in Security settings if the design keeps a Connect button there.

## Unproven

- No live request was made: both fixtures are constructed from the prod types (`constructed-success.json` under
  `src/tests/fixtures/user/auth-sign-in-social/` and `auth-link-social/`). Record them at switch-on.
- Whether dev accepts a native Google ID token (audience, nonce) is untested.
- Error codes the backend sends for a bad or expired ID token are not recorded; they show the fallback message.
- Whether a first Google sign-in creates an account or needs `requestSignUp` is not confirmed.
- The native library's cancel and error shapes are not known until it is chosen.
