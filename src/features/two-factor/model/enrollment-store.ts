import type { TwoFactorEnrollment } from '@/shared/api/mock/two-factor/two-factor';

import { watchEnrollmentLifetime } from './watch-enrollment-lifetime';

let current: TwoFactorEnrollment | null = null;
let stopWatching: (() => void) | null = null;
const listeners = new Set<() => void>();

function emit(): void {
    for (const listener of listeners) {
        listener();
    }
}

export function getEnrollment(): TwoFactorEnrollment | null {
    return current;
}

export function subscribeEnrollment(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export function clearEnrollment(): void {
    current = null;
    stopWatching?.();
    stopWatching = null;
    emit();
}

export function setEnrollment(enrollment: TwoFactorEnrollment): void {
    stopWatching?.();
    current = enrollment;
    stopWatching = watchEnrollmentLifetime(clearEnrollment);
    emit();
}
