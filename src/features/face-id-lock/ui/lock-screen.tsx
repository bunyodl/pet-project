import { StatusBar } from 'expo-status-bar';
import type { ComponentRef } from 'react';
import { AccessibilityInfo, Platform, View } from 'react-native';

import { LOCKED_TITLE, UNLOCK_LABEL } from '@/features/face-id-lock/config/face-id-lock';
import { LOCK_FAILURE_COPY } from '@/features/face-id-lock/config/failure-copy';
import { unlockFaceIdLock } from '@/features/face-id-lock/model/lock-store';
import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { Button } from '@/shared/ui/button';
import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

function focusScreenReader(node: ComponentRef<typeof Text> | null) {
    if (node && Platform.OS !== 'web') {
        AccessibilityInfo.sendAccessibilityEvent(node, 'focus');
    }
}

export function LockScreen({ failure }: { failure: LockFailure | null }) {
    return (
        <View
            aria-modal
            className="bg-navy absolute inset-0 items-center justify-center gap-8 px-6"
        >
            <StatusBar style="light" />
            <Logo variant="white-g" />
            <View className="items-center gap-3">
                <Text
                    ref={focusScreenReader}
                    role="heading"
                    className="text-section text-on-dark text-center font-semibold"
                >
                    {LOCKED_TITLE}
                </Text>
                {failure ? (
                    <Text role="alert" className="text-body-sm text-on-dark-muted text-center">
                        {LOCK_FAILURE_COPY[failure]}
                    </Text>
                ) : null}
            </View>
            <Button size="cta" variant="primary" onPress={() => void unlockFaceIdLock()}>
                {UNLOCK_LABEL}
            </Button>
        </View>
    );
}
