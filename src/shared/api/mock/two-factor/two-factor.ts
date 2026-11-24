export type TwoFactorMethod = 'authenticator';

export interface TrustedDevice {
    id: string;
    name: string;
    trustedUntil: string;
    current: boolean;
}

export interface TwoFactorStatus {
    enabled: boolean;
    enrolledAt: string | null;
    method: TwoFactorMethod | null;
    deviceName: string | null;
    codesLeft: number;
    trustedDevices: TrustedDevice[];
}

export interface TwoFactorEnrollment {
    setupKey: string;
    otpauthUri: string;
}
