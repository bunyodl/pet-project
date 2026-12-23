import { ScoreRow } from '@/shared/ui/score-row';

import { ROUND_POINTS } from '../config/share-card';
import type { CardScore, ShareRound } from '../types/share-card.type';

interface CardScoreRowsProps {
    rounds: ShareRound[];
    total: CardScore;
    totalLabel: string;
}

export function CardScoreRows({ rounds, total, totalLabel }: CardScoreRowsProps) {
    return (
        <>
            {rounds.map(({ round, score }) => (
                <ScoreRow
                    key={round}
                    leftScore={score.left}
                    rightScore={score.right}
                    max={ROUND_POINTS}
                    label={`Round ${String(round)}`}
                    className="min-h-0 border-0 px-0 py-0"
                />
            ))}
            <ScoreRow
                leftScore={total.left}
                rightScore={total.right}
                max={rounds.length * ROUND_POINTS}
                label={totalLabel}
                variant="total"
                className="bg-primary-tint greyball-border min-h-0 border-0 p-3.5"
            />
        </>
    );
}
