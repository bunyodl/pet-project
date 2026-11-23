import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ArrowLeft } from 'lucide-react-native';
import { View } from 'react-native';

import {
    BODY_TEXT_CLASS,
    RISE_DELAYS_MS,
} from '@/views/onboarding/config/shared/onboarding-style';
import { Intro2Hero } from '@/views/onboarding/ui/intro-2/intro-2-hero';
import { ProgressDots } from '@/views/onboarding/ui/shared/progress-dots';
import { RiseIn } from '@/views/onboarding/ui/shared/rise-in';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function Intro2View() {
    return (
        <View className="bg-background flex-1">
            <StatusBar style="dark" />
            <Intro2Hero />
            <View className="flex-1 px-6 pt-8 pb-11">
                <ProgressDots step={2} total={3} />
                <RiseIn delayMs={RISE_DELAYS_MS.title} className="mt-6">
                    <Text
                        role="heading"
                        aria-level={1}
                        className="text-display font-bold"
                    >
                        Explore Combat Sports
                    </Text>
                </RiseIn>
                <RiseIn delayMs={RISE_DELAYS_MS.body} className="mt-3">
                    <Text className={BODY_TEXT_CLASS}>
                        Discover events near you, dig into fighter records and
                        stats, and catch every result.
                    </Text>
                </RiseIn>
                <View className="mt-auto flex-row gap-2.5">
                    <Link href={routes.intro1} asChild>
                        <Button
                            variant="outline"
                            shape="default"
                            aria-label="Previous"
                            className="size-14 rounded-lg px-0"
                        >
                            <Icon as={ArrowLeft} className="size-[22px]" />
                        </Button>
                    </Link>
                    <Link href={routes.intro3} asChild>
                        <Button size="cta" className="w-auto flex-1">
                            Next
                        </Button>
                    </Link>
                </View>
            </View>
        </View>
    );
}
