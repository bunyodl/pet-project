import { TIER_NAMES } from '@/shared/ui/tier-medal';

import type { LevelMoment, LevelSnapshot } from '../types/level-snapshot.type';

export function detectLevelUp(before: LevelSnapshot | null, after: LevelSnapshot): LevelMoment {
    if (before === null) {
        return 'none';
    }
    if (TIER_NAMES.indexOf(after.tier) > TIER_NAMES.indexOf(before.tier)) {
        return 'tier';
    }
    return after.level > before.level ? 'level' : 'none';
}
