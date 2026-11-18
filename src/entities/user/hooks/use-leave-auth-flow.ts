import { type Href, useRouter } from 'expo-router';

/**
 * After sign-in or sign-up: goes to `redirectTo` (a safe app path, query
 * allowed) and takes the auth screens out of the history. A screen for that
 * path already in the history comes to the top with the new query, instead
 * of a second copy being pushed.
 */
export function useLeaveAuthFlow(): (redirectTo: string) => void {
    const router = useRouter();

    return (redirectTo: string) => router.dismissTo(redirectTo as Href);
}
