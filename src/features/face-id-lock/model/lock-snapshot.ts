import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import { readFaceIdSetting } from './face-id-setting-storage';
import { localAuthentication } from './local-authentication';

export interface FaceIdLockSnapshot {
    enabled: boolean;
    locked: boolean;
    covered: boolean;
    failure: LockFailure | null;
}

const coldStartLocked =
    localAuthentication !== null && isFeatureEnabled('faceId') && readFaceIdSetting();
let snapshot: FaceIdLockSnapshot = {
    enabled: coldStartLocked,
    locked: coldStartLocked,
    covered: false,
    failure: null,
};
const listeners = new Set<() => void>();

export function getFaceIdLockSnapshot(): FaceIdLockSnapshot {
    return snapshot;
}

export function updateFaceIdLock(next: Partial<FaceIdLockSnapshot>): void {
    snapshot = { ...snapshot, ...next };
    for (const listener of listeners) {
        listener();
    }
}

export function addSnapshotListener(listener: () => void): void {
    listeners.add(listener);
}

export function removeSnapshotListener(listener: () => void): number {
    listeners.delete(listener);
    return listeners.size;
}
