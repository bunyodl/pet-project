import { authenticateAsync } from 'expo-local-authentication';
import { AppState, type AppStateStatus } from 'react-native';

import { UNLOCK_PROMPT } from '@/features/face-id-lock/config/face-id-lock';
import { isAwayTooLong } from '@/features/face-id-lock/lib/is-away-too-long';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { reportError } from '@/shared/lib/error-reporter';

import { readFaceIdSetting, writeFaceIdSetting } from './face-id-setting-storage';

export interface FaceIdLockSnapshot {
    enabled: boolean;
    locked: boolean;
    covered: boolean;
}

const coldStartLocked = isFeatureEnabled('faceId') && readFaceIdSetting();
let snapshot: FaceIdLockSnapshot = {
    enabled: coldStartLocked,
    locked: coldStartLocked,
    covered: false,
};
let systemPromptOpen = false;
let promptedThisLock = false;
let backgroundedAt: number | null = null;
let lastStatus: AppStateStatus = 'active';
const listeners = new Set<() => void>();
let stopAppState: (() => void) | null = null;

function update(next: Partial<FaceIdLockSnapshot>): void {
    snapshot = { ...snapshot, ...next };
    for (const listener of listeners) {
        listener();
    }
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
    update({ locked: true, covered: false });
    promptUnlockOnShow();
}

function returnToForeground(): void {
    const awayFrom = backgroundedAt;
    backgroundedAt = null;
    if (!snapshot.enabled) {
        return;
    }
    if (awayFrom !== null && (snapshot.locked || isAwayTooLong(awayFrom, Date.now()))) {
        lock();
        return;
    }
    update({ covered: false });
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

async function authenticate(): Promise<boolean> {
    systemPromptOpen = true;
    try {
        const result = await authenticateAsync({
            promptMessage: UNLOCK_PROMPT,
        });
        return result.success;
    } catch (error) {
        reportError(error);
        return false;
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
        const subscription = AppState.addEventListener('change', onAppStateChange);
        stopAppState = () => subscription.remove();
    }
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
    if (await authenticate()) {
        update({ locked: false, covered: false });
    }
    catchUpWithAppState();
}

export function promptUnlockOnShow(): void {
    if (promptedThisLock || !snapshot.locked) {
        return;
    }
    promptedThisLock = true;
    void unlockFaceIdLock();
}

export async function setFaceIdLockEnabled(enabled: boolean): Promise<void> {
    if (systemPromptOpen || enabled === snapshot.enabled) {
        return;
    }
    const confirmed = await authenticate();
    if (confirmed) {
        writeFaceIdSetting(enabled);
        update({ enabled });
    }
    catchUpWithAppState();
}
