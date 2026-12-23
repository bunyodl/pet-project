import { AppState, type AppStateStatus } from 'react-native';

import {
    BIOMETRICS_ONLY_ENABLE_OPTIONS,
    DISABLE_OPTIONS,
    UNLOCK_OPTIONS,
} from '@/features/face-id-lock/config/face-id-lock';
import { isAwayTooLong } from '@/features/face-id-lock/lib/is-away-too-long';
import type { AuthFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { authenticate, isSystemPromptOpen } from './authenticate';
import { writeFaceIdSetting } from './face-id-setting-storage';
import {
    addSnapshotListener,
    getFaceIdLockSnapshot,
    removeSnapshotListener,
    updateFaceIdLock,
} from './lock-snapshot';

let promptedThisLock = false;
let backgroundedAt: number | null = null;
let lastStatus: AppStateStatus = 'active';
let stopAppState: (() => void) | null = null;

function promptOnceInForeground(): void {
    if (promptedThisLock || !getFaceIdLockSnapshot().locked) {
        return;
    }
    if (AppState.currentState === 'background') {
        return;
    }
    promptedThisLock = true;
    void unlockFaceIdLock();
}

function leave(status: AppStateStatus): void {
    if (status === 'background') {
        backgroundedAt ??= Date.now();
    }
    if (getFaceIdLockSnapshot().enabled) {
        updateFaceIdLock({ covered: true });
    }
}

function lock(): void {
    promptedThisLock = false;
    updateFaceIdLock({ locked: true, covered: false, failure: null });
    promptOnceInForeground();
}

function returnToForeground(): void {
    const awayFrom = backgroundedAt;
    backgroundedAt = null;
    const { enabled, locked } = getFaceIdLockSnapshot();
    if (!enabled) {
        return;
    }
    if (awayFrom !== null && (locked || isAwayTooLong(awayFrom, Date.now()))) {
        lock();
        return;
    }
    updateFaceIdLock({ covered: false });
    promptOnceInForeground();
}

function onAppStateChange(status: AppStateStatus): void {
    lastStatus = status;
    if (isSystemPromptOpen()) {
        return;
    }
    if (status === 'active') {
        returnToForeground();
    } else {
        leave(status);
    }
}

function catchUpWithAppState(): void {
    if (lastStatus === 'background') {
        leave(lastStatus);
    }
}

export function subscribeFaceIdLock(listener: () => void): () => void {
    addSnapshotListener(listener);
    if (!stopAppState) {
        const subscription = AppState.addEventListener('change', onAppStateChange);
        stopAppState = () => subscription.remove();
    }
    promptOnceInForeground();
    return () => {
        if (removeSnapshotListener(listener) > 0) {
            return;
        }
        stopAppState?.();
        stopAppState = null;
    };
}

export async function unlockFaceIdLock(): Promise<void> {
    if (isSystemPromptOpen() || !getFaceIdLockSnapshot().locked) {
        return;
    }
    const result = await authenticate(UNLOCK_OPTIONS);
    updateFaceIdLock(
        result ? { failure: result.failure } : { locked: false, covered: false, failure: null },
    );
    catchUpWithAppState();
}

export async function setFaceIdLockEnabled(enabled: boolean): Promise<AuthFailure | null> {
    if (isSystemPromptOpen() || enabled === getFaceIdLockSnapshot().enabled) {
        return null;
    }
    const failure = await authenticate(enabled ? BIOMETRICS_ONLY_ENABLE_OPTIONS : DISABLE_OPTIONS);
    if (!failure) {
        writeFaceIdSetting(enabled);
        updateFaceIdLock({ enabled });
    }
    catchUpWithAppState();
    return failure;
}

export function forgetFaceIdLock(): void {
    writeFaceIdSetting(false);
    promptedThisLock = false;
    updateFaceIdLock({ enabled: false, locked: false, covered: false, failure: null });
}
