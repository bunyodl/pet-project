# Analytics

One seam reports what people do: `track(name, payload)` in `src/shared/lib/analytics/analytics.ts`. No provider is
registered, so the default no-op provider receives every event and nothing leaves the phone. The company has not
chosen an analytics tool yet; choosing one is the input that switches this on.

## Events

`src/shared/lib/analytics/events.ts` (`AnalyticsEventMap`) is the source; this table mirrors it.

| Event | Payload | Sent from |
|---|---|---|
| `sign_in` | `method`: email, google, apple | sign-in success (`auth-sign-in`) |
| `sign_up` | none | sign-up success (`auth-sign-up`) |
| `pick_start` | `event_id`, `bout_id` | first fighter tap in the Predict sheet (`predict-pick`) |
| `pick_submit` | `event_id`, `bout_id`, `method` | Lock In in the Predict sheet (`predict-pick`) |
| `follow`, `unfollow` | `kind`: fighter, organization | follow toggle (`follow`) |
| `event_saved` | none | save toggle, when it saves (`save-event`) |
| `reminder_set` | `lead_minutes` | reminder scheduled (`event-reminder`) |
| `score_round_locked` | `rounds`, `scored_live` | live round locked (`score-round`) |
| `card_locked` | `rounds`, `scored_live` | after-fight card locked (`score-fight`) |
| `share` | `kind`: scorecard, recap, achievement, wrapped | share sheet closed after a capture (`share-card`) |
| `wrapped_opened` | none | Wrapped opened from the invite, the Home card or the Profile row |
| `search` | `scope`, `result_count` | a search result opened (`search-results`) |
| `screen_view` | `name` | every pathname change (`src/app-shell/analytics/screen-view-tracker.tsx`) |

`screen_view` names come from `toScreenName(segments)`: route groups dropped, dynamic segments kept as written
(`/events/[eventSlug]`), never the slug value. The seam hands `screen_view` to the provider's `screen`, every other
event to its `track`.

## Never in an event

- Personal data: user ids, names, usernames, e-mails, avatars, locations.
- Typed text: search queries, bios, any input value.
- Tokens, cookies, session or device identifiers.
- Words that say where the traffic comes from (mobile, app, Expo) in anything sent to a company system.

A new field is an id, an enum value, a count or a boolean, typed in `AnalyticsEventMap`; never a free-form string.

## Plugging in a provider

1. Add one file under `src/app-shell/analytics/` that implements `AnalyticsProvider`
   (`track`, `screen`, optional `identify` and `reset`) on top of the chosen tool.
2. Call `setAnalyticsProvider(provider)` once at start-up, next to `installGlobalErrorHandler()` in `app/_layout.tsx`.
3. Errors a provider throws are swallowed by `track`; a broken provider never breaks a screen.

Adding the tool's package is a dependency task. Until then `setAnalyticsProvider(` appears only in the seam and its
spec.

## Consent

If the company needs a consent prompt before tracking, that is a separate task; the provider must not be registered
before consent is given.
