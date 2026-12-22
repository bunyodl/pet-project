import type { PredictionTier } from '@/entities/prediction';

import type { NightPickInput, SettledPick } from '../types/settled-pick.type';
import { applyWrongPick } from './apply-wrong-pick';
import { penaltyForTier } from './penalty-for-tier';

type Night<T> = { picks: readonly T[]; xpBefore: number; tier: PredictionTier };

export function settleNight<T extends NightPickInput>({
    picks,
    xpBefore,
    tier,
}: Night<T>): (T & SettledPick)[] {
    let xp = xpBefore;
    const costs = picks.map(({ outcome, underdog }) => {
        if (outcome !== 'wrong') return 0;
        const next = applyWrongPick({ xp, tier, underdog });
        const cost = xp - next;
        xp = next;
        return cost;
    });
    return picks.map((item, index) => {
        const cost = costs[index] ?? 0;
        const wrong = item.outcome === 'wrong';
        return {
            ...item,
            xpChange: wrong ? -cost : item.xpEarned,
            floorProtected:
                wrong &&
                !item.underdog &&
                cost === 0 &&
                penaltyForTier(tier) > 0,
        };
    });
}
