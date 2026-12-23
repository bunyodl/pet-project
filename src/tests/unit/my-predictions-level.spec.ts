import { formatAccuracyPercent } from '@/widgets/my-predictions-header/lib/format-accuracy-percent';

import { getTierStars } from '@/entities/prediction/lib/tier-stars/get-tier-stars';

describe('my predictions level display', () => {
    it.each([
        { tier: 'Beginner', level: 1, filled: 1, total: 3 },
        { tier: 'Beginner', level: 3, filled: 2, total: 3 },
        { tier: 'Beginner', level: 5, filled: 3, total: 3 },
        { tier: 'Prospect', level: 6, filled: 1, total: 3 },
        { tier: 'Prospect', level: 8, filled: 2, total: 3 },
        { tier: 'Prospect', level: 10, filled: 3, total: 3 },
        { tier: 'Contender', level: 11, filled: 1, total: 3 },
        { tier: 'Hall of Famer', level: 51, filled: 0, total: 0 },
        { tier: 'Hall of Famer', level: 60, filled: 1, total: 1 },
        { tier: 'Hall of Famer', level: 70, filled: 2, total: 2 },
    ] as const)('$tier L$level shows $filled of $total stars', ({ tier, level, filled, total }) => {
        expect(getTierStars(tier, level)).toEqual({ filled, total });
    });

    it('reads accuracy as a fraction or a percent alike', () => {
        expect(formatAccuracyPercent(0.617)).toBe('61.7%');
        expect(formatAccuracyPercent(61.7)).toBe('61.7%');
    });
});
