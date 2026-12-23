import { computeRecapTotals } from '@/features/prediction-recap/lib/compute-recap-totals';
import { detectLevelUp } from '@/features/prediction-recap/lib/detect-level-up';

import type { GetUserPicksResponse } from '@/entities/prediction/api/contracts/get-user-picks.contract';

import { type Envelope, fixture } from '@/tests/mocks/fixtures';

describe('prediction recap', () => {
    it.each([
        { name: 'first run', before: null, after: { level: 8, tier: 'Prospect' }, moment: 'none' },
        {
            name: 'same profile',
            before: { level: 8, tier: 'Prospect' },
            after: { level: 8, tier: 'Prospect' },
            moment: 'none',
        },
        {
            name: 'level up',
            before: { level: 8, tier: 'Prospect' },
            after: { level: 9, tier: 'Prospect' },
            moment: 'level',
        },
        {
            name: 'tier jump that also changes level',
            before: { level: 9, tier: 'Prospect' },
            after: { level: 11, tier: 'Contender' },
            moment: 'tier',
        },
    ] as const)('detects $name', ({ before, after, moment }) => {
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
