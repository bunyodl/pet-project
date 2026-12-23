import type { PredictionProfile } from '@/entities/prediction';

interface LevelLines {
    current: string;
    next: string;
    earned: string;
    target: string;
    percent: number;
}

export function formatXp(value: number): string {
    return value.toLocaleString('en-US');
}

export function buildLevelLines(profile: PredictionProfile): LevelLines {
    const { level, totalXp, xpForNextLevel, levelProgress } = profile;
    const toGo = Math.max(0, xpForNextLevel - totalXp);
    const percent = levelProgress <= 1 ? levelProgress * 100 : levelProgress;

    return {
        current: `Level ${String(level)}`,
        next: `Level ${String(level + 1)}`,
        earned: `${formatXp(totalXp)} XP`,
        target: `${formatXp(xpForNextLevel)} XP · ${formatXp(toGo)} to go`,
        percent: Math.min(100, Math.max(0, percent)),
    };
}
