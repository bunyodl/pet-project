import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';

const count = (value: number) => value.toLocaleString('en-US');

const COPY = {
    label: (predictors: number) => `Among ${count(predictors)} predictors`,
    top: (percent: number) => `Top ${percent}%`,
    outPicked: (fans: number) => `You out-picked ${count(fans)} fans.`,
    bestRank: (rank: number) => `#${count(rank)}`,
    bestRankLabel: (month: string) => `Best monthly rank · ${month}`,
    achievements: (unlocked: number, total: number) => `${unlocked}/${total}`,
    achievementsLabel: 'Achievements unlocked',
};

export function SlideRank({ year }: WrappedSlideProps) {
    const rank = year.rank;
    const stats = [
        {
            value: COPY.bestRank(rank.bestMonthlyRank),
            label: COPY.bestRankLabel(rank.bestMonth),
        },
        {
            value: COPY.achievements(
                rank.achievementsUnlocked,
                rank.achievementsTotal,
            ),
            label: COPY.achievementsLabel,
        },
    ];

    return (
        <>
            <WrappedSlideLabel>{COPY.label(rank.predictors)}</WrappedSlideLabel>
            <WrappedEntrance kind="pop" delay={0.3}>
                <Text className="font-display text-on-dark leading-numeral text-[84px] tracking-[-3px]">
                    {COPY.top(rank.topPercent)}
                </Text>
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.6}>
                <Text className="text-on-dark text-[24px] leading-[1.3] font-semibold">
                    {COPY.outPicked(rank.outPicked)}
                </Text>
            </WrappedEntrance>
            <WrappedStatCard delay={1}>
                <View className="flex-row gap-3">
                    {stats.map(stat => (
                        <View
                            key={stat.label}
                            className="min-w-0 flex-1 gap-0.5"
                        >
                            <Text className="font-display leading-numeral text-[28px]">
                                {stat.value}
                            </Text>
                            <Text className="text-caption text-on-dark/72">
                                {stat.label}
                            </Text>
                        </View>
                    ))}
                </View>
            </WrappedStatCard>
        </>
    );
}
