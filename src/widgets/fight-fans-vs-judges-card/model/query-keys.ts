import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

export const fansVsJudgesKeys = {
    all: ['fans-vs-judges'] as const,
    fight: ({ fightId, roundCount, winner }: FansVsJudgesRequest) =>
        [...fansVsJudgesKeys.all, fightId, roundCount, winner] as const,
} as const;
