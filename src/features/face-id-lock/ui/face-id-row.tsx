import { View } from 'react-native';

import { BIOMETRIC_COPY } from '@/features/face-id-lock/config/biometric-copy';
import { useFaceIdLock } from '@/features/face-id-lock/model/hooks/use-face-id-lock';
import { setFaceIdLockEnabled } from '@/features/face-id-lock/model/lock-store';
import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';

import { Switch } from '@/shared/ui/switch';
import { Text } from '@/shared/ui/text';

export function FaceIdRow({ kind }: { kind: BiometricKind }) {
    const { enabled } = useFaceIdLock();
    const { label, description } = BIOMETRIC_COPY[kind];

    return (
        <View className="min-h-16 flex-row items-center gap-3 px-4 py-2.5">
            <View className="flex-1 gap-0.5">
                <Text className="text-body-lg text-ink leading-5">{label}</Text>
                <Text className="text-caption text-text-muted leading-4">
                    {description}
                </Text>
            </View>
            <Switch
                checked={enabled}
                onCheckedChange={next => void setFaceIdLockEnabled(next)}
                aria-label={label}
            />
        </View>
    );
}
