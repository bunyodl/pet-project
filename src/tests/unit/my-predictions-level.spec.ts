import { formatAccuracyPercent } from '@/widgets/my-predictions-header/lib/format-accuracy-percent';

import { getTierStars } from '@/entities/prediction/lib/tier-stars/get-tier-stars';

describe('my predictions level display', () => {
    it.each([
        ['Beginner', 1, 1, 3],
        ['Beginner', 3, 2, 3],
        ['Beginner', 5, 3, 3],
        ['Prospect', 6, 1, 3],
        ['Prospect', 8, 2, 3],
        ['Prospect', 10, 3, 3],
        ['Contender', 11, 1, 3],
        ['Hall of Famer', 51, 0, 0],
        ['Hall of Famer', 60, 1, 1],
        ['Hall of Famer', 70, 2, 2],
    ] as const)('%s L%i shows %i of %i stars', (tier, level, filled, total) => {
        expect(getTierStars(tier, level)).toEqual({ filled, total });
    });

    it('reads accuracy as a fraction or a percent alike', () => {
        expect(formatAccuracyPercent(0.617)).toBe('61.7%');
        expect(formatAccuracyPercent(61.7)).toBe('61.7%');
    });
});
