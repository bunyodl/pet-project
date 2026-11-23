import type * as LocalAuthentication from 'expo-local-authentication';

const actual: typeof LocalAuthentication = jest.requireActual(
    'expo-local-authentication',
);

export const { AuthenticationType, SecurityLevel } = actual;

export const hasHardwareAsync = jest.fn(async () => true);
export const isEnrolledAsync = jest.fn(async () => true);
export const supportedAuthenticationTypesAsync = jest.fn(async () => [
    AuthenticationType.FACIAL_RECOGNITION,
]);
export const authenticateAsync = jest.fn(
    async (): Promise<LocalAuthentication.LocalAuthenticationResult> => ({
        success: true,
    }),
);
export const cancelAuthenticate = jest.fn(async () => {});
