import { View } from 'react-native';

import { FighterPickCard, MarginPicker } from '@/entities/prediction';

import type { FighterSide, Margin } from '@/shared/api/mock/round-scoring/round-scoring';
import { Text } from '@/shared/ui/text';

import type { RoundFighter } from '../types/round-score.type';

interface ScoringViewProps {
    fighters: readonly [RoundFighter, RoundFighter];
    winner: FighterSide | undefined;
    margin: Margin | undefined;
    onWinner: (winner: FighterSide) => void;
    onMargin: (margin: Margin) => void;
}

export function ScoringView({ fighters, winner, margin, onWinner, onMargin }: ScoringViewProps) {
    const [left, right] = fighters;

    return (
        <>
            <View className="gap-2">
                <Text className="text-body-sm text-ink font-semibold">Who won the round?</Text>
                <View role="radiogroup" aria-label="Who won the round?" className="flex-row gap-2">
                    <FighterPickCard
                        fighter={left}
                        selected={winner === 'left'}
                        onSelect={() => onWinner('left')}
                    />
                    <FighterPickCard
                        fighter={right}
                        selected={winner === 'right'}
                        onSelect={() => onWinner('right')}
                    />
                </View>
            </View>
            <View className="gap-2">
                <Text className="text-body-sm text-ink font-semibold">By how much?</Text>
                <MarginPicker margin={margin} onChange={onMargin} />
            </View>
        </>
    );
}
