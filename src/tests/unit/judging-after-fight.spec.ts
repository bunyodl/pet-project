import { getAfterScoring } from '@/widgets/fight-scorecard/lib/get-after-scoring';
import { makeScoreDraft } from '@/widgets/fight-scorecard/lib/make-score-draft';

import { lockAfterCard } from '@/features/score-fight/lib/lock-after-card';
import { toAfterCard } from '@/features/score-fight/lib/to-after-card';

import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';

const FIGHTERS = [
    { name: 'Nurlanova', fullName: 'Aliya Nurlanova', imageUri: null },
    { name: 'Castillo', fullName: 'Rosa Castillo', imageUri: null },
] as const;

describe('judging after the fight', () => {
    it('rejects a second write to a locked after-fight card', () => {
        const card: AfterFightCard = {
            kind: 'fight',
            winner: 'left',
            scoredAfter: true,
        };
        const cards = lockAfterCard({}, 7, card);

        expect(cards['7']).toEqual(card);
        expect(() => lockAfterCard(cards, 7, { ...card, winner: 'right' })).toThrow(
            'This card is locked.',
        );
    });

    it('totals three after-fight rounds with the referee deduction applied', () => {
        const card = toAfterCard({
            rules: 'rounds',
            picks: [
                { winner: 'left', margin: 1 },
                { winner: 'right', margin: 1 },
                { winner: 'left', margin: 1 },
            ],
            verdict: undefined,
        });
        const rounds = card?.kind === 'rounds' ? card.rounds : [];
        const scored = makeScoreDraft(
            [{ round: 3, side: 'right', points: 1, reason: 'fence grab' }],
            FIGHTERS,
        )(rounds);

        expect(rounds).toHaveLength(3);
        expect(scored.total).toEqual({ left: 29, right: 27 });
        expect(scored.totalLabel).toBe('29-27');
        expect(scored.rounds[2]?.note).toContain('Castillo −1 point');
    });

    it('takes one verdict and no round scores for a grappling fight', () => {
        expect(getAfterScoring('Grappling', null)).toBe('fight');
        expect(
            toAfterCard({
                rules: 'fight',
                picks: [{ winner: 'right', margin: 2 }],
                verdict: 'right',
            }),
        ).toEqual({ kind: 'fight', winner: 'right', scoredAfter: true });
    });

    it('offers no scoring for a discipline without scoring rules', () => {
        expect(getAfterScoring('Wrestling', 3)).toBeNull();
        expect(getAfterScoring('MMA', 3)).toBe('rounds');
    });
});
