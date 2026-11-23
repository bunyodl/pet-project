export type TwoFactorMethod = 'authenticator';

export interface TwoFactorStatus {
    enabled: boolean;
    enrolledAt: string | null;
    method: TwoFactorMethod | null;
}

export interface TwoFactorEnrollment {
    setupKey: string;
    otpauthUri: string;
}
