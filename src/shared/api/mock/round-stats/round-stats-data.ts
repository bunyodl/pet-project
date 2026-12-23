import { seedEndedRounds } from '@/shared/api/mock/round-scoring/round-scoring-data';
import type {
    FighterRoundStats,
    FightRoundStats,
    RoundStats,
    RoundStatsRequest,
} from '@/shared/api/mock/round-stats/round-stats';

type StatLine = readonly [number, number, number, number, number, number, number, number];

const DESIGN_ROUNDS: readonly (readonly [StatLine, StatLine])[] = [
    [
        [0, 21, 48, 1, 3, 1, 0, 102],
        [0, 12, 39, 0, 1, 0, 0, 10],
    ],
    [
        [0, 14, 40, 0, 2, 0, 0, 5],
        [1, 25, 51, 0, 0, 0, 0, 0],
    ],
    [
        [0, 19, 42, 2, 4, 2, 1, 151],
        [0, 17, 45, 0, 0, 0, 0, 0],
    ],
];

function toFighterStats([
    knockdowns,
    sigStrikesLanded,
    sigStrikesAttempted,
    takedownsLanded,
    takedownsAttempted,
    submissionAttempts,
    reversals,
    controlSeconds,
]: StatLine): FighterRoundStats {
    return {
        knockdowns,
        sigStrikesLanded,
        sigStrikesAttempted,
        takedownsLanded,
        takedownsAttempted,
        submissionAttempts,
        reversals,
        controlSeconds,
    };
}

function seedRound(round: number): RoundStats | null {
    const design = DESIGN_ROUNDS[(round - 1) % DESIGN_ROUNDS.length];
    if (!design) {
        return null;
    }
    return {
        round,
        left: toFighterStats(design[0]),
        right: toFighterStats(design[1]),
    };
}

function endedRoundsOf({ fightId, roundCount, phase }: RoundStatsRequest) {
    if (phase === 'after') {
        return roundCount;
    }
    if (phase === 'live') {
        return seedEndedRounds(fightId, roundCount);
    }
    return 0;
}

export function seedRoundStats(request: RoundStatsRequest): FightRoundStats {
    const endedRounds = endedRoundsOf(request);
    const withStats = request.phase === 'live' ? endedRounds - 1 : endedRounds;
    const rounds = Array.from({ length: Math.max(0, withStats) }, (_, index) =>
        seedRound(index + 1),
    ).filter(round => round !== null);
    return { endedRounds, rounds };
}
