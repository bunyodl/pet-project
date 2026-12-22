import { applyCorrection } from '@/features/xp-penalties/lib/apply-correction';
import { applyWrongPick } from '@/features/xp-penalties/lib/apply-wrong-pick';
import { penaltyForTier } from '@/features/xp-penalties/lib/penalty-for-tier';

describe('xp penalties', () => {
    it('costs more per wrong pick as the tier rises', () => {
        const tiers = [
            'Beginner',
            'Prospect',
            'Contender',
            'Challenger',
            'Champion',
            'Hall of Famer',
        ] as const;

        expect(tiers.map(penaltyForTier)).toEqual([0, 0, 2, 3, 4, 5]);
    });

    it('costs nothing for a missed underdog pick', () => {
        expect(
            applyWrongPick({ xp: 9000, tier: 'Challenger', underdog: true }),
        ).toBe(9000);
    });

    it('stops a wrong pick at the tier floor', () => {
        expect(
            applyWrongPick({ xp: 2001, tier: 'Contender', underdog: false }),
        ).toBe(2000);
        expect(
            applyWrongPick({ xp: 2000, tier: 'Contender', underdog: false }),
        ).toBe(2000);
    });

    it('lets a correction after a result change go below the floor', () => {
        expect(
            applyCorrection({
                xp: 2010,
                tier: 'Contender',
                revokedXp: 15,
                underdog: false,
            }),
        ).toBe(1993);
    });
});
