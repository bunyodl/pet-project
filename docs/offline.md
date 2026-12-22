# Offline

Every page you open is saved on the phone and opens again without a connection, under the offline banner.
Saves, follows, reminders and settings work offline because they live on the phone; everything that changes your
account or your picks needs a connection and says "Needs a connection. Try again when you're back online."
Nothing is queued in secret: an action either works locally or refuses at once.

The lists below are the tables in `src/tests/unit/offline-coverage.spec.ts`, which fails when a file that reads a
query or runs a mutation is missing from them. Add the new file there with its verdict, then update this page.

## Saved pages (go into the saved copy)

- Events: event details, the fight page, the events list and hub organisations, "fighting this week".
- Fighters: fighter details and the Explore fighters list.
- Organisations: details, their events (list and infinite), featured organisations, the Explore list and counts.
- Regions.
- Your session user (`['user', 'me']`), reset to signed out at session end.
- Your predictions: profile, picks (list and infinite), your picks on an event, event and fight prediction stats.
  These are private and are removed at session end.
- `useInfiniteEntityQuery` itself: saved unless the caller passes `meta: { persist: false }`.

## Not saved (`meta: { persist: false }`)

- Mock data: every query fed from `src/shared/api/mock/` (achievements, leaderboard, rankings, round scoring and
  scorecards, Fans vs Judges, live round and live bout, notifications feed and settings, two-factor status,
  penalties, trending searches, personalise options, organisation roster, unlock, season and recap widgets,
  attended count, the fight-scoring dev route). The spec fails if one of them is marked saved.
- Search: search results.
- Pickers and form checks: the filter sheet's event count, username availability.
- Session lists: active sessions, connected accounts, sign-in methods.
- Phone stores (already on the phone): follow, saved events, reminders, prediction settings, profile extras,
  notification read state, search history, last seen level, Wrapped invite, intro seen, saved favourites, guest
  prompt, the offline-data switch and size.
- Device state: notification permission, Face ID kind, the launch link.
- One-time links: the email verification link.

## Actions that refuse offline

Each is checked where it is pressed: `requireOnline()` (toast), `useOnlineAction` (toast) or an offline button
(`useIsOnline()` with the kit `OfflineDisabledButton` or the needs-connection toast). All show the one message.

- Predictions: submit a pick, confirm a pending pick, create and update a prediction.
- Round scoring: lock a round, lock the after-fight card.
- Edit Profile: save profile settings.
- Password: change password, set-password link.
- Email: resend the verification email, verify email from Security.
- Two-factor: start enrolment, verify the code, open backup codes, remove a trusted device, turn off.
- Account deletion.
- Sign-out: sign out, sign out one session, sign out all other sessions.
- Sign-in: email and password, the emailed sign-in code, Google.
- Sign-up.
- Password reset: forgot password, reset password.
- Connected accounts: connect and disconnect Google.

## Actions that work offline

- Notification settings, clear saved pages, keep pages offline, search history: phone stores.
- Follow, save and reminders also work offline through their own phone stores (no mutation).

## Session end

Sign-out, a 401 from any call and a missing cookie at start all run `clearPrivateData`
(`src/shared/lib/session/clear-private-data.ts`), which at once, in memory and in the saved copy:

- sets the session user to signed out;
- removes every `['prediction', ...]` query (profile, picks, event picks, stats);
- removes every other `['user', ...]` query (sessions, connected accounts, two-factor status);
- removes the notifications feed;
- forgets the guest prompt dismissal.

Public pages (events, fighters, organisations) stay. Phone stores (follow, saved events, reminders, scorecards,
prediction settings) stay on the phone keyed by user id, so another user or a guest reads nothing of them; account
deletion removes them (`clearLocalUserData`). `src/tests/unit/offline-session-end.spec.tsx` proves all of this.

The saved copy never holds the session cookie, a token or a password: the cookie lives in secure storage and the
session lists are not saved.

## Limits

- 7 days: the saved copy and every query's memory life (`QUERY_CACHE_MAX_AGE_MS`).
- App version change: the cache buster is the app version plus `CACHE_SCHEMA_VERSION`; a new version drops the whole
  copy.
- Size: at most `QUERY_CACHE_MAX_CHARS` (4,000,000 characters). Over it, whole queries are dropped, oldest public
  first and user data last, so the copy is never cut in the middle of a query.
- Mutations use `networkMode: 'always'`: offline they fail at once instead of waiting in a hidden queue.
