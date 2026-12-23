# Push notifications (app side)

Slice: `src/features/push-notifications`. Flag: `pushNotifications` (mock in Dev, off in Stage and Production).
Mounted once by `PushHost` (`src/app-shell/notifications`), which passes the prediction settings in.

## Notification contract

A notification carries `data`:

- `url`: an in-app path such as `/events/{slug}`, `/fighters/{slug}`, `/recap/{slug}`, `/leaderboard`,
  `/me/achievements`; at most 512 characters, starting with `/` (never `//`, never `https://`).
- `type`: one of the event types in `redesign/backend-requests-account.md` (B8), for example `fightResult`.

`resolveNotificationPath(data)` (`lib/notification-path.ts`) passes `url` through the app-link resolver
(`src/shared/lib/app-link`) and returns the route, or `null` when the path is not one the app links to.
A tap opens that route; `null` opens Home. An external URL is never opened.

## Listeners

- `model/push-listeners.ts`: a tap from the background and a cold-start tap (read once when the host mounts)
  route through the resolver; a repeated notification id is ignored.
- A notification received in the foreground shows the kit toast (title and body, "View" when it has a route),
  unless the master Push switch or its category switch is off (Notification settings, or Prediction settings
  for picks, results, achievements and leaderboard moves).
- `api/expo-notifications-port.ts` is the only file of this slice that imports `expo-notifications`.
  On web the listeners are no-ops; in Expo Go `getDevicePushToken()` returns a reason instead of a token.

## Registrar seam

`api/push-registrar.ts`: `PushRegistrar { register(device), unregister(device) }`, default
`noopPushRegistrar`, swapped with `setPushRegistrar()`. `syncPushRegistration(userId)` runs when the host
mounts and when the user changes:

- permission granted: request the token (Expo's kind by default) and register the device, for guests too;
- signed out, or permission no longer granted: unregister the stored device first;
- nothing runs unless the flag source is `api`; no build variant has that yet.

The endpoints it is meant for are B7 in `redesign/backend-requests-account.md`:
`POST /devices` (upsert by `deviceId`) and `DELETE /devices/{deviceId}`.

This slice never asks for permission. Two places do:

- the Push Notifications switch in Settings (`features/notification-settings`);
- Turn On in NotifPrime (`/notif-prime`, `views/onboarding`). It opens after Personalize when it has not
  been asked yet, from the Remind Me sheet's "Notifications are off" notice (`from: 'reminder'`), and after
  Follow turns on announcements while permission was never asked (`from: 'follow'`).

## Proof

- On the phone, Expo Go included: `/dev/push` shows the permission and the token result, and schedules a
  local notification in 5 seconds with a chosen `data.url`, which proves the foreground toast and tap routing.
- Unproven until a development build and a backend: a real token, remote delivery, `register` and `unregister`
  against B7, server-side filtering by B8.
