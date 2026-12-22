import type { FighterSummaryResponse } from '@/entities/fighter';

import { ALL_CLASSES } from '../config/explore-fighters-config';

export function buildWeightClassOptions(fighters: FighterSummaryResponse[]) {
    const counts = new Map<string, number>();
    for (const fighter of fighters) {
        const weightClass = fighter.fightingRecord?.weightClass;
        if (weightClass) {
            counts.set(weightClass, (counts.get(weightClass) ?? 0) + 1);
        }
    }
    const classes = [...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([weightClass]) => ({ value: weightClass, label: weightClass }));

    return [{ value: ALL_CLASSES, label: 'All' }, ...classes];
}
