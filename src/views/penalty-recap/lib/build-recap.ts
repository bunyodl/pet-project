import type { RecapShareData } from '@/features/share-card';
import { buildNightBreakdown, formatXp, settleNight, tierFloorXp } from '@/features/xp-penalties';

import type { Penalties } from '@/shared/api/mock/penalties/penalties';

function barPercent(xp: number, start: number, next: number): number {
    const percent = ((xp - start) / Math.max(1, next - start)) * 100;
    return Math.min(100, Math.max(0, percent));
}

export function buildRecap({ standing, night }: Penalties) {
    const { tier, level, totalXp, levelStartXp, nextLevelXp } = standing;
    const picks = settleNight({ ...night, tier });
    const breakdown = buildNightBreakdown(picks);
    const percent =
        breakdown.total === 0 ? 0 : Math.round((breakdown.correct / breakdown.total) * 100);
    const share: RecapShareData = {
        eventName: night.eventName,
        right: breakdown.correct,
        total: breakdown.total,
        percent,
        xp: breakdown.earned,
        dots: picks.map(({ outcome }, index) => ({ id: index, hit: outcome !== 'wrong' })),
    };

    return {
        eventName: night.eventName,
        score: `${String(breakdown.correct)}/${String(breakdown.total)}`,
        scoreCaption: `picks right · ${String(percent)}%`,
        breakdown,
        level: {
            tier,
            title: `${tier} · Lv ${String(level)}`,
            xp: `${formatXp(totalXp)} / ${formatXp(nextLevelXp)} XP`,
            fromPercent: barPercent(night.xpBefore, levelStartXp, nextLevelXp),
            toPercent: barPercent(totalXp, levelStartXp, nextLevelXp),
            floorNote: `${tier} floor protects you at ${formatXp(tierFloorXp(tier))} XP`,
        },
        share,
    };
}

export type Recap = ReturnType<typeof buildRecap>;
