import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

export interface FightSummary {
    request: FansVsJudgesRequest;
    fighterNames: readonly [string, string];
}
