import type { PredictionProfile } from '@/entities/prediction';

export function buildPredictionLine(
    profile: PredictionProfile,
    seasonRank: number | null,
): string {
    const streak = profile.currentWinStreak;

    return [
        profile.tier,
        `Lv ${String(profile.level)}`,
        seasonRank === null
            ? null
            : `#${seasonRank.toLocaleString('en-US')} this season`,
        streak > 0 ? `${String(streak)} win streak` : null,
    ]
        .filter(Boolean)
        .join(' · ');
}
