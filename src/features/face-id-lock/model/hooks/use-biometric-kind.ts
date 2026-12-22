import { useQuery } from '@tanstack/react-query';
import { Platform } from 'react-native';

import { toBiometricKind } from '@/features/face-id-lock/lib/to-biometric-kind';
import { localAuthentication } from '@/features/face-id-lock/model/local-authentication';
import { faceIdLockQueryKeys } from '@/features/face-id-lock/model/query-keys';
import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';
import type {
    BiometricState,
    BiometricSupport,
} from '@/features/face-id-lock/types/biometric-support.type';

import { useFeature } from '@/shared/hooks/use-feature';

function toState(hardware: boolean, enrolled: boolean): BiometricState {
    if (!hardware) {
        return 'no-hardware';
    }
    return enrolled ? 'ready' : 'not-enrolled';
}

async function readBiometricSupport(): Promise<BiometricSupport | null> {
    if (!localAuthentication) {
        return null;
    }
    const { AuthenticationType } = localAuthentication;
    const [hardware, enrolled, types] = await Promise.all([
        localAuthentication.hasHardwareAsync(),
        localAuthentication.isEnrolledAsync(),
        localAuthentication.supportedAuthenticationTypesAsync(),
    ]);
    const fingerprintOnly =
        types.length === 1 && types[0] === AuthenticationType.FINGERPRINT;
    return {
        kind: toBiometricKind(Platform.OS, fingerprintOnly),
        state: toState(hardware, enrolled),
    };
}

export function useBiometricSupport(): BiometricSupport | null {
    const { enabled } = useFeature('faceId');
    const { data } = useQuery({
        queryKey: faceIdLockQueryKeys.biometrics,
        queryFn: readBiometricSupport,
        enabled: enabled && localAuthentication !== null,
        networkMode: 'always',
        meta: { persist: false },
    });
    return data ?? null;
}

export function useBiometricKind(): BiometricKind | null {
    return useBiometricSupport()?.kind ?? null;
}
