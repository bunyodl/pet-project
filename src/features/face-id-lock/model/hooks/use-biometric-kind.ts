import { useQuery } from '@tanstack/react-query';
import {
    hasHardwareAsync,
    isEnrolledAsync,
    supportedAuthenticationTypesAsync,
} from 'expo-local-authentication';
import { Platform } from 'react-native';

import { toBiometricKind } from '@/features/face-id-lock/lib/to-biometric-kind';
import { faceIdLockQueryKeys } from '@/features/face-id-lock/model/query-keys';
import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';

import { useFeature } from '@/shared/hooks/use-feature';

async function readBiometricKind(): Promise<BiometricKind | null> {
    const [hardware, enrolled] = await Promise.all([
        hasHardwareAsync(),
        isEnrolledAsync(),
    ]);
    if (!hardware || !enrolled) return null;
    return toBiometricKind(
        Platform.OS,
        await supportedAuthenticationTypesAsync(),
    );
}

export function useBiometricKind(): BiometricKind | null {
    const { enabled } = useFeature('faceId');
    const { data } = useQuery({
        queryKey: faceIdLockQueryKeys.biometrics,
        queryFn: readBiometricKind,
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });
    return data ?? null;
}
