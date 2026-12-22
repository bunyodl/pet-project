import type {
    FanRound,
    RefereeDeduction,
} from '@/shared/api/mock/round-scoring/round-scoring';

const BREAK_SECONDS = 45;
const BASE_CARDS = 846;
const CARD_STEP = 12;

const FAN_SHARES = [
    { left: 78, draw: 0, tenEight: 6 },
    { left: 42, draw: 0, tenEight: 14 },
    { left: 71, draw: 24, tenEight: 9 },
] as const;

export const BREAK_MS = BREAK_SECONDS * 1000;

function seedOf(fightId: number): number {
    return (fightId % 5) - 2;
}

export function seedEndedRounds(fightId: number, roundCount: number): number {
    return 1 + (fightId % Math.max(1, roundCount - 1));
}

export function seedDeductions(fightId: number): RefereeDeduction[] {
    if (fightId % 2 === 0) return [];
    return [{ round: 1, side: 'right', points: 1, reason: 'fence grab' }];
}

export function seedFans(fightId: number, rounds: number): FanRound[] {
    const seed = seedOf(fightId);
    return Array.from({ length: rounds }, (_, index) => {
        const share = FAN_SHARES[index % FAN_SHARES.length] ?? FAN_SHARES[0];
        const left = share.left + seed;
        return {
            round: index + 1,
            leftPercent: left,
            rightPercent: 100 - share.draw - left,
            drawPercent: share.draw,
            cards: BASE_CARDS + seed * CARD_STEP,
            tenEightPercent: share.tenEight + seed,
        };
    });
}
