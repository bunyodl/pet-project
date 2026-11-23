import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import {
    FLASH_DOTS,
    FLASH_GLOW,
    FLASH_MOTION,
    SWEEP_BEAMS,
} from '@/views/onboarding/intro-1/config/intro-1-motion';
import { OctagonFloor } from '@/views/onboarding/intro-1/ui/octagon-floor';
import { StatCycle } from '@/views/onboarding/intro-1/ui/stat-cycle';
import {
    BODY_TEXT_CLASS,
    RISE_DELAYS_MS,
} from '@/views/onboarding/shared/config/onboarding-style';
import { FlashDots } from '@/views/onboarding/shared/ui/flash-dots';
import { HeroFrame } from '@/views/onboarding/shared/ui/hero-frame';
import { ProgressDots } from '@/views/onboarding/shared/ui/progress-dots';
import { RiseIn } from '@/views/onboarding/shared/ui/rise-in';
import { SweepBeams } from '@/views/onboarding/shared/ui/sweep-beams';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function Intro1View() {
    return (
        <View className="bg-background flex-1">
            <StatusBar style="light" />
            <HeroFrame tone="navy" height={470} skipHref="/intro-3">
                <SweepBeams config={SWEEP_BEAMS} />
                <FlashDots
                    dots={FLASH_DOTS}
                    glow={FLASH_GLOW}
                    motion={FLASH_MOTION}
                />
                <OctagonFloor />
                <StatCycle />
            </HeroFrame>
            <View className="flex-1 px-6 pt-8 pb-11">
                <ProgressDots step={1} total={3} />
                <RiseIn delayMs={RISE_DELAYS_MS.title} className="mt-6">
                    <Text
                        role="heading"
                        aria-level={1}
                        className="text-display font-bold"
                    >
                        Welcome to Greyball
                    </Text>
                </RiseIn>
                <RiseIn delayMs={RISE_DELAYS_MS.body} className="mt-3">
                    <Text className={BODY_TEXT_CLASS}>
                        Making combat sports accessible to all. Every event,
                        fighter and result, in your pocket.
                    </Text>
                </RiseIn>
                <RiseIn delayMs={RISE_DELAYS_MS.action} className="mt-auto">
                    <Link href="/intro-2" asChild>
                        <Button size="cta">Next</Button>
                    </Link>
                </RiseIn>
            </View>
        </View>
    );
}
