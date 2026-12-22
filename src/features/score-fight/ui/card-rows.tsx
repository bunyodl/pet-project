import { View } from 'react-native';

import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';
import { ScoreRow } from '@/shared/ui/score-row';
import { Text } from '@/shared/ui/text';

import { ROUND_MAX } from '../config/score-fight';
import type { ScoreDraft } from '../types/score-draft.type';
import type { ScoreFightFighter } from '../types/score-fight.type';
import { VerdictRow } from './verdict-row';

type CardRowsProps = {
    card: AfterFightCard;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    scoreDraft: ScoreDraft;
};

export function CardRows({ card, fighters, scoreDraft }: CardRowsProps) {
    if (card.kind === 'fight') {
        return <VerdictRow fighters={fighters} winner={card.winner} />;
    }
    const scored = scoreDraft(card.rounds);

    return (
        <>
            {scored.rounds.map(({ round, score, note }) => (
                <View key={round} className="gap-1.5">
                    <ScoreRow
                        leftScore={score.left}
                        rightScore={score.right}
                        max={ROUND_MAX}
                        label={`Round ${round}`}
                    />
                    {note ? (
                        <Text className="text-micro text-text-muted px-1">
                            {note}
                        </Text>
                    ) : null}
                </View>
            ))}
            <ScoreRow
                leftScore={scored.total.left}
                rightScore={scored.total.right}
                max={ROUND_MAX * scored.rounds.length}
                label="Total"
                className="bg-surface-subtle"
            />
        </>
    );
}
