import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';
import { WrappedBar } from './wrapped-bar';

const COPY = {
    label: 'You judged the fights too',
    rounds: 'rounds scored',
    fights: 'fights',
    agreed: 'Agreed with the judges',
    tenEight: 'Gave a 10-8',
    percent: (value: number) => `${value}%`,
    robberies: (count: number) =>
        `${count} robbery ${count === 1 ? 'call' : 'calls'}`,
    robberyBody: 'You scored it the other way, and most fans agreed with you.',
};

export function SlideScorecards({ year }: WrappedSlideProps) {
    const cards = year.scorecards;
    const counts = [
        { value: cards.rounds, label: COPY.rounds },
        { value: cards.fights, label: COPY.fights },
    ];
    const bars = [
        { label: COPY.agreed, value: cards.agreeWithJudgesPercent, delay: 1.2 },
        { label: COPY.tenEight, value: cards.tenEightPercent, delay: 1.5 },
    ];

    return (
        <>
            <WrappedSlideLabel>{COPY.label}</WrappedSlideLabel>
            <WrappedEntrance kind="pop" delay={0.3} className="flex-row gap-6">
                {counts.map(count => (
                    <View key={count.label}>
                        <Text className="font-display text-on-dark leading-numeral text-[64px]">
                            {String(count.value)}
                        </Text>
                        <Text className="text-body text-on-dark-muted">
                            {count.label}
                        </Text>
                    </View>
                ))}
            </WrappedEntrance>
            <WrappedStatCard delay={0.8}>
                {bars.map(bar => (
                    <View key={bar.label} className="gap-1.5">
                        <View className="flex-row justify-between gap-3">
                            <Text className="text-body-sm font-semibold">
                                {bar.label}
                            </Text>
                            <Text className="text-body-sm text-on-dark-muted">
                                {COPY.percent(bar.value)}
                            </Text>
                        </View>
                        <WrappedBar percent={bar.value} delay={bar.delay} />
                    </View>
                ))}
            </WrappedStatCard>
            {cards.robberyCalls > 0 ? (
                <WrappedStatCard delay={1.8}>
                    <View className="flex-row items-center justify-between gap-3">
                        <View className="min-w-0 flex-1 gap-0.5">
                            <Text className="text-body-lg font-bold">
                                {COPY.robberies(cards.robberyCalls)}
                            </Text>
                            <Text className="text-caption text-on-dark/72">
                                {COPY.robberyBody}
                            </Text>
                        </View>
                        <Text className="font-display text-gold-bright leading-numeral text-[34px]">
                            {String(cards.robberyCalls)}
                        </Text>
                    </View>
                </WrappedStatCard>
            ) : null}
        </>
    );
}
