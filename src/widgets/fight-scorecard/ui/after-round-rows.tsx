import type { RoundFighter } from '@/features/score-round';

import type {
    RefereeDeduction,
    SavedRound,
} from '@/shared/api/mock/round-scoring/round-scoring';
import { ScoreRow } from '@/shared/ui/score-row';

import { buildScorecardRows } from '../lib/build-scorecard-rows';
import { toAfterState } from '../lib/to-after-state';
import { LockedRoundRow } from './locked-round-row';
import { ScoredRoundRow } from './scored-round-row';

const ROUND_MAX = 10;

type AfterRoundRowsProps = {
    fighters: readonly [RoundFighter, RoundFighter];
    roundCount: number;
    rounds: readonly SavedRound[];
    deductions: RefereeDeduction[];
};

export function AfterRoundRows({
    fighters,
    roundCount,
    rounds,
    deductions,
}: AfterRoundRowsProps) {
    const { rows, total, scoredRounds } = buildScorecardRows({
        roundCount,
        state: toAfterState(roundCount, deductions),
        saved: rounds,
        fighters,
        now: 0,
    });

    return (
        <>
            {rows.map(row => {
                if (row.kind === 'locked') {
                    return (
                        <LockedRoundRow
                            key={row.round}
                            round={row.round}
                            caption={row.caption}
                        />
                    );
                }
                if (row.kind === 'scored') {
                    return (
                        <ScoredRoundRow
                            key={row.round}
                            round={row.round}
                            score={row.score}
                            editable={false}
                            note={row.note}
                            onChange={() => undefined}
                        />
                    );
                }
                return null;
            })}
            {scoredRounds > 0 ? (
                <ScoreRow
                    leftScore={total.left}
                    rightScore={total.right}
                    max={ROUND_MAX * scoredRounds}
                    label="Total"
                    className="bg-surface-subtle"
                />
            ) : null}
        </>
    );
}
