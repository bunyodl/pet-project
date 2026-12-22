import type { FilterChipOption } from '@/shared/ui/filter-chips';

import { FULL_FIGHT } from '../config/fight-stats';

export function buildStatChips(
    endedRounds: number,
    live: boolean,
): FilterChipOption<string>[] {
    const rounds = Array.from({ length: endedRounds }, (_, index) => ({
        value: String(index + 1),
        label: `Round ${index + 1}`,
    }));
    return [
        {
            value: FULL_FIGHT,
            label: live ? 'Full Fight · so far' : 'Full Fight',
        },
        ...rounds,
    ];
}
