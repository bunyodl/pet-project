import { useSyncExternalStore } from 'react';

import {
    getFaceIdLockSnapshot,
    subscribeFaceIdLock,
} from '@/features/face-id-lock/model/lock-store';

export function useFaceIdLock() {
    return useSyncExternalStore(
        subscribeFaceIdLock,
        getFaceIdLockSnapshot,
        getFaceIdLockSnapshot,
    );
}
