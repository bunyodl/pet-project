import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { WelcomeHeader } from '@/views/onboarding/ui/welcome/welcome-header';
import { WelcomeScene } from '@/views/onboarding/ui/welcome/welcome-scene';
import { WelcomeSheet } from '@/views/onboarding/ui/welcome/welcome-sheet';

import { Text } from '@/shared/ui/text';

export function WelcomeView() {
    return (
        <View className="bg-navy flex-1">
            <StatusBar style="light" />
            <WelcomeHeader />
            <View className="relative flex-1 justify-end gap-3 px-6 pb-[26px]">
                <WelcomeScene />
                <Text
                    role="heading"
                    aria-level={1}
                    className="text-display text-on-dark font-bold"
                >
                    Join the Greyball Community
                </Text>
                <Text className="text-body-lg text-on-dark/80">
                    Predict fights, collect medals and follow your fighters on
                    every device.
                </Text>
            </View>
            <WelcomeSheet />
        </View>
    );
}
