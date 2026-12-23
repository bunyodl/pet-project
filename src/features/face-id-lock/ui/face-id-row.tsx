import { useState } from 'react';
import { View } from 'react-native';

import { BIOMETRIC_COPY } from '@/features/face-id-lock/config/biometric-copy';
import { SHOW_ERROR_CODE } from '@/features/face-id-lock/config/face-id-lock';
import { toSwitchFailureCopy } from '@/features/face-id-lock/lib/to-switch-failure-copy';
import { useBiometricSupport } from '@/features/face-id-lock/model/hooks/use-biometric-kind';
import { useFaceIdLock } from '@/features/face-id-lock/model/hooks/use-face-id-lock';
import { setFaceIdLockEnabled } from '@/features/face-id-lock/model/lock-store';
import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';
import type { AuthFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { cn } from '@/shared/lib/class-names/cn';
import { Switch } from '@/shared/ui/switch';
import { Text } from '@/shared/ui/text';

export function FaceIdRow({ kind }: { kind: BiometricKind }) {
    const { enabled } = useFaceIdLock();
    const support = useBiometricSupport();
    const [failure, setFailure] = useState<AuthFailure | null>(null);
    const copy = BIOMETRIC_COPY[kind];
    const state = support?.state ?? 'ready';
    const ready = state === 'ready';
    const stateNote = state === 'no-hardware' ? copy.noHardware : copy.notEnrolled;
    const description = ready ? copy.description : stateNote;

    const toggle = async (next: boolean) => {
        setFailure(null);
        setFailure(await setFaceIdLockEnabled(next));
    };

    return (
        <View className="min-h-16 flex-row items-center gap-3 px-4 py-2.5">
            <View className="flex-1 gap-0.5">
                <Text className="text-body-lg text-ink leading-5">{copy.label}</Text>
                <Text
                    className={cn(
                        'text-caption leading-4',
                        failure ? 'text-loss' : 'text-text-muted',
                    )}
                >
                    {failure ? toSwitchFailureCopy(failure.failure, kind) : description}
                </Text>
                {failure && SHOW_ERROR_CODE ? (
                    <Text className="text-caption text-text-muted leading-4">{failure.code}</Text>
                ) : null}
            </View>
            <Switch
                checked={enabled}
                disabled={!(ready || enabled)}
                onCheckedChange={next => void toggle(next)}
                aria-label={copy.label}
            />
        </View>
    );
}
