import { View } from 'react-native';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Card } from '@/shared/ui/card';
import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

import type { WrappedStory } from '../types/wrapped-story.type';
import { WrappedTierMedal } from './wrapped-tier-medal';

const LOGO_HEIGHT = 26;
const MEDAL_SIZE = 34;

const COPY = {
    picks: 'picks',
    right: 'right',
    streak: 'best streak',
    predictors: 'of predictors',
    rounds: 'rounds scored',
    percent: (value: number) => `${value}%`,
    top: (percent: number) => `Top ${percent}%`,
};

export function WrappedSummaryCard({ year, user }: WrappedStory) {
    const stats = [
        { value: String(year.summary.picks), label: COPY.picks },
        { value: COPY.percent(year.accuracy.percent), label: COPY.right },
        { value: String(year.bestStreak.length), label: COPY.streak },
        { value: COPY.top(year.rank.topPercent), label: COPY.predictors },
        { value: String(year.scorecards.rounds), label: COPY.rounds },
    ];

    return (
        <Card
            variant="dark"
            className="bg-on-dark/10 border-on-dark/16 greyball-hero-border gap-4 border p-5"
        >
            <View className="flex-row items-center gap-3">
                <Avatar className="size-12">
                    {user.image ? (
                        <AvatarImage src={user.image} alt={user.name} />
                    ) : null}
                    <AvatarFallback textClassName="font-bold">
                        {user.initials}
                    </AvatarFallback>
                </Avatar>
                <View className="min-w-0 flex-1">
                    <Text
                        numberOfLines={1}
                        className="text-card-title font-bold"
                    >
                        {user.name}
                    </Text>
                    {year.title ? (
                        <Text className="text-caption text-on-dark/72">
                            {year.title.name}
                        </Text>
                    ) : null}
                </View>
                <Logo variant="white-g" height={LOGO_HEIGHT} />
            </View>
            <View className="flex-row flex-wrap gap-y-3">
                {stats.map(stat => (
                    <View key={stat.label} className="w-1/3 gap-0.5 pr-3">
                        <Text
                            numberOfLines={1}
                            className="font-display text-number-cell"
                        >
                            {stat.value}
                        </Text>
                        <Text className="text-micro text-on-dark/72">
                            {stat.label}
                        </Text>
                    </View>
                ))}
                <WrappedTierMedal
                    tier={year.tierJourney.to}
                    size={MEDAL_SIZE}
                    className="w-1/3 items-start gap-0.5"
                    labelClassName="text-micro text-on-dark/72 font-normal"
                />
            </View>
        </Card>
    );
}
