import type {
    FighterRoundStats,
    RoundStats,
} from '@/shared/api/mock/round-stats/round-stats';

const EMPTY: FighterRoundStats = {
    knockdowns: 0,
    sigStrikesLanded: 0,
    sigStrikesAttempted: 0,
    takedownsLanded: 0,
    takedownsAttempted: 0,
    submissionAttempts: 0,
    reversals: 0,
    controlSeconds: 0,
};

function add(a: FighterRoundStats, b: FighterRoundStats): FighterRoundStats {
    return {
        knockdowns: a.knockdowns + b.knockdowns,
        sigStrikesLanded: a.sigStrikesLanded + b.sigStrikesLanded,
        sigStrikesAttempted: a.sigStrikesAttempted + b.sigStrikesAttempted,
        takedownsLanded: a.takedownsLanded + b.takedownsLanded,
        takedownsAttempted: a.takedownsAttempted + b.takedownsAttempted,
        submissionAttempts: a.submissionAttempts + b.submissionAttempts,
        reversals: a.reversals + b.reversals,
        controlSeconds: a.controlSeconds + b.controlSeconds,
    };
}

export function sumRoundStats(
    rounds: readonly RoundStats[],
): Pick<RoundStats, 'left' | 'right'> {
    return rounds.reduce(
        (total, round) => ({
            left: add(total.left, round.left),
            right: add(total.right, round.right),
        }),
        { left: EMPTY, right: EMPTY },
    );
}
