import type {
    FanShare,
    FansVsJudges,
} from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export interface GapNote {
    lead: string;
    gap: string;
    tail: string;
}

function shareOf(value: FanShare, side: FighterSide): number {
    return side === 'left' ? value.leftPercent : value.rightPercent;
}

function pointsLabel(points: number): string {
    return points === 1 ? '1 point' : `${points} points`;
}

export function buildGapNote(
    data: FansVsJudges,
    side: FighterSide,
    name: string,
): GapNote {
    const gapOf = (live: FanShare, after: FanShare) =>
        shareOf(live, side) - shareOf(after, side);
    const total = gapOf(data.liveTotal, data.afterTotal);
    const widest = data.rounds.reduce<{ round: number; gap: number } | null>(
        (best, { round, live, after }) => {
            const gap = Math.abs(gapOf(live, after));
            return best === null || gap > best.gap ? { round, gap } : best;
        },
        null,
    );
    const tail = widest
        ? ` than fans who scored after the decision. The gap is biggest in Round ${widest.round}.`
        : ' than fans who scored after the decision.';

    return {
        lead: `Live scorers gave ${name} `,
        gap: `${pointsLabel(Math.abs(total))} ${total < 0 ? 'fewer' : 'more'}`,
        tail,
    };
}
