import { useLocalSearchParams } from 'expo-router';
import { ScrollView, View } from 'react-native';

import {
    FeaturedEventCard,
    type FeaturedEventData,
    FeaturedEventEmpty,
    FeaturedEventError,
    FeaturedEventLoading,
} from '@/widgets/home-featured-event';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const START = Date.UTC(2026, 11, 6, 1);

const EVENT: FeaturedEventData = {
    slug: 'gut-check-42',
    name: 'Gut Check 42',
    title: 'Reyes vs. Okafor',
    imageUri: null,
    featured: true,
    startsAt: START,
    lockAt: START,
    whenLine: 'Sat, Dec 5 · 7:00 PM · Grand Arena, Dallas',
    timeText: '7:00 PM',
    boutCount: 11,
    predictionsOpen: true,
};

const CLOCKS: Record<string, number> = {
    days: START - (13 * 24 + 4) * HOUR - 32 * MINUTE,
    day: START - 4 * HOUR - 32 * MINUTE,
    soon: START - 45 * MINUTE,
    live: START + HOUR,
};

export default function HomeFeaturedDev() {
    const { stage = 'days' } = useLocalSearchParams<{ stage?: string }>();
    const now = CLOCKS[stage];

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="px-4 pt-safe pb-safe"
        >
            <View className="pt-4">
                {now !== undefined ? (
                    <FeaturedEventCard
                        event={EVENT}
                        now={now}
                        picked={4}
                        liveBout={{ current: 3, total: 11 }}
                        guardPredict={action => action()}
                    />
                ) : null}
                {stage === 'loading' ? <FeaturedEventLoading /> : null}
                {stage === 'empty' ? <FeaturedEventEmpty /> : null}
                {stage === 'error' ? (
                    <FeaturedEventError onRetry={() => undefined} />
                ) : null}
            </View>
        </ScrollView>
    );
}
