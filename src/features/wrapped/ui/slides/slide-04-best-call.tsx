import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedFace } from '../wrapped-face';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';

interface BoutResult {
    winner: string;
    loser: string;
    method: string;
    event: string;
}

const COPY = {
    label: 'Your best call',
    versus: 'VS',
    fans: (percent: number, winner: string) =>
        `Only ${percent}% of fans picked ${winner}. You did.`,
    result: ({ winner, loser, method, event }: BoutResult) =>
        `${winner} def. ${loser} by ${method} at ${event}.`,
    underdogs: 'Underdog wins called',
};

function lastName(name: string): string {
    return name.trim().split(/\s+/).at(-1) ?? name;
}

export function SlideBestCall({ year }: WrappedSlideProps) {
    const call = year.bestCall;
    if (!call) {
        return null;
    }
    const winner = lastName(call.winner.name);
    const loser = lastName(call.loser.name);

    return (
        <>
            <WrappedSlideLabel>{COPY.label}</WrappedSlideLabel>
            <WrappedEntrance
                kind="pop"
                delay={0.3}
                className="flex-row items-center justify-center gap-4.5"
            >
                <WrappedFace
                    initials={call.loser.initials}
                    className="border-on-dark/30 opacity-55"
                />
                <Text className="text-body text-on-dark/60 font-extrabold">{COPY.versus}</Text>
                <WrappedFace initials={call.winner.initials} className="border-gold-bright" />
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.6}>
                <Text className="text-page-title text-on-dark leading-[1.3] font-semibold tracking-normal">
                    {COPY.fans(call.fansPickedWinnerPercent, winner)}
                </Text>
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.9}>
                <Text className="text-body-lg text-on-dark/78 leading-[1.5]">
                    {COPY.result({ winner, loser, method: call.method, event: call.eventName })}
                </Text>
            </WrappedEntrance>
            <WrappedStatCard delay={1.2}>
                <View className="flex-row items-center justify-between">
                    <Text className="text-body font-semibold">{COPY.underdogs}</Text>
                    <Text className="font-display text-number-lg text-gold-bright">
                        {String(call.underdogWins)}
                    </Text>
                </View>
            </WrappedStatCard>
        </>
    );
}
