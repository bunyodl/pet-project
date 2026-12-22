import { Pressable, View } from 'react-native';

import type { RoundScore } from '@/features/score-round';

import { ScoreRow } from '@/shared/ui/score-row';
import { Text } from '@/shared/ui/text';

const ROUND_MAX = 10;

type ScoredRoundRowProps = {
    round: number;
    score: RoundScore;
    editable: boolean;
    note: string | null;
    onChange: () => void;
};

export function ScoredRoundRow({
    round,
    score,
    editable,
    note,
    onChange,
}: ScoredRoundRowProps) {
    const row = (
        <ScoreRow
            leftScore={score.left}
            rightScore={score.right}
            max={ROUND_MAX}
            label={`Round ${round}`}
        />
    );

    return (
        <View className="gap-1.5">
            {editable ? (
                <Pressable
                    role="button"
                    aria-label={`Change Round ${round}, ${score.left} to ${score.right}`}
                    onPress={onChange}
                    className="active:opacity-70"
                >
                    {row}
                </Pressable>
            ) : (
                row
            )}
            {note ? (
                <Text className="text-micro text-text-muted px-1">{note}</Text>
            ) : null}
        </View>
    );
}
