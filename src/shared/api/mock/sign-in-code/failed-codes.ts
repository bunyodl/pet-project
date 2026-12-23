import { normalizeIdentifier } from '@/shared/api/mock/sign-in-code/normalize';
import type { SignInCodeCheck } from '@/shared/api/mock/sign-in-code/sign-in-code';
import { LOCK_MS, MAX_WRONG_CODES } from '@/shared/api/mock/sign-in-code/sign-in-code-data';

interface Failures {
    wrong: number;
    lockedUntil: number;
}

const failures = new Map<string, Failures>();

export function lockedUntil(identifier: string): number | null {
    const until = failures.get(normalizeIdentifier(identifier))?.lockedUntil;
    return until !== undefined && until > Date.now() ? until : null;
}

export function recordWrongCode(identifier: string): SignInCodeCheck {
    const key = normalizeIdentifier(identifier);
    const wrong = (failures.get(key)?.wrong ?? 0) + 1;
    if (wrong < MAX_WRONG_CODES) {
        failures.set(key, { wrong, lockedUntil: 0 });
        return { status: 'wrong' };
    }
    const until = Date.now() + LOCK_MS;
    failures.set(key, { wrong: 0, lockedUntil: until });
    return { status: 'locked', until };
}

export function clearFailedCodes(identifier: string): void {
    failures.delete(normalizeIdentifier(identifier));
}
