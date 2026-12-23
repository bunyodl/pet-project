import { watchEnrollmentLifetime } from './watch-enrollment-lifetime';

export interface ShownBackupCodes {
    codes: string[];
    setup: boolean;
}

let current: ShownBackupCodes | null = null;
let stopWatching: (() => void) | null = null;

export function getShownBackupCodes(): ShownBackupCodes | null {
    return current;
}

export function clearShownBackupCodes(): void {
    current = null;
    stopWatching?.();
    stopWatching = null;
}

export function setShownBackupCodes(shown: ShownBackupCodes): void {
    stopWatching?.();
    current = shown;
    stopWatching = watchEnrollmentLifetime(clearShownBackupCodes);
}
