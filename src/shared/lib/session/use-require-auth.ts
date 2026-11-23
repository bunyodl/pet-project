import { useRouter } from 'expo-router';

import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { signInHref } from '@/shared/lib/session/sign-in-href';
import { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';

export function useRequireAuth() {
    const router = useRouter();
    const currentPath = useCurrentPath();

    const {
        data: currentUser,
        isLoading: isLoadingCurrentUser,
        isFetching: isFetchingCurrentUser,
        isError: isCurrentUserError,
    } = useGetCurrentUser();

    const isAuthenticated = Boolean(currentUser);
    const isAuthResolving =
        currentUser === undefined &&
        (isLoadingCurrentUser || isFetchingCurrentUser);

    function redirectToSignIn(redirectPath = currentPath) {
        router.push(signInHref(redirectPath));
    }

    function requireAuth(options?: { redirectPath?: string }): boolean {
        if (isAuthResolving) return false;
        if (isCurrentUserError || currentUser === undefined) return false;
        if (!isAuthenticated) {
            redirectToSignIn(options?.redirectPath);
            return false;
        }
        return true;
    }

    return { isAuthenticated, requireAuth, redirectToSignIn };
}
