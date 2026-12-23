import type { FightRoundStats, RoundStats } from '@/shared/api/mock/round-stats/round-stats';

import { FULL_FIGHT } from '../config/fight-stats';
import { sumRoundStats } from './sum-round-stats';

export function selectRoundStats(
    { rounds }: FightRoundStats,
    selected: string,
): Pick<RoundStats, 'left' | 'right'> | undefined {
    if (selected === FULL_FIGHT) {
        return sumRoundStats(rounds);
    }
    return rounds.find(entry => String(entry.round) === selected);
}
