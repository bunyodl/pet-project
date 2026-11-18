---
name: expo-data-fetching
description: Use when implementing or debugging ANY network request, API call, or data fetching. Covers fetch API, React Query, SWR, error handling, caching, offline support, loading/empty/error screen states, and Expo Router data loaders (`useLoaderData`).
license: MIT
---

<!-- greyball-mobile: vendored from expo/skills@dfdebcc (plugins/expo/skills/expo-data-fetching), MIT licence, text in ../LICENSES/expo-skills.LICENSE. Local changes carry a "greyball-mobile:" comment. -->

> **In this repo** this skill is reference; the repo's rules win where they differ: `CLAUDE.md`, `CODING_STANDARDS.md`, your task file and the project skills `task`, `port-from-web` and `styling`. The differences that recur: (1) Dependencies change only in a dependency task: outside one, never run `npx expo install` or any other command that installs, removes or upgrades a package; name the package and the reason in your final message instead. (2) Styling is Uniwind classes with the tokens in `src/global.css`. Components come from the kit in `src/shared/ui` (`@expo/ui` is not a dependency of this app) and icons from `lucide-react-native`. (3) The app runs in the Greyball Dev client, a development build, never Expo Go; Metro or an export is started only when your task file says so. (4) Routes live in the root `app/` folder; never create `src/app/`. Skills named here that are not in `.claude/skills/` are not available.

# Expo Networking

**You MUST use this skill for ANY networking work including API requests, data fetching, caching, or network debugging.**

## References

Consult these resources as needed:

```
references/
  expo-router-loaders.md        Route-level data loading with Expo Router loaders (web, SDK 55+)
  offline-and-cancellation.md   NetInfo network status, offline-first React Query, AbortController
```

## When to Use

Use this skill when:

- Implementing API requests
- Setting up data fetching (React Query, SWR)
- Using Expo Router data loaders (`useLoaderData`, web SDK 55+)
- Debugging network failures
- Implementing caching strategies
- Handling offline scenarios

## Preferences

- Avoid axios, prefer expo/fetch

## Every Screen Has Four States

Design **loading**, **error**, **empty**, and **content** for screens that load data. These can overlap: a refresh error should coexist with cached content.

- **Loading ≠ empty.** Empty means *resolved with zero items*, not missing data. Handle initial loading, failure, and hydration before checking list length. In TanStack Query v5, `isLoading` means the first fetch is running; a disabled or offline-paused query can have no data without being loading. Show the prerequisite or offline state in that case.
- **Empty is a designed state, not a blank list.** Use `ListEmptyComponent` on FlatList/FlashList: explain why it is empty and offer the relevant next action. "No items yet" can offer Create; "No results" should offer changing or clearing the search/filter.
- **Refetches keep stale content.** Render cached `data` even if a refresh fails, with a nonblocking error and retry. Use `isLoading` for first-fetch spinners and `isFetching` for background activity; prefer a skeleton for a slow initial load with a known layout, and `RefreshControl` for user-initiated refresh.
- **Gate on hydration.** When initial UI or a redirect depends on persisted state (auth token, onboarding flag), the root layout renders nothing - or the splash - until that state has loaded. Deciding on unhydrated state flashes the wrong screen on every cold start and misroutes deep links that arrive before hydration.

**Saves preserve work.** While a mutation is pending, disable repeat submission. On failure, retain the draft, show an inline error, and let the user retry; clear or dismiss only after success. If updating optimistically, restore the previous value or mark the edit as unsynced on failure. Verify with a failed save followed by retry.

## How requests are made in this repo

<!-- greyball-mobile: this section and the two after it replace the upstream "Common Issues & Solutions", "Decision Tree", "Common Mistakes" and "Example Invocations": raw `fetch` calls, a query client with its own defaults, an error class and retry loop, bearer-token storage and refresh, dotenv files per environment, and an offline request queue. None of those is how this app works. -->

- **Three clients, nothing else.** Signed-out requests go through the API client (`src/shared/api/api-client.ts`); every Better Auth route goes through `authClient` in the session module; every other signed-in request goes through the authenticated client in `entities/user`. No slice calls `fetch` itself.
- **Base URL.** The client reads `EXPO_PUBLIC_API_URL`, the dev API. Values per variant come from `app.config.ts` and EAS; `.env.development` and `.env.production` files are not loaded here.
- **Sign-in is a cookie.** The session is the API session cookie, kept in secure storage by the session module (`src/shared/lib/session`). Only that module (its `authClient`) and the authenticated client in `entities/user` send it. Every write, signed in or not, carries the website `Origin`, which the three clients add themselves: `api-client.ts`, the session module's `authClient` and the authenticated client. Outside those files no code sets `Cookie`, `Origin` or `Authorization`, and there is no bearer token to store or refresh.
- **Query defaults** live in `src/shared/utils/query-client.ts` (60 s stale, 1 retry), and the provider in `src/app-shell/providers`. A slice sets its own `staleTime` or `retry` only when its task file says so.
- **No offline queue.** Everything fetched is saved for offline reading. Mutations are never queued (`networkMode: "always"`): an action needs a connection and says so when there is none.
- **Errors** go through the API client and its error helpers, and every failed call is shown to the user (toast, inline message or error state).

## React Query patterns

**Fetching data**:

```tsx
import { useQuery } from "@tanstack/react-query";

function UserProfile({ userId }: { userId: string }) {
  const { data, fetchStatus, error, refetch } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId),
  });

  if (data === undefined) {
    if (error) return <ErrorState message={error.message} onRetry={() => refetch()} />;
    if (fetchStatus === "paused") return <OfflineState />;
    return <Loading />;
  }

  return (
    <>
      {error && <InlineError message="Could not refresh. Showing saved data." onRetry={() => refetch()} />}
      {data === null ? <EmptyState message="User not found" /> : <Profile user={data} />}
    </>
  );
}
```

**Mutations**:

```tsx
import { useMutation, useQueryClient } from "@tanstack/react-query";

function CreateUserForm() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const handleSubmit = (data: UserData) => {
    if (mutation.isPending) return;
    mutation.mutate(data);
  };

  // Form keeps its draft on error and disables Submit while isLoading.
  return <Form onSubmit={handleSubmit} isLoading={mutation.isPending} error={mutation.error?.message} />;
}
```

## Offline and cancellation

Online state, the offline banner and refetch on reconnect come from `src/shared/lib/offline`; use them instead of wiring NetInfo yourself. React Query cancels a query when its component unmounts. [./references/offline-and-cancellation.md](./references/offline-and-cancellation.md) shows the mechanism underneath.

<!-- greyball-mobile: the closing section, which had agents send reports about this skill to Expo through an Expo command-line tool, was removed. -->
