import { normalizeIdentifier } from '@/shared/api/mock/sign-in-code/normalize';
import { TRUST_DAYS } from '@/shared/api/mock/sign-in-code/sign-in-code-data';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

const KEY_PREFIX = 'greyball.sign-in-code.trusted.';
const DAY_MS = 24 * 60 * 60 * 1000;

export async function isTrusted(identifier: string): Promise<boolean> {
    const stored = await queryCacheStorage.getItem(
        KEY_PREFIX + normalizeIdentifier(identifier),
    );
    return stored !== null && Number(stored) > Date.now();
}

export function forgetTrust(identifier: string): Promise<void> {
    return queryCacheStorage.removeItem(
        KEY_PREFIX + normalizeIdentifier(identifier),
    );
}

export async function trust(identifier: string): Promise<void> {
    await queryCacheStorage.setItem(
        KEY_PREFIX + normalizeIdentifier(identifier),
        String(Date.now() + TRUST_DAYS * DAY_MS),
    );
}
