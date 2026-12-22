import type { PredictionProfile } from '@/entities/prediction';

type LevelRow = {
    title: string;
    xp: string;
    percent: number;
};

function formatXp(value: number): string {
    return value.toLocaleString('en-US');
}

export function buildLevelRow(profile: PredictionProfile): LevelRow {
    const { tier, level, totalXp, xpForNextLevel, levelProgress } = profile;
    const percent = levelProgress <= 1 ? levelProgress * 100 : levelProgress;

    return {
        title: `${tier} · Lv ${String(level)}`,
        xp: `${formatXp(totalXp)} / ${formatXp(xpForNextLevel)} XP`,
        percent: Math.min(100, Math.max(0, percent)),
    };
}
