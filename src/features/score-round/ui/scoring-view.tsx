import type { ReactNode } from 'react';
import { View } from 'react-native';

import type {
    FighterSide,
    Margin,
} from '@/shared/api/mock/round-scoring/round-scoring';
import { Text } from '@/shared/ui/text';

import type { RoundFighter } from '../types/round-score.type';
import { FighterOptionCard } from './fighter-option-card';
import { MarginPicker } from './margin-picker';
import { RoundStatsSlot } from './round-stats-slot';

type ScoringViewProps = {
    round: number;
    fighters: readonly [RoundFighter, RoundFighter];
    winner: FighterSide | undefined;
    margin: Margin | undefined;
    scoreBlind: boolean;
    stats?: ReactNode;
    onWinner: (winner: FighterSide) => void;
    onMargin: (margin: Margin) => void;
};

export function ScoringView({
    round,
    fighters,
    winner,
    margin,
    scoreBlind,
    stats,
    onWinner,
    onMargin,
}: ScoringViewProps) {
    const [left, right] = fighters;

    return (
        <>
            <View className="gap-2">
                <Text className="text-body-sm text-text-muted font-semibold">
                    Who won the round?
                </Text>
                <View
                    role="radiogroup"
                    aria-label="Who won the round?"
                    className="flex-row gap-2"
                >
                    <FighterOptionCard
                        fighter={left}
                        selected={winner === 'left'}
                        onSelect={() => onWinner('left')}
                    />
                    <FighterOptionCard
                        fighter={right}
                        selected={winner === 'right'}
                        onSelect={() => onWinner('right')}
                    />
                </View>
            </View>
            <View className="gap-2">
                <Text className="text-body-sm text-text-muted font-semibold">
                    By how much?
                </Text>
                <MarginPicker margin={margin} onChange={onMargin} />
            </View>
            <RoundStatsSlot round={round} scoreBlind={scoreBlind}>
                {stats}
            </RoundStatsSlot>
        </>
    );
}
