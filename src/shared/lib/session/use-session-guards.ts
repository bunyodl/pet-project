import { type Href, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';

import { AUTH_REDIRECT_QUERY_PARAM } from '@/shared/config/auth';
import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';

// The sign-in route is not in the typed route list yet.
function signInHref(redirectPath: string): Href {
    return `/sign-in?${AUTH_REDIRECT_QUERY_PARAM}=${encodeURIComponent(redirectPath)}` as Href;
}

export type SessionPageState = 'pending' | 'signed-in' | 'error';

/** Signed-in screens: the session state, and signed-out visitors go to sign-in. */
export function useRequireSessionPage(): {
    state: SessionPageState;
    retry: () => void;
} {
    const router = useRouter();
    const currentPath = useCurrentPath();
    const { data: currentUser, isError, refetch } = useGetCurrentUser();

    useEffect(() => {
        if (currentUser !== null) return;
        router.replace(signInHref(currentPath));
    }, [currentUser, currentPath, router]);

    const state: SessionPageState = currentUser
        ? 'signed-in'
        : isError
          ? 'error'
          : 'pending';

    return { state, retry: () => void refetch() };
}

/** Sign-in, sign-up, forgot password: a visitor signed in on arrival leaves. */
export function useRedirectIfSignedIn(): void {
    const router = useRouter();
    const { data: currentUser } = useGetCurrentUser();
    // Decided on the first resolved session only, so signing in on this
    // screen does not race the form's own redirect.
    const hasDecidedRef = useRef(false);

    useEffect(() => {
        if (currentUser === undefined || hasDecidedRef.current) return;
        hasDecidedRef.current = true;
        if (!currentUser) return;
        // No referrer on a phone: the page they came from is the one below.
        if (router.canGoBack()) router.back();
        else router.replace('/');
    }, [currentUser, router]);
}
