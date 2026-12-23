import { applyDeduction } from '@/features/score-round/lib/apply-deduction';
import { cardTotal } from '@/features/score-round/lib/card-total';
import { getScoringRules } from '@/features/score-round/lib/get-scoring-rules';
import { roundScore } from '@/features/score-round/lib/round-score';
import { setRoundScore } from '@/features/score-round/lib/set-round-score';
import { winnerOf } from '@/features/score-round/lib/winner-of';

import type { SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';
import { getRoundScoringPhase } from '@/shared/lib/fight/get-round-scoring-phase';

const BREAK_END = 1_000;
const HOUR_MS = 60 * 60 * 1000;

function savedRound(round: number): SavedRound {
    return { round, winner: 'left', margin: 1, scoredLive: true };
}

describe('round scoring', () => {
    it('scores the winner 10 and the loser 9, 8 or 7 on either side', () => {
        expect(roundScore('left', 1)).toEqual({ left: 10, right: 9 });
        expect(roundScore('left', 2)).toEqual({ left: 10, right: 8 });
        expect(roundScore('left', 3)).toEqual({ left: 10, right: 7 });
        expect(roundScore('right', 1)).toEqual({ left: 9, right: 10 });
        expect(roundScore('right', 2)).toEqual({ left: 8, right: 10 });
        expect(roundScore('right', 3)).toEqual({ left: 7, right: 10 });
    });

    it('turns a 10-9 into an even 9-9 when the winner loses a point', () => {
        const score = applyDeduction(roundScore('left', 1), 'left', 1);

        expect(score).toEqual({ left: 9, right: 9 });
        expect(winnerOf(score)).toBe('even');
    });

    it('sums a card per side and calls a level card even', () => {
        const total = cardTotal([
            roundScore('left', 1),
            roundScore('right', 1),
            roundScore('left', 2),
        ]);

        expect(total).toEqual({ left: 29, right: 27 });
        expect(winnerOf(total)).toBe('left');
        expect(winnerOf(cardTotal([roundScore('left', 1), roundScore('right', 1)]))).toBe('even');
    });

    it('maps grappling to one verdict and an unknown discipline to none', () => {
        expect(getScoringRules('MMA')).toBe('rounds');
        expect(getScoringRules('Grappling')).toBe('fight');
        expect(getScoringRules('Chess Boxing')).toBe('none');
    });

    it('accepts a change inside the window and rejects it after', () => {
        const inBreak = {
            endedRounds: 2,
            nextRoundStartsAt: BREAK_END,
            now: 0,
        };
        const entry = savedRound(2);

        expect(setRoundScore([savedRound(1)], entry, inBreak)).toEqual([savedRound(1), entry]);
        expect(() => setRoundScore([entry], entry, { ...inBreak, now: BREAK_END })).toThrow(
            'Round 2 is locked.',
        );
        expect(() => setRoundScore([], savedRound(1), inBreak)).toThrow('Round 1 is locked.');
    });

    it('opens live scoring within 12 hours of the start and closes it when the event finishes', () => {
        const startsAt = 100 * HOUR_MS;
        const at = (now: number, eventFinished = false) =>
            getRoundScoringPhase({ startsAt, eventFinished, now });

        expect(at(startsAt - 13 * HOUR_MS)).toBe('before');
        expect(at(startsAt - 12 * HOUR_MS)).toBe('live');
        expect(at(startsAt + 12 * HOUR_MS)).toBe('live');
        expect(at(startsAt + 13 * HOUR_MS)).toBe('before');
        expect(at(startsAt, true)).toBe('after');
        expect(getRoundScoringPhase({ startsAt: null, eventFinished: false, now: 0 })).toBe(
            'before',
        );
        expect(
            getRoundScoringPhase({ startsAt, eventFinished: true, forcePhase: 'live', now: 0 }),
        ).toBe('live');
    });
});
