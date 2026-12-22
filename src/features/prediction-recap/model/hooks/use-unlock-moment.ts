import { useSyncExternalStore } from 'react';

import { getUnlockMoment, subscribeUnlockMoment } from '../unlock-moment-store';

export function useUnlockMoment() {
    return useSyncExternalStore(
        subscribeUnlockMoment,
        getUnlockMoment,
        getUnlockMoment,
    );
}
