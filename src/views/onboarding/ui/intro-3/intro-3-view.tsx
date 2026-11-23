import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import {
    BODY_TEXT_CLASS,
    RISE_DELAYS_MS,
} from '@/views/onboarding/config/shared/onboarding-style';
import { AuthActions } from '@/views/onboarding/ui/intro-3/auth-actions';
import { Intro3Hero } from '@/views/onboarding/ui/intro-3/intro-3-hero';
import { ProgressDots } from '@/views/onboarding/ui/shared/progress-dots';
import { RiseIn } from '@/views/onboarding/ui/shared/rise-in';

import { Text } from '@/shared/ui/text';

export function Intro3View() {
    return (
        <View className="bg-background flex-1">
            <StatusBar style="light" />
            <Intro3Hero />
            <View className="flex-1 px-6 pt-8 pb-10">
                <ProgressDots step={3} total={3} />
                <RiseIn delayMs={RISE_DELAYS_MS.title} className="mt-6">
                    <Text
                        role="heading"
                        aria-level={1}
                        className="text-display font-bold"
                    >
                        Call the Fight
                    </Text>
                </RiseIn>
                <RiseIn delayMs={RISE_DELAYS_MS.body} className="mt-3">
                    <Text className={BODY_TEXT_CLASS}>
                        Predict every bout, earn XP and climb the leaderboard.
                        Collect medals and follow your fighters on any device.
                    </Text>
                </RiseIn>
                <AuthActions />
            </View>
        </View>
    );
}
