import { Platform } from 'react-native';

import type { TrustedDevice } from '@/shared/api/mock/two-factor/two-factor';

const DAY_MS = 24 * 60 * 60 * 1000;
const THIS_DEVICE_DAYS = 30;
const SAMPLE_DEVICE_DAYS = 12;

export function thisDeviceName(): string {
    if (Platform.OS === 'ios') {
        return 'iPhone';
    }
    if (Platform.OS === 'android') {
        return 'Android phone';
    }
    return 'Web browser';
}

function daysFromNow(days: number): string {
    return new Date(Date.now() + days * DAY_MS).toISOString();
}

export function createTrustedDevices(): TrustedDevice[] {
    return [
        {
            id: 'this-device',
            name: thisDeviceName(),
            trustedUntil: daysFromNow(THIS_DEVICE_DAYS),
            current: true,
        },
        {
            id: 'sample-chrome-mac',
            name: 'Chrome on Mac',
            trustedUntil: daysFromNow(SAMPLE_DEVICE_DAYS),
            current: false,
        },
    ];
}
