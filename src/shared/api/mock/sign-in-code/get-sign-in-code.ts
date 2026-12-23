import {
    clearFailedCodes,
    lockedUntil,
    recordWrongCode,
} from '@/shared/api/mock/sign-in-code/failed-codes';
import { normalizeCode } from '@/shared/api/mock/sign-in-code/normalize';
import type { SignInCodeCheck, SignInCodeKind } from '@/shared/api/mock/sign-in-code/sign-in-code';
import {
    AUTHENTICATOR_CODE,
    BACKUP_CODE,
    CHALLENGE_TAG,
} from '@/shared/api/mock/sign-in-code/sign-in-code-data';
import { isTrusted, trust } from '@/shared/api/mock/sign-in-code/trusted-devices';
import { acceptSignInCode } from '@/shared/api/mock/two-factor/authenticator-code';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

const ACCEPTED: Record<SignInCodeKind, string> = {
    authenticator: normalizeCode(AUTHENTICATOR_CODE),
    backup: normalizeCode(BACKUP_CODE),
};

async function isAccepted(
    identifier: string,
    kind: SignInCodeKind,
    code: string,
): Promise<boolean> {
    if (code === ACCEPTED[kind]) {
        return true;
    }
    return kind === 'authenticator' && acceptSignInCode(identifier, code);
}

function requireMock(): void {
    if (getFeatureSource('signInCode') !== 'mock') {
        throw new Error('Sign-in codes have no API yet.');
    }
}

export function wantsSignInCode(identifier: string): boolean {
    return (
        getFeatureSource('signInCode') === 'mock' &&
        identifier.toLowerCase().includes(CHALLENGE_TAG)
    );
}

export async function isTrustedDevice(identifier: string): Promise<boolean> {
    requireMock();
    return isTrusted(identifier);
}

export async function trustDevice(identifier: string): Promise<void> {
    requireMock();
    await trust(identifier);
}

export async function checkSignInCode(
    identifier: string,
    kind: SignInCodeKind,
    code: string,
): Promise<SignInCodeCheck> {
    requireMock();
    const until = lockedUntil(identifier);
    if (until !== null) {
        return { status: 'locked', until };
    }
    await withLatency(null);
    if (await isAccepted(identifier, kind, normalizeCode(code))) {
        clearFailedCodes(identifier);
        return { status: 'accepted' };
    }
    return recordWrongCode(identifier);
}
