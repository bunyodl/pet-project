import {
    deleteSecureItem,
    readSecureItem,
    writeSecureItem,
} from '@/shared/api/mock/two-factor/secure-item';

const PENDING_KEY = 'greyball.two-factor.setup-key.pending';
const PENDING_EMAIL_KEY = 'greyball.two-factor.setup-key.pending-email';
const KEY_PREFIX = 'greyball.two-factor.setup-key.';
const OWNER_PREFIX = 'greyball.two-factor.setup-key-owner.';

function ownerKey(identifier: string): string {
    const safe = identifier
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9.-]/g, char => `_${char.charCodeAt(0).toString(16)}`);
    return OWNER_PREFIX + safe;
}

export function readPendingSetupKey(): Promise<string | null> {
    return readSecureItem(PENDING_KEY);
}

export async function writePendingSetupKey(key: string, email: string): Promise<void> {
    await writeSecureItem(PENDING_KEY, key);
    await writeSecureItem(PENDING_EMAIL_KEY, email);
}

export async function deletePendingSetupKey(): Promise<void> {
    await deleteSecureItem(PENDING_KEY);
    await deleteSecureItem(PENDING_EMAIL_KEY);
}

export function readSetupKey(userId: string): Promise<string | null> {
    return readSecureItem(KEY_PREFIX + userId);
}

export async function savePendingSetupKey(userId: string, key: string): Promise<void> {
    await writeSecureItem(KEY_PREFIX + userId, key);
    const email = await readSecureItem(PENDING_EMAIL_KEY);
    if (email !== null) {
        await writeSecureItem(ownerKey(email), userId);
    }
    await deletePendingSetupKey();
}

export async function readSetupKeyFor(identifier: string): Promise<string | null> {
    const userId = await readSecureItem(ownerKey(identifier));
    return userId === null ? null : readSetupKey(userId);
}

export function deleteSetupKey(userId: string): Promise<void> {
    return deleteSecureItem(KEY_PREFIX + userId);
}
