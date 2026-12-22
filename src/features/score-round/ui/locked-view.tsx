import { View } from 'react-native';

import type { FanRound } from '@/shared/api/mock/round-scoring/round-scoring';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { formatScore } from '../lib/format-score';
import { winnerOf } from '../lib/winner-of';
import type {
    CardRound,
    RoundFighter,
    RoundScore,
} from '../types/round-score.type';
import { FansOnRound } from './fans-on-round';
import { SummaryRow } from './summary-row';

type LockedViewProps = {
    fighters: readonly [RoundFighter, RoundFighter];
    scored: CardRound;
    total: RoundScore;
    scoredRounds: number;
    fans: FanRound | undefined;
    editable: boolean;
    onChange: () => void;
    onBack: () => void;
};

function winnerName(
    scored: CardRound,
    [left, right]: readonly [RoundFighter, RoundFighter],
): string {
    const winner = winnerOf(scored.score);
    if (winner === 'even') return 'Even';
    return winner === 'left' ? left.name : right.name;
}

export function LockedView({
    fighters,
    scored,
    total,
    scoredRounds,
    fans,
    editable,
    onChange,
    onBack,
}: LockedViewProps) {
    return (
        <>
            <View className="flex-row gap-2.5">
                <SummaryRow
                    highlighted
                    label={`Your Round ${scored.round}`}
                    value={formatScore(scored.score)}
                    caption={winnerName(scored, fighters)}
                />
                <SummaryRow
                    label="Your card"
                    value={`${total.left}-${total.right}`}
                    caption={`after ${scoredRounds} ${scoredRounds === 1 ? 'round' : 'rounds'}`}
                />
            </View>
            {fans ? <FansOnRound fans={fans} fighters={fighters} /> : null}
            {editable ? (
                <Text className="text-caption text-text-muted text-center">
                    {`You can change this score until Round ${scored.round + 1} starts.`}
                </Text>
            ) : null}
            <View className="flex-row gap-2">
                {editable ? (
                    <Button
                        variant="outline"
                        className="h-13"
                        onPress={onChange}
                    >
                        Change
                    </Button>
                ) : null}
                <Button variant="ink" className="h-13 flex-1" onPress={onBack}>
                    Back to the Fight
                </Button>
            </View>
        </>
    );
}
