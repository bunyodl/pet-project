import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import {
    LOCKED_TITLE,
    UNLOCK_LABEL,
} from '@/features/face-id-lock/config/face-id-lock';
import {
    promptUnlockOnShow,
    unlockFaceIdLock,
} from '@/features/face-id-lock/model/lock-store';

import { Button } from '@/shared/ui/button';
import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

export function LockScreen() {
    return (
        <View
            aria-modal
            onLayout={promptUnlockOnShow}
            className="bg-navy absolute inset-0 items-center justify-center gap-8 px-6"
        >
            <StatusBar style="light" />
            <Logo variant="white-g" />
            <Text
                role="heading"
                className="text-section text-on-dark text-center font-semibold"
            >
                {LOCKED_TITLE}
            </Text>
            <Button
                size="cta"
                variant="primary"
                onPress={() => void unlockFaceIdLock()}
            >
                {UNLOCK_LABEL}
            </Button>
        </View>
    );
}
