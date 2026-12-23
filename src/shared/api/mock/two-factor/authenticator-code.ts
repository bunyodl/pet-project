import { decodeSetupKey } from '@/shared/api/mock/two-factor/setup-key';
import {
    readPendingSetupKey,
    readSetupKey,
    readSetupKeyFor,
    savePendingSetupKey,
} from '@/shared/api/mock/two-factor/setup-key-storage';
import { isValidTotp } from '@/shared/api/mock/two-factor/totp';

const TEST_CODE = '123456';

function matchesKey(code: string, setupKey: string | null): boolean {
    return (
        code === TEST_CODE ||
        (setupKey !== null && isValidTotp(decodeSetupKey(setupKey), code, Date.now()))
    );
}

export async function acceptSetupCode(userId: string, code: string): Promise<boolean> {
    const pendingKey = await readPendingSetupKey();
    if (!matchesKey(code, pendingKey ?? (await readSetupKey(userId)))) {
        return false;
    }
    if (pendingKey !== null) {
        await savePendingSetupKey(userId, pendingKey);
    }
    return true;
}

export async function acceptSavedCode(userId: string, code: string): Promise<boolean> {
    return matchesKey(code, await readSetupKey(userId));
}

export async function acceptSignInCode(identifier: string, code: string): Promise<boolean> {
    return matchesKey(code, await readSetupKeyFor(identifier));
}
