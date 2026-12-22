import type { LocalAuthenticationOptions } from 'expo-local-authentication';
import { AppState, type AppStateStatus } from 'react-native';

import {
    BIOMETRICS_ONLY_ENABLE_OPTIONS,
    DISABLE_OPTIONS,
    UNLOCK_OPTIONS,
} from '@/features/face-id-lock/config/face-id-lock';
import { isAwayTooLong } from '@/features/face-id-lock/lib/is-away-too-long';
import { toLockFailure } from '@/features/face-id-lock/lib/to-lock-failure';
import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { reportError } from '@/shared/lib/error-reporter';

import {
    readFaceIdSetting,
    writeFaceIdSetting,
} from './face-id-setting-storage';
import { localAuthentication } from './local-authentication';

export interface FaceIdLockSnapshot {
    enabled: boolean;
    locked: boolean;
    covered: boolean;
    failure: LockFailure | null;
}

const coldStartLocked =
    localAuthentication !== null &&
    isFeatureEnabled('faceId') &&
    readFaceIdSetting();
let snapshot: FaceIdLockSnapshot = {
    enabled: coldStartLocked,
    locked: coldStartLocked,
    covered: false,
    failure: null,
};
let systemPromptOpen = false;
let promptedThisLock = false;
let backgroundedAt: number | null = null;
let lastStatus: AppStateStatus = AppState.currentState;
const listeners = new Set<() => void>();
let stopAppState: (() => void) | null = null;

function update(next: Partial<FaceIdLockSnapshot>): void {
    snapshot = { ...snapshot, ...next };
    for (const listener of listeners) {
        listener();
    }
}

function promptOnceInForeground(): void {
    if (promptedThisLock || !snapshot.locked) {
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
    if (snapshot.enabled) {
        update({ covered: true });
    }
}

function lock(): void {
    promptedThisLock = false;
    update({ locked: true, covered: false, failure: null });
    promptOnceInForeground();
}

function returnToForeground(): void {
    const awayFrom = backgroundedAt;
    backgroundedAt = null;
    if (!snapshot.enabled) {
        return;
    }
    if (
        awayFrom !== null &&
        (snapshot.locked || isAwayTooLong(awayFrom, Date.now()))
    ) {
        lock();
        return;
    }
    update({ covered: false });
    promptOnceInForeground();
}

function onAppStateChange(status: AppStateStatus): void {
    lastStatus = status;
    if (systemPromptOpen) {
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

async function authenticate(
    options: LocalAuthenticationOptions,
): Promise<LockFailure | null> {
    if (!localAuthentication) {
        return 'unavailable';
    }
    systemPromptOpen = true;
    try {
        const result = await localAuthentication.authenticateAsync(options);
        return result.success ? null : toLockFailure(result.error);
    } catch (error) {
        reportError(error);
        return 'error';
    } finally {
        systemPromptOpen = false;
    }
}

export function getFaceIdLockSnapshot(): FaceIdLockSnapshot {
    return snapshot;
}

export function subscribeFaceIdLock(listener: () => void): () => void {
    listeners.add(listener);
    if (!stopAppState) {
        const subscription = AppState.addEventListener(
            'change',
            onAppStateChange,
        );
        stopAppState = () => subscription.remove();
    }
    promptOnceInForeground();
    return () => {
        listeners.delete(listener);
        if (listeners.size > 0) {
            return;
        }
        stopAppState?.();
        stopAppState = null;
    };
}

export async function unlockFaceIdLock(): Promise<void> {
    if (systemPromptOpen || !snapshot.locked) {
        return;
    }
    const failure = await authenticate(UNLOCK_OPTIONS);
    update(
        failure
            ? { failure }
            : { locked: false, covered: false, failure: null },
    );
    catchUpWithAppState();
}

export async function setFaceIdLockEnabled(
    enabled: boolean,
): Promise<LockFailure | null> {
    if (systemPromptOpen || enabled === snapshot.enabled) {
        return null;
    }
    const failure = await authenticate(
        enabled ? BIOMETRICS_ONLY_ENABLE_OPTIONS : DISABLE_OPTIONS,
    );
    if (!failure) {
        writeFaceIdSetting(enabled);
        update({ enabled });
    }
    catchUpWithAppState();
    return failure;
}
