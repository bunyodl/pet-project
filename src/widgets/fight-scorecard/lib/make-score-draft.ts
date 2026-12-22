import type { ScoredDraft } from '@/features/score-fight';
import {
    buildCard,
    formatScore,
    type RoundFighter,
} from '@/features/score-round';

import type {
    RefereeDeduction,
    SavedRound,
} from '@/shared/api/mock/round-scoring/round-scoring';

import { formatDeductionNote } from './format-deduction-note';

export function makeScoreDraft(
    deductions: readonly RefereeDeduction[],
    fighters: readonly [RoundFighter, RoundFighter],
) {
    return (rounds: readonly SavedRound[]): ScoredDraft => {
        const card = buildCard(rounds, deductions);
        return {
            rounds: card.rounds.map(entry => {
                const deduction = deductions.find(
                    item => item.round === entry.round,
                );
                return {
                    round: entry.round,
                    score: entry.score,
                    note: deduction
                        ? formatDeductionNote(entry, deduction, fighters)
                        : null,
                };
            }),
            total: card.total,
            totalLabel: formatScore(card.total),
        };
    };
}
