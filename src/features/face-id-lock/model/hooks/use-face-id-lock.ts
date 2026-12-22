import { useSyncExternalStore } from 'react';

import { getFaceIdLockSnapshot } from '@/features/face-id-lock/model/lock-snapshot';
import { subscribeFaceIdLock } from '@/features/face-id-lock/model/lock-store';

export function useFaceIdLock() {
    return useSyncExternalStore(
        subscribeFaceIdLock,
        getFaceIdLockSnapshot,
        getFaceIdLockSnapshot,
    );
}
