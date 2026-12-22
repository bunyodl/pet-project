import {
    buildCard,
    canEditRound,
    type RoundFighter,
    type RoundScore,
} from '@/features/score-round';

import type {
    RoundScoringState,
    SavedRound,
} from '@/shared/api/mock/round-scoring/round-scoring';

import type { ScorecardRow } from '../types/scorecard-row.type';
import { formatDeductionNote } from './format-deduction-note';

type BuildScorecardRowsParams = {
    roundCount: number;
    state: RoundScoringState;
    saved: readonly SavedRound[];
    fighters: readonly [RoundFighter, RoundFighter];
    now: number;
};

export function buildScorecardRows({
    roundCount,
    state,
    saved,
    fighters,
    now,
}: BuildScorecardRowsParams): {
    rows: ScorecardRow[];
    total: RoundScore;
    scoredRounds: number;
} {
    const { endedRounds, nextRoundStartsAt, deductions } = state;
    const clock = { endedRounds, nextRoundStartsAt, now };
    const card = buildCard(saved, deductions);

    const rows = Array.from(
        { length: roundCount },
        (_, index): ScorecardRow => {
            const round = index + 1;
            const entry = card.rounds.find(item => item.round === round);
            if (entry) {
                const deduction = deductions.find(item => item.round === round);
                return {
                    kind: 'scored',
                    round,
                    score: entry.score,
                    editable: canEditRound(round, clock),
                    note: deduction
                        ? formatDeductionNote(entry, deduction, fighters)
                        : null,
                };
            }
            if (round > endedRounds) {
                return {
                    kind: 'locked',
                    round,
                    caption: `Opens when Round ${round} ends`,
                };
            }
            if (canEditRound(round, clock)) return { kind: 'open', round };
            return { kind: 'locked', round, caption: 'Not scored' };
        },
    );

    return { rows, total: card.total, scoredRounds: card.rounds.length };
}
