import { useSyncExternalStore } from 'react';

import {
    getPendingSignIn,
    subscribePendingSignIn,
} from '@/shared/api/mock/sign-in-code/pending-sign-in';

export function usePendingSignIn() {
    return useSyncExternalStore(subscribePendingSignIn, getPendingSignIn);
}
