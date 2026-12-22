import { useSyncExternalStore } from 'react';

import { getPendingPick, subscribePendingPick } from '../pending-pick-store';

export function usePendingPick() {
    return useSyncExternalStore(
        subscribePendingPick,
        getPendingPick,
        getPendingPick,
    );
}
