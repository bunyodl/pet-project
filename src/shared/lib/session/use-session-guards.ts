import { useState } from 'react';

import { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';

export type SessionPageState = 'pending' | 'signed-in' | 'signed-out' | 'error';

export function useSessionPageState(): {
    state: SessionPageState;
    retry: () => void;
} {
    const { data: currentUser, isError, refetch } = useGetCurrentUser();

    const state: SessionPageState = currentUser
        ? 'signed-in'
        : currentUser === null
          ? 'signed-out'
          : isError
            ? 'error'
            : 'pending';

    return { state, retry: () => void refetch() };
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
