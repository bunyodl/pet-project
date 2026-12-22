import type { LevelSnapshot } from '../types/level-snapshot.type';

export const predictionRecapKeys = {
    all: ['prediction-recap'] as const,
    levelCheck: (scope: string, snapshot: LevelSnapshot | null) =>
        [...predictionRecapKeys.all, 'level-check', scope, snapshot] as const,
} as const;
