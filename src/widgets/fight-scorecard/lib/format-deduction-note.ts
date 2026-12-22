import {
    type CardRound,
    formatScore,
    type RoundFighter,
} from '@/features/score-round';

import type {
    FighterSide,
    RefereeDeduction,
} from '@/shared/api/mock/round-scoring/round-scoring';

function nameOf(
    fighters: readonly [RoundFighter, RoundFighter],
    side: FighterSide,
): string {
    return fighters[side === 'left' ? 0 : 1].name;
}

export function formatDeductionNote(
    entry: CardRound,
    deduction: RefereeDeduction,
    fighters: readonly [RoundFighter, RoundFighter],
): string {
    const points = deduction.points === 1 ? 'point' : 'points';

    return `R${entry.round}: you scored ${formatScore(entry.entered)} ${nameOf(fighters, entry.winner)}. ${nameOf(fighters, deduction.side)} −${deduction.points} ${points}, referee deduction (${deduction.reason})`;
}
