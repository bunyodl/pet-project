import { useState } from 'react';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import type { UserDetails } from '@/shared/lib/session/auth-types';

export type SessionPageState = 'pending' | 'signed-in' | 'signed-out' | 'error';

export function useSessionPageState(): {
    state: SessionPageState;
    retry: () => void;
} {
    const { data: currentUser, isError, refetch } = useGetCurrentUser();

    return { state: getSessionPageState(currentUser, isError), retry: () => void refetch() };
}

function getSessionPageState(
    currentUser: UserDetails | null | undefined,
    isError: boolean,
): SessionPageState {
    if (currentUser) {
        return 'signed-in';
    }
    if (currentUser === null) {
        return 'signed-out';
    }
    return isError ? 'error' : 'pending';
}

/**
 * Whether the visitor was already signed in when the first session answer
 * came. Signing in on the screen later does not change it, so the form's own
 * redirect is not raced.
 */
export function useSignedInOnArrival(): boolean {
    const { data: currentUser } = useGetCurrentUser();
    const [onArrival, setOnArrival] = useState<boolean | undefined>();

    if (onArrival === undefined && currentUser !== undefined) {
        setOnArrival(Boolean(currentUser));
    }
    return onArrival ?? false;
}
