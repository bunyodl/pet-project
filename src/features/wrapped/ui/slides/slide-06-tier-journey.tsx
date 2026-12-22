import { ChevronRight } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';
import { WrappedTierMedal } from '../wrapped-tier-medal';
import { WrappedBar } from './wrapped-bar';

const OLD_MEDAL_SIZE = 96;
const NEW_MEDAL_SIZE = 136;

const xp = (value: number) => `${value.toLocaleString('en-US')} XP`;

const COPY = {
    label: 'You leveled up',
    caption: (from: string, to: string) => `From ${from} to ${to}`,
    earned: (year: number) => `XP earned in ${year}`,
    xp,
    toNext: (value: number, next: string) => `${xp(value)} to ${next}`,
};

export function SlideTierJourney({ year }: WrappedSlideProps) {
    const journey = year.tierJourney;
    const goal = journey.xpEarned + journey.xpToNext;
    const percent = goal > 0 ? (journey.xpEarned / goal) * 100 : 0;

    return (
        <>
            <WrappedSlideLabel>{COPY.label}</WrappedSlideLabel>
            <View className="flex-row items-center justify-center gap-4.5">
                <WrappedEntrance kind="pop" delay={0.3}>
                    <WrappedTierMedal
                        tier={journey.from}
                        size={OLD_MEDAL_SIZE}
                        className="opacity-60"
                    />
                </WrappedEntrance>
                <WrappedEntrance kind="rise" delay={0.6}>
                    <Icon
                        as={ChevronRight}
                        className="text-on-dark/70 size-8.5"
                    />
                </WrappedEntrance>
                <WrappedEntrance kind="pop" delay={0.9}>
                    <WrappedTierMedal tier={journey.to} size={NEW_MEDAL_SIZE} />
                </WrappedEntrance>
            </View>
            <WrappedEntrance kind="rise" delay={1.2}>
                <Text className="text-page-title text-on-dark leading-[1.3] font-semibold tracking-normal">
                    {COPY.caption(journey.from, journey.to)}
                </Text>
            </WrappedEntrance>
            <WrappedStatCard delay={1.5}>
                <View className="gap-2.5">
                    <View className="flex-row justify-between gap-3">
                        <Text className="text-body-sm text-on-dark-muted">
                            {COPY.earned(year.year)}
                        </Text>
                        <Text className="text-body-sm font-bold">
                            {COPY.xp(journey.xpEarned)}
                        </Text>
                    </View>
                    <WrappedBar
                        percent={percent}
                        delay={1.8}
                        className="h-2.5"
                        fillClassName="rounded-xs"
                    />
                    <Text className="text-caption text-on-dark/70">
                        {COPY.toNext(journey.xpToNext, journey.next)}
                    </Text>
                </View>
            </WrappedStatCard>
        </>
    );
}
