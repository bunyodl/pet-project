import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';
import { AccuracyRing } from './accuracy-ring';
import { StreakFlame } from './streak-flame';

const COPY = {
    label: 'You called it right',
    caption: (right: number, total: number) =>
        `${right} of ${total} winners right`,
    streak: (length: number) => `${length} in a row`,
    streakRange: (from: string, to: string) =>
        `Your best streak · ${from} to ${to}`,
};

export function SlideAccuracy({ year }: WrappedSlideProps) {
    const { accuracy, bestStreak } = year;

    return (
        <>
            <WrappedSlideLabel>{COPY.label}</WrappedSlideLabel>
            <WrappedEntrance kind="pop" delay={0.3} className="self-center">
                <AccuracyRing percent={accuracy.percent} />
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.8}>
                <Text className="text-on-dark text-[24px] leading-[1.3] font-semibold">
                    {COPY.caption(accuracy.right, accuracy.total)}
                </Text>
            </WrappedEntrance>
            {bestStreak.length > 0 ? (
                <WrappedStatCard delay={1.2}>
                    <View className="flex-row items-center gap-3.5">
                        <StreakFlame />
                        <View className="gap-0.5">
                            <Text className="font-display text-number-split">
                                {COPY.streak(bestStreak.length)}
                            </Text>
                            <Text className="text-body-sm text-on-dark-muted">
                                {COPY.streakRange(
                                    bestStreak.fromMonth,
                                    bestStreak.toMonth,
                                )}
                            </Text>
                        </View>
                    </View>
                </WrappedStatCard>
            ) : null}
        </>
    );
}
