import type { PredictionProfile } from '@/entities/prediction';

interface BuildLevelLineParams {
    profile: PredictionProfile | undefined;
    achievementUnlocked: boolean;
}

export function buildLevelLine({
    profile,
    achievementUnlocked,
}: BuildLevelLineParams): string | null {
    const parts = [
        profile ? `You're a ${profile.tier} · Lv ${profile.level}.` : null,
        achievementUnlocked ? 'Achievement unlocked: First Pick.' : null,
    ].filter(Boolean);

    return parts.length > 0 ? parts.join(' ') : null;
}
