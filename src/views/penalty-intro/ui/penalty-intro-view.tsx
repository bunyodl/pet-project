import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Text } from '@/shared/ui/text';

import { RISE_DELAYS_MS } from '../config/intro-motion';
import { buildIntroRules } from '../lib/build-intro-rules';
import { IntroHero } from './intro-hero';
import { IntroRise } from './intro-rise';
import { IntroRuleItem } from './intro-rule-item';

export function PenaltyIntroView() {
    const router = useRouter();
    const done = () =>
        router.canGoBack() ? router.back() : router.replace(routes.predictions);

    return (
        <ScreenEnter>
            <View className="bg-background flex-1">
                <IntroHero />
                <View className="pb-safe-offset-10 flex-1 gap-5 px-6 pt-7">
                    <IntroRise
                        delayMs={RISE_DELAYS_MS.heading}
                        className="gap-2"
                    >
                        <Text
                            role="heading"
                            aria-level={1}
                            className="text-title text-ink font-bold"
                        >
                            The Stakes Go Up
                        </Text>
                        <Text className="text-body-lg text-text-secondary">
                            From Contender on, a wrong pick costs a little XP.
                            Here’s how it works.
                        </Text>
                    </IntroRise>
                    <IntroRise delayMs={RISE_DELAYS_MS.rules} className="gap-4">
                        {buildIntroRules().map(rule => (
                            <IntroRuleItem key={rule.title} rule={rule} />
                        ))}
                    </IntroRise>
                    <IntroRise delayMs={RISE_DELAYS_MS.cta} className="mt-auto">
                        <Button size="cta" onPress={done}>
                            Got It
                        </Button>
                    </IntroRise>
                </View>
            </View>
        </ScreenEnter>
    );
}
