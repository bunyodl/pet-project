import { computeRecapTotals } from '@/features/prediction-recap/lib/compute-recap-totals';
import { detectLevelUp } from '@/features/prediction-recap/lib/detect-level-up';

import type { GetUserPicksResponse } from '@/entities/prediction/api/contracts/get-user-picks.contract';

import { type Envelope, fixture } from '@/tests/mocks/fixtures';

describe('prediction recap', () => {
    it.each([
        ['first run', null, { level: 8, tier: 'Prospect' }, 'none'],
        [
            'same profile',
            { level: 8, tier: 'Prospect' },
            { level: 8, tier: 'Prospect' },
            'none',
        ],
        [
            'level up',
            { level: 8, tier: 'Prospect' },
            { level: 9, tier: 'Prospect' },
            'level',
        ],
        [
            'tier jump that also changes level',
            { level: 9, tier: 'Prospect' },
            { level: 11, tier: 'Contender' },
            'tier',
        ],
    ] as const)('detects %s', (_case, before, after, moment) => {
        expect(detectLevelUp(before, after)).toBe(moment);
    });

    it('totals the night from the picks, leaving the void pick out', () => {
        const { data } = fixture<Envelope<GetUserPicksResponse>>(
            'prediction/get-predictions-me-picks/constructed-past',
        );
        const fights = data.events[0]?.fights ?? [];

        expect(computeRecapTotals(fights)).toEqual({
            right: 2,
            total: 4,
            xp: 35,
            percent: 50,
        });
    });
});
