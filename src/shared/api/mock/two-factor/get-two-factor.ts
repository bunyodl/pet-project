import {
    buildOtpauthUri,
    createSetupKey,
    formatSetupKey,
} from '@/shared/api/mock/two-factor/setup-key';
import type {
    TwoFactorEnrollment,
    TwoFactorStatus,
} from '@/shared/api/mock/two-factor/two-factor';
import {
    readStatus,
    writeStatus,
} from '@/shared/api/mock/two-factor/two-factor-status-storage';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

const ACCEPTED_CODE = '123456';

function requireMock(): void {
    if (getFeatureSource('twoFactor') !== 'mock') {
        throw new Error('Two-factor has no API yet.');
    }
}

export async function getTwoFactorStatus(
    userId: string,
): Promise<TwoFactorStatus> {
    requireMock();
    return withLatency(await readStatus(userId));
}

export async function startEnrollment(
    email: string,
): Promise<TwoFactorEnrollment> {
    requireMock();
    const key = createSetupKey();
    return {
        setupKey: formatSetupKey(key),
        otpauthUri: buildOtpauthUri(email, key),
    };
}

export async function verifyCode(
    userId: string,
    code: string,
): Promise<boolean> {
    requireMock();
    await withLatency(null);
    if (code !== ACCEPTED_CODE) return false;
    await writeStatus(userId, {
        enabled: true,
        enrolledAt: new Date().toISOString(),
        method: 'authenticator',
    });
    return true;
}
