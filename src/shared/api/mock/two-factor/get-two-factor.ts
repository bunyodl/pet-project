import {
    BACKUP_CODE_COUNT,
    createRandomBackupCodes,
    createSeedBackupCodes,
    normalizeBackupCode,
} from '@/shared/api/mock/two-factor/backup-codes';
import {
    deleteBackupCodes,
    readBackupCodes,
    writeBackupCodes,
} from '@/shared/api/mock/two-factor/backup-codes-storage';
import {
    buildOtpauthUri,
    createSetupKey,
    decodeSetupKey,
    formatSetupKey,
} from '@/shared/api/mock/two-factor/setup-key';
import {
    deletePendingSetupKey,
    deleteSetupKey,
    readPendingSetupKey,
    readSetupKey,
    writePendingSetupKey,
    writeSetupKey,
} from '@/shared/api/mock/two-factor/setup-key-storage';
import { isValidTotp } from '@/shared/api/mock/two-factor/totp';
import {
    createTrustedDevices,
    thisDeviceName,
} from '@/shared/api/mock/two-factor/trusted-devices';
import type {
    TwoFactorEnrollment,
    TwoFactorStatus,
} from '@/shared/api/mock/two-factor/two-factor';
import {
    readStatus,
    STATUS_OFF,
    writeStatus,
} from '@/shared/api/mock/two-factor/two-factor-status-storage';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

const TEST_CODE = '123456';

function requireMock(): void {
    if (getFeatureSource('twoFactor') !== 'mock') {
        throw new Error('Two-factor has no API yet.');
    }
}

function isAuthenticatorCode(code: string, setupKey: string | null): boolean {
    return (
        code === TEST_CODE ||
        (setupKey !== null &&
            isValidTotp(decodeSetupKey(setupKey), code, Date.now()))
    );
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
    await writePendingSetupKey(key);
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
    const pendingKey = await readPendingSetupKey();
    const setupKey = pendingKey ?? (await readSetupKey(userId));
    if (!isAuthenticatorCode(code, setupKey)) {
        return false;
    }
    if (pendingKey !== null) {
        await writeSetupKey(userId, pendingKey);
        await deletePendingSetupKey();
    }
    const current = await readStatus(userId);
    if (!current.enabled) {
        await writeBackupCodes(userId, createSeedBackupCodes());
    }
    await writeStatus(userId, {
        enabled: true,
        enrolledAt: current.enrolledAt ?? new Date().toISOString(),
        method: 'authenticator',
        deviceName: thisDeviceName(),
        codesLeft: current.enabled ? current.codesLeft : BACKUP_CODE_COUNT,
        trustedDevices: current.enabled
            ? current.trustedDevices
            : createTrustedDevices(),
    });
    return true;
}

export async function getBackupCodes(userId: string): Promise<string[]> {
    requireMock();
    await withLatency(null);
    return readBackupCodes(userId);
}

export async function regenerateBackupCodes(userId: string): Promise<string[]> {
    requireMock();
    await withLatency(null);
    const codes = createRandomBackupCodes();
    await writeBackupCodes(userId, codes);
    await writeStatus(userId, {
        ...(await readStatus(userId)),
        codesLeft: codes.length,
    });
    return codes;
}

export async function removeTrustedDevice(
    userId: string,
    deviceId: string,
): Promise<void> {
    requireMock();
    await withLatency(null);
    const status = await readStatus(userId);
    await writeStatus(userId, {
        ...status,
        trustedDevices: status.trustedDevices.filter(
            device => device.id !== deviceId,
        ),
    });
}

export async function turnOffTwoFactor(
    userId: string,
    code: string,
): Promise<boolean> {
    requireMock();
    await withLatency(null);
    const backup = normalizeBackupCode(code);
    const accepted =
        isAuthenticatorCode(code, await readSetupKey(userId)) ||
        (await readBackupCodes(userId)).some(
            unused => normalizeBackupCode(unused) === backup,
        );
    if (!accepted) return false;
    await writeStatus(userId, STATUS_OFF);
    await deleteBackupCodes(userId);
    await deleteSetupKey(userId);
    return true;
}
