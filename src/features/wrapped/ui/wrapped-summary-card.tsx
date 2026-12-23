import { View } from 'react-native';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Card } from '@/shared/ui/card';
import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

import { WRAPPED_SUMMARY_SIZES as SIZES } from '../config/wrapped-stats';
import { wrappedStats } from '../lib/wrapped-stats';
import type { WrappedStory } from '../types/wrapped-story.type';
import { WrappedTierMedal } from './wrapped-tier-medal';

export function WrappedSummaryCard({ year, user }: WrappedStory) {
    return (
        <Card variant="on-navy" className="border-on-dark/16 greyball-summary-border gap-4 p-5">
            <View className="flex-row items-center gap-3">
                <Avatar className="size-12">
                    {user.image ? <AvatarImage src={user.image} alt={user.name} /> : null}
                    <AvatarFallback textClassName="font-bold">{user.initials}</AvatarFallback>
                </Avatar>
                <View className="min-w-0 flex-1">
                    <Text numberOfLines={1} className="text-card-title font-bold">
                        {user.name}
                    </Text>
                    {year.title ? (
                        <Text className="text-caption text-on-dark/72">{year.title.name}</Text>
                    ) : null}
                </View>
                <Logo variant="white-g" height={SIZES.logoHeight} />
            </View>
            <View className="flex-row flex-wrap gap-y-3">
                {wrappedStats(year).map(stat => (
                    <View key={stat.id} className="w-1/3 gap-0.5">
                        <Text
                            numberOfLines={1}
                            adjustsFontSizeToFit
                            className="font-display text-[23px] leading-[1.37]"
                        >
                            {stat.value}
                        </Text>
                        <Text className="text-micro text-on-dark/72 pr-3">{stat.label}</Text>
                    </View>
                ))}
                <WrappedTierMedal
                    tier={year.tierJourney.to}
                    size={SIZES.medal}
                    className="w-1/3 items-start gap-0.5"
                    labelClassName="text-micro text-on-dark/72 font-normal"
                />
            </View>
        </Card>
    );
}
