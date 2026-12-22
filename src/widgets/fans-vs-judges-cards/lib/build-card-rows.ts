import type { RoundScore } from '@/features/score-round';

import type {
    CardScore,
    FansVsJudges,
} from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

import type { CardRowModel, JudgeTileModel } from '../types/card-row.type';

function sameCard(a: CardScore, b: CardScore | null): boolean {
    return b !== null && a.left === b.left && a.right === b.right;
}

function cardLabel({ left, right }: CardScore): string {
    return `${left}-${right}`;
}

export function buildCardRows(
    data: FansVsJudges,
    userTotal: RoundScore | null,
): CardRowModel[] {
    return data.cards.map(({ card, percent }) => ({
        score: cardLabel(card),
        percent,
        side:
            card.left === card.right
                ? 'even'
                : card.left > card.right
                  ? 'left'
                  : 'right',
        isYours: sameCard(card, userTotal),
    }));
}

export function buildJudgeTiles(data: FansVsJudges): JudgeTileModel[] {
    return data.judges.map((judge, index) => {
        const match = data.cards.find(({ card }) => sameCard(card, judge));
        return {
            label: `Judge ${index + 1}`,
            score: cardLabel(judge),
            fans: `${match?.percent ?? 0}% of fans`,
        };
    });
}
