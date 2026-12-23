import {
    deleteSecureItem,
    readSecureItem,
    writeSecureItem,
} from '@/shared/api/mock/two-factor/secure-item';

const KEY_PREFIX = 'greyball.two-factor.backup-codes.';

function isCodeList(value: unknown): value is string[] {
    return Array.isArray(value) && value.every(code => typeof code === 'string');
}

export async function readBackupCodes(userId: string): Promise<string[]> {
    const stored = await readSecureItem(KEY_PREFIX + userId);
    const parsed: unknown = stored === null ? [] : JSON.parse(stored);
    return isCodeList(parsed) ? parsed : [];
}

export async function writeBackupCodes(userId: string, codes: string[]): Promise<void> {
    await writeSecureItem(KEY_PREFIX + userId, JSON.stringify(codes));
}

export async function deleteBackupCodes(userId: string): Promise<void> {
    await deleteSecureItem(KEY_PREFIX + userId);
}
