import { formatXp, tierFloorXp } from '@/features/xp-penalties';

import type { PenaltyStanding } from '@/shared/api/mock/penalties/penalties';

import { MIN_BAR_PERCENT } from '../config/level-card-config';

export function buildLevelCard(standing: PenaltyStanding) {
    const { tier, level, totalXp, levelStartXp, nextLevelXp } = standing;
    const atFloor = totalXp <= tierFloorXp(tier);
    const span = Math.max(1, nextLevelXp - levelStartXp);
    const percent = ((totalXp - levelStartXp) / span) * 100;
    const nextLevel = `Lv ${String(level + 1)}`;

    return {
        title: `${tier} · Lv ${String(level)}`,
        total: `${formatXp(totalXp)} XP total`,
        percent: Math.min(100, Math.max(MIN_BAR_PERCENT, percent)),
        end: atFloor
            ? `${nextLevel} · ${formatXp(nextLevelXp)} XP`
            : `${formatXp(nextLevelXp - totalXp)} XP to ${nextLevel}`,
        atFloor,
    };
}
